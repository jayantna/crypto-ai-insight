export interface MarketData {
  current_price_usd: number;
  market_cap_usd: number;
  total_volume_usd: number;
  price_change_percentage_24h: number;
  historical_prices?: [number, number][]; // array of [timestamp, price]
}

export interface TokenInsight {
  reasoning: string;
  sentiment: 'Bullish' | 'Bearish' | 'Neutral';
}

export interface AIModel {
    provider: string; 
    model: string;
}

export interface InsightResponse {
  source: 'coingecko';
  token: {
    id: string;
    symbol: string;
    name: string;
    market_data: MarketData;
  };
  insight: TokenInsight;
  model: AIModel;
}