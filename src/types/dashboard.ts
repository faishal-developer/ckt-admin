export type MetricTrend = "up" | "down" | "neutral";

export interface SparklinePoint {
  time: string;
  value: number;
}

export interface KpiMetricItem {
  id: string;
  label: string;
  count: number | string;
  percentage: string;
  trend: MetricTrend;
  trendColor?: string;
  amount: string;
  amountColor?: string;
  pillVariant?: "solid" | "outlined";
  href?: string;
}

export interface KpiStripConfig {
  id: string;
  title: string;
  iconName: "shopping-cart" | "truck" | "trending-up" | "file-text";
  theme: "blue" | "white";
  sparklineColor: string;
  sparklineData: SparklinePoint[];
  metrics: KpiMetricItem[];
}

export interface QuickAlertTask {
  id: string;
  label: string;
  badge: string | number;
  width?: string;
}

export interface QuickActionItem {
  id: string;
  label: string;
  iconName:
    | "layout-grid"
    | "panels-top-left"
    | "map-pin-package"
    | "message-circle-question"
    | "star"
    | "map"
    | "bar-chart-3"
    | "circle-user-round";
  href?: string;
}

export type EntityType = "product" | "combo" | "category";

export type MetricFilterKey =
  | "order"
  | "cart"
  | "wishlist"
  | "visitor"
  | "view"
  | "like";

export interface MetricCellData {
  percentage: string;
  count: number;
  trend: MetricTrend;
}

export interface EntityRowData {
  id: string;
  serialNumber: number;
  productId: string;
  thumbnail: string;
  title: string;
  sku: string;
  qty: number;
  isSelected?: boolean;
  isStatusActive?: boolean;
  metrics: Record<MetricFilterKey, MetricCellData>;
}

export interface DistrictOrderStat {
  id: string;
  name: string;
  orderCount: number;
  percentage: number;
  coordinates?: { lat: number; lng: number };
}

export interface DivisionOrderStat {
  id: string;
  name: string;
  orderCount: number;
  percentage: number;
  pinCoordinates: { x: number; y: number };
  districts: DistrictOrderStat[];
}

export interface LatestSearchItem {
  id: string;
  keyword: string;
  resultCount: number;
  hits: number;
}

export type ModerationStatus = "Approved" | "Pending";

export interface LatestReviewItem {
  id: string;
  sku: string;
  productTitle: string;
  productImage?: string;
  rating: number; // 1 to 5
  comment: string;
  customerName: string;
  createdAt: string;
  status: ModerationStatus;
}

export interface LatestQuestionItem {
  id: string;
  sku: string;
  productTitle: string;
  productImage?: string;
  question: string;
  customerName: string;
  createdAt: string;
  status: ModerationStatus;
}

