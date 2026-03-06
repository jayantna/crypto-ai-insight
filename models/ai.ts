import { OpenAI } from 'openai';
import { z } from 'zod';
import { MarketData, TokenInsight, AIModel } from '../types/insights';

const openai = new OpenAI({
  baseURL: "https://router.huggingface.co/v1",
  apiKey: process.env.HF_TOKEN
});

// AI Schema
const InsightSchema = z.object({
  reasoning: z.string(),
  sentiment: z.enum(['Bullish', 'Bearish', 'Neutral']),
});

export const getAIAnalysis = async (tokenName: string, data: MarketData): Promise<{ insight: TokenInsight; model: AIModel }> => {
  const prompt = `Analyze ${tokenName} based on: ${JSON.stringify(data)}. 
  Return a technical summary, sentiment, and key price levels.
  You MUST reply ONLY with valid JSON matching this exact structure:
  {
    "reasoning": "string",
    "sentiment": "Bullish" | "Bearish" | "Neutral",
  }
  Do not include any Markdown or text outside the JSON.`;

  const response = await openai.chat.completions.create({
    model: "moonshotai/Kimi-K2-Instruct-0905",
    messages: [
      { role: "system", content: "You are a professional crypto analyst. Return valid JSON only. Do not wrap in markdown blocks, just raw {} JSON." },
      { role: "user", content: prompt }
    ]
  });
  console.log(response);
  let content = response.choices[0].message.content || "{}";
  let model: AIModel = {
    provider: response.model.split('/')[0] || "unknown",
    model: response.model.split('/')[1] || response.model
  }
  console.log("AI response:", content);

  try {
    return { insight: InsightSchema.parse(JSON.parse(content)), model };
  } catch (e) {
    console.error("Failed to parse AI response, Content: ", content);
    throw e;
  }
};