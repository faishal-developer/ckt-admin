export type ProductBaseEngagementTabId =
  | "all-product"
  | "product-base"
  | "question"
  | "rating"
  | "review"
  | "share-call"
  | "message-call";

export interface ProductBaseEngagementTab {
  id: ProductBaseEngagementTabId;
  label: string;
}

export type ProductBaseSortOptionId =
  | "default"
  | "highest-view"
  | "highest-rating"
  | "highest-review"
  | "highest-share"
  | "highest-message";

export interface ProductBaseSortOption {
  id: ProductBaseSortOptionId;
  label: string;
}

export interface ProductBaseRowItem {
  id: string;
  sn: number;
  sku: string; // e.g. "#P2026"
  title: string; // e.g. "Arduino UNO R3 (DIP) Made in Italy"
  breadcrumbs: string; // e.g. "Board with USB Cable ..."
  subSpecs: string; // e.g. "SKU: cpbddunor3italy   |"
  category: string; // e.g. "Category: Arduino, ESP & Raspberry Pi"
  currentPrice: number; // e.g. 250
  originalPrice: number; // e.g. 300
  activeStock: number; // e.g. 11
  secondaryStock: number; // e.g. 11
  viewFullView: string; // e.g. "350 / 250"
  rating: string; // e.g. "1250"
  review: string; // e.g. "950"
  share: string; // e.g. "125"
  messageCall: string; // e.g. "105"
  actionCount: number; // e.g. 23
}

export interface ProductBaseSummaryTotals {
  totalViewFullView: string; // "1214"
  visitorAvgEngage: string; // "950"
  addToWish: string; // "1214"
  addToCart: string; // "1023"
  orderValue: string; // "2450"
  metric6: string; // "2450"
  metric7: string; // "2450"
}
