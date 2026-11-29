export type ProductBaseSubTabId =
  | "all-product"
  | "top-view"
  | "engagement"
  | "high-perform"
  | "low-perform";

export interface ProductBaseSubTab {
  id: ProductBaseSubTabId;
  label: string;
}

export type ProductBaseSortOptionId =
  | "default"
  | "highest-view"
  | "highest-order"
  | "highest-wish"
  | "highest-cart"
  | "trend-high-low";

export interface ProductBaseSortOption {
  id: ProductBaseSortOptionId;
  label: string;
}

export interface ProductAnalyticsRow {
  id: string;
  sn: number;
  img?: string;
  sku: string; // e.g. "#P2026"
  name: string; // e.g. "Arduino UNO R3 (DIP) Made in Italy"
  spec: string; // e.g. "Board USB Cable Robotics P..."
  categoryPath: string; // e.g. "SKU: category > sub category with cable"
  categoryTag: string; // e.g. "Arduinory"
  subTags: string; // e.g. "Arrduinory, Esp"
  currentPrice: number; // e.g. 250
  regularPrice: number; // e.g. 300
  primaryMetric: number; // e.g. 11
  secondaryMetric: number; // e.g. 11
  viewCount: number; // e.g. 350
  fullViewCount: number; // e.g. 250
  visitorCount: number; // e.g. 350
  avgEngageCount: number; // e.g. 250
  addToWish: number; // e.g. 125
  addToCart: number; // e.g. 105
  orderCount: number; // e.g. 23
  vTrend: number; // e.g. 12.5
  isPositiveTrend: boolean;
}

export interface ProductAnalyticsSummaryTotals {
  totalView: number;
  allView: number;
  visitorEngage1: number;
  visitorEngage2: number;
  addToWish: number;
  addToCart: number;
  orderValue: number;
}

export interface ProductAnalyticsPaginationState {
  currentPage: number;
  pageSize: number;
  totalRecords: number;
  totalPages: number;
}
