export type TrendDirection = "up" | "down";

export interface SearchKpiCard {
  id: string;
  label: string;
  value: string;
  trend: TrendDirection;
  trendColor: string;
}

export type TimeGranularity = "daily" | "weekly" | "monthly" | "yearly";

export interface SplineDataPoint {
  timeLabel: string;
  totalSearch: number;
  uniqueUser: number;
  totalKeywords: number;
}

export interface SeriesVisibilityState {
  totalSearch: boolean;
  uniqueUser: boolean;
  totalKeywords: boolean;
}

export type SearchPillTabId =
  | "time-graph"
  | "all-keyword"
  | "summary"
  | "user-summary"
  | "top-match"
  | "top-not-match";

export interface SearchPillTab {
  id: SearchPillTabId;
  label: string;
}

export interface KeywordAnalyticsRow {
  id: string;
  keyword: string;
  hits: number;
  resultsCount: number;
  conversionRate: string;
  matchStatus: "match" | "not-match";
  lastSearched: string;
  category: string;
}

export interface UserSummaryRow {
  userId: string;
  userName: string;
  queryCount: number;
  lastKeyword: string;
  matchedCount: number;
  converted: boolean;
  timestamp: string;
}

export interface SearchSortOption {
  id: string;
  label: string;
}

export type KeywordMatchStatus = "Match" | "Not Match";

export interface KeywordSearchLogRow {
  id: string;
  sn: number;
  time: string;
  date: string;
  user: string;
  keyword: string;
  status: KeywordMatchStatus;
  resultCount: number;
  popupMessage?: string;
  suggestedAction?: string;
}

export interface KeywordTableSummary {
  totalKeyword: number;
  totalUser: number;
  uniqueUser: number;
  totalMatch: number;
  totalNotMatch: number;
  resultCount: number;
}

export type KeywordSortOptionId =
  | "latest"
  | "result-desc"
  | "result-asc"
  | "match-first"
  | "not-match-first"
  | "alpha-asc";

export interface KeywordSortOption {
  id: KeywordSortOptionId;
  label: string;
}

export interface PaginationState {
  currentPage: number;
  totalPages: number;
  pageSize: number;
  totalRecords: number;
}

