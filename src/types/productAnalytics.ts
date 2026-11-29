export type ProductAnalyticsTabId =
  | "all-product"
  | "top-product"
  | "low-product"
  | "trending"
  | "comparison";

export type ProductSortOptionId =
  | "name-qty"
  | "views-desc"
  | "ratio-desc"
  | "stock-desc";

export interface ProductSortOption {
  id: ProductSortOptionId;
  label: string;
}

export type TrendDirection = "up" | "down";

export interface ProductAnalyticsItem {
  id: string;
  tag: string; // e.g. "#Product206"
  title: string;
  brand: string;
  sku: string;
  stock: number;
  price: number;
  category: string;
  subcategory: string;
  totalViews: number;
  uniqueVisitors: number;
  salesCount: number;
  orderRatio: number;
  trendPercent: number;
  trendDirection: TrendDirection;
  isActive: boolean;
  isTrending: boolean;
  badgeCount?: number;
}

export interface ProductSummaryStats {
  totalView: number;
  uniqueVisitors: number;
  averageReach: number;
  viewRatio: number;
  salesRatio: number;
  orderRatioSum: number;
  orderRatioNet: number;
}

export interface ProductFilterState {
  search: string;
  sort: ProductSortOptionId;
  tab: ProductAnalyticsTabId;
  outOfStockOnly: boolean;
  activeOnly: boolean;
  minViews?: number;
  maxViews?: number;
  minPrice?: number;
  maxPrice?: number;
  category?: string;
}
