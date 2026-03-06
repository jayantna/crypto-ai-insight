import { Request, Response, Router } from 'express';
import axios from 'axios';
import { getAIAnalysis } from '../models/ai';
import { MarketData, InsightResponse } from '../types/insights';

const router = Router();

router.post('/token/:id/insight', async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const { vs_currency = 'usd', history_days = 30 } = req.body || {};

        const apiKey = process.env.COINGECKO_API_KEY || '';
        const headers = apiKey ? { 'x-cg-demo-api-key': apiKey } : {};

        let tokenData;
        try {
            const cgRes = await axios.get(`https://api.coingecko.com/api/v3/coins/${id}?tickers=false&community_data=false&developer_data=false&sparkline=false`, { headers });
            tokenData = cgRes.data;
        } catch (err: any) {
            if (err.response?.status === 404) {
                res.status(404).json({ error: 'Token not found on CoinGecko' });
                return;
            }
            throw new Error(`CoinGecko fetch failed: ${err.message}`);
        }

        let historicalPrices: [number, number][] = [];
        if (history_days) {
            try {
                const historyRes = await axios.get(`https://api.coingecko.com/api/v3/coins/${id}/market_chart`, {
                    params: { vs_currency, days: history_days },
                    headers
                });
                historicalPrices = historyRes.data.prices || [];
            } catch (err) {
                console.warn('Failed to fetch historical data', err);
            }
        }

        const current_price_usd = tokenData.market_data?.current_price?.[vs_currency] ?? 0;
        const market_cap_usd = tokenData.market_data?.market_cap?.[vs_currency] ?? 0;
        const total_volume_usd = tokenData.market_data?.total_volume?.[vs_currency] ?? 0;
        const price_change_percentage_24h = tokenData.market_data?.price_change_percentage_24h ?? 0;

        const marketData: MarketData = {
            current_price_usd,
            market_cap_usd,
            total_volume_usd,
            price_change_percentage_24h,
            historical_prices: historicalPrices
        };

        // Get AI Insights and model name
        const { insight, model } = await getAIAnalysis(tokenData.name, marketData);

        const output: InsightResponse = {
            source: 'coingecko',
            token: {
                id: tokenData.id,
                symbol: tokenData.symbol,
                name: tokenData.name,
                market_data: marketData
            },
            insight,
            model
        };
        delete (output.token.market_data.historical_prices);
        res.json(output);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: 'Failed to generate insight' });
    }
});

export default router;