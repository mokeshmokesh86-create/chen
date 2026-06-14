export interface NewsArticle {
  id: string;
  title: string;
  summary: string;
  content: string;
  image: string;
  category: string;
  date: string;
  readTime: string;
}

export type MatchStatus = 'LIVE' | 'UPCOMING' | 'COMPLETED';

export interface Match {
  id: string;
  matchNumber: string;
  team1: string;
  team2: string;
  team1Logo: string;
  team2Logo: string;
  date: string;
  time: string;
  venue: string;
  tournament: string;
  status: MatchStatus;
  team1Score?: string;
  team2Score?: string;
  resultSummary?: string;
}

export interface MerchandiseItem {
  id: string;
  name: string;
  category: string;
  price: number;
  description: string;
  image: string;
  sizes: string[];
  isNew?: boolean;
  isSpecial?: boolean;
  rating: number;
}

export interface CartItem {
  id: string; // unique item id + size combination
  item: MerchandiseItem;
  size: string;
  quantity: number;
}

export interface FanMessage {
  id: string;
  name: string;
  message: string;
  timestamp: string;
  likes: number;
  hasWhistle: boolean;
}
