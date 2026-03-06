# Crypto AI Insights

An API service that provides AI-powered insights and sentiment analysis for cryptocurrencies. It combines live market data from CoinGecko with Large Language Model (LLM) analysis via Hugging Face to generate technical summaries and market sentiments.

## Prerequisites

- Node.js v18+
- npm or yarn
- CoinGecko API Key
- Hugging Face Inference Token ([Get one here](https://huggingface.co/settings/tokens))

## Installation

1. Clone the repository and navigate to the project directory:
   ```bash
   cd crypto-ai-insights
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   Copy the `env.example` file to `.env`:
   ```bash
   cp env.example .env
   ```
   Open `.env` and fill in your API keys:
   ```env
   HF_TOKEN=<Your_Hugging_Face_Token>
   COINGECKO_API_KEY=<Your_CoinGecko_API_Key>
   PORT=<Server_port_number>
   ```

## Usage

### Running Locally

Start the development server using `tsx` in watch mode:
```bash
npm run dev
```

The server will start on `http://localhost:3000`.

### Production Build

To build the project for production and run it:
```bash
npm run build
npm start
```

## API Endpoint

### Get Token Insights

**`POST /api/token/:id/insight`**

Analyzes the specified token and returns market data along with an AI-generated reasoning and sentiment.

**URL Parameters:**
- `:id` - The CoinGecko ID of the cryptocurrency (e.g., `bitcoin`, `ethereum`, `solana`).

**Request Body (Optional):**
```json
{
  "vs_currency": "usd",
  "history_days": 30
}
```
- `vs_currency` (string): The target currency for market data (default: `"usd"`).
- `history_days` (number): Number of days for historical data pricing (default: `30`).

**Example Request:**
```bash
curl -X POST http://localhost:3000/api/token/bitcoin/insight \
  -H "Content-Type: application/json" \
  -d '{"vs_currency": "usd", "history_days": 7}'
```

**Example Response:**
```json
{
    "source": "coingecko",
    "token": {
        "id": "bitcoin",
        "symbol": "btc",
        "name": "Bitcoin",
        "market_data": {
            "current_price_usd": 70546,
            "market_cap_usd": 1410741021711,
            "total_volume_usd": 52868682072,
            "price_change_percentage_24h": -3.01738
        }
    },
    "insight": {
        "reasoning": "Price has retraced ~7.6% from the 73.7k local high to the current 70.5k, but remains well above the 65k demand zone that produced a strong bounce in late May. 24h volume is elevated (≈$53B) and the drop is shallow compared with the prior leg up, indicating buyers are still absorbing supply. RSI on the 4h reset from >70 to ~50 without hitting oversold, and price is holding the 50-day EMA. No lower-high / lower-low structure has formed, so the up-trend from the 56k March low is technically intact.",
        "sentiment": "Bullish"
    },
    "model": {
        "provider": "moonshotai",
        "model": "kimi-k2-instruct-0905"
    }
}
```

## Tech Stack

- **Framework**: Express.js
- **Language**: TypeScript
- **Market Data**: CoinGecko API (axios)
- **AI Integration**: OpenAI SDK (routed through Hugging Face inference endpoints)
- **Validation**: Zod
