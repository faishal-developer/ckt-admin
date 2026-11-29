export type EngagementSubTab =
  | "all-product"
  | "love-like"
  | "question"
  | "rating"
  | "review"
  | "share"
  | "message-call";

export type ProductSortOptionId =
  | "default"
  | "most-viewed"
  | "most-loved"
  | "most-questions"
  | "highest-rating"
  | "most-reviews"
  | "most-shared"
  | "most-messages";

export interface SortOptionItem {
  id: ProductSortOptionId;
  label: string;
}

export interface ProductEngagementItem {
  id: string;
  sn: number;
  pid: string; // e.g. "#P2026"
  image?: string;
  title: string;
  sku: string;
  category: string;
  currentPrice: number;
  originalPrice: number;
  activeStock: number;
  reservedStock: number;
  viewCount: number;
  fullViewCount: number;
  loveCount: number;
  questionCount: number;
  ratingCount: number;
  reviewCount: number;
  shareCount: number;
  messageCallCount: number;
}

export interface EngagementSummaryMetrics {
  totalView: number;
  fullView: number;
  visitor: number;
  avgEngage: number;
  addToWish: number;
  addToCart: number;
  orderValue: number;
}

export interface PaginationState {
  currentPage: number;
  pageSize: number;
  totalRecords: number;
  totalPages: number;
}
