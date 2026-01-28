export interface DailyClick {
  date: string; // YYYY-MM-DD
  count: number;
}

export interface LinkData {
  id: string;
  longUrl: string;
  shortUrl: string;
  slug: string;
  totalClicks: number;
  createdAt: string; // ISO string
  lastClickedAt: string | null; // ISO string
  dailyClicks: DailyClick[];
}

export type SortField = 'createdAt' | 'totalClicks' | 'lastClickedAt';
export type SortOrder = 'asc' | 'desc';
