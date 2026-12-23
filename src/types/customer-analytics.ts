export type CustomerAnalyticsTabId =
  | "time-graph"
  | "product-base"
  | "category-base"
  | "customer-base";

export interface CustomerAnalyticsTab {
  id: CustomerAnalyticsTabId;
  label: string;
}

export interface KpiMetric {
  id: string;
  label: string;
  value: string;
  change: string;
  isPositive: boolean;
  previousValue: string;
}

export type TimeGranularity = "Daily" | "Weekly" | "Monthly";
export type TimePeriod = "Last 30 Days" | "Last 7 Days" | "Today" | "Last 24 Hours";

export interface CustomerTimeGraphPoint {
  timestamp: string;
  totalView: number;
  comparisonView: number;
  wishList: number;
  addToCart: number;
  checkoutStarted: number;
  order: number;
  cancelled: number;
}

export type FunnelFilterTabId =
  | "all"
  | "wish-list"
  | "add-to-cart"
  | "checkout"
  | "order"
  | "cancel";

export interface FunnelFilterTab {
  id: FunnelFilterTabId;
  label: string;
}

export type ProductSortOptionId =
  | "most-viewed"
  | "highest-orders"
  | "highest-order-value"
  | "most-wishlisted"
  | "most-carted"
  | "most-cancelled";

export interface ProductSortOption {
  id: ProductSortOptionId;
  label: string;
}

export interface CustomerProductRow {
  id: string;
  sn: number;
  sku: string;
  name: string;
  variant: string;
  stock: number;
  skuCode: string;
  breadcrumb: string;
  category: string;
  price: number;
  mrp: number;
  tagId: string; // e.g. "#P2026"
  views: number;
  activeCount: number;
  secondaryCount: number;
  viewFullView: string;
  wishList: string;
  addToCart: number;
  order: number;
  cancel: number;
  conversionRate: string;
  isPositiveTrend: boolean;
}

export interface CustomerCategoryRow {
  id: string;
  sn: number;
  categoryName: string;
  productsCount: number;
  viewFullView: string;
  wishList: string;
  addToCart: number;
  order: number;
  orderValue: number;
  cancel: number;
  conversionRate: string;
  isPositiveTrend: boolean;
}

export type CustomerSegmentId =
  | "all"
  | "new"
  | "returning"
  | "vip"
  | "at-risk";

export interface CustomerSegmentRow {
  id: string;
  sn: number;
  customerName: string;
  phone: string;
  segment: CustomerSegmentId;
  totalViews: number;
  wishList: number;
  cartItems: number;
  totalOrders: number;
  totalOrderValue: number;
  cancelled: number;
  lastActive: string;
}

export interface CustomerSummaryTotals {
  viewFullView: string;
  addWish: string;
  visitorAvgEng: string;
  totalCart: string;
  orderValue: string;
  totalOrder: string;
  totalCancel: string;
}
