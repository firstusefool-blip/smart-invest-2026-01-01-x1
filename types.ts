
export type TimeFrame = '3m' | '1y' | '5y' | '10y';

export interface StockDataPoint {
  date: string;
  price: number;
}

export type AssetCategory = 'Stock' | 'Crypto';

export interface StockInfo {
  symbol: string;
  name: string;
  volume: string;
  growth: string;
  description: string;
  industry: string;
  ceo: string;
  headquarters: string;
  category: AssetCategory;
  themeColor: string;
  history: Record<TimeFrame, StockDataPoint[]>;
}

export type StockSymbol = 'Apple' | 'Tesla' | 'Microsoft' | 'Disney' | 'Bitcoin' | 'Ethereum';

export interface AuthState {
  isAuthenticated: boolean;
  username: string | null;
}
