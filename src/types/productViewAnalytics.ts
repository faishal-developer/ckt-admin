export type TrendDirection = "up" | "down";

export interface ProductViewKpiMetric {
  id: string;
  label: string;
  value: string;
  trend: TrendDirection;
  deviceBreakdown?: {
    mobile: string;
    laptop: string;
  };
}

export type ProductViewTabId =
  | "time-graph"
  | "product-base"
  | "category-base"
  | "comparison-base"
  | "visitor-base";

export interface ProductViewTab {
  id: ProductViewTabId;
  label: string;
}

export type ChartTimeframe = "Daily" | "Weekly" | "Monthly";

export interface ProductViewSplinePoint {
  label: string;
  totalView: number;
  uniqueVisitor: number;
  fullViewCount: number;
}

export type SplineSeriesKey = "totalView" | "uniqueVisitor" | "fullViewCount";

export interface SeriesVisibilityState {
  totalView: boolean;
  uniqueVisitor: boolean;
  fullViewCount: boolean;
}

export interface SeriesConfigItem {
  key: SplineSeriesKey;
  label: string;
  stroke: string;
  gradientId: string;
  filterId: string;
}

export interface ProductBaseRow {
  id: string;
  sku: string;
  title: string;
  category: string;
  totalViews: number;
  uniqueVisitors: number;
  cartCount: number;
  conversionRate: string;
  bounceRate: string;
}

export interface CategoryBaseRow {
  id: string;
  category: string;
  productCount: number;
  views: number;
  visitors: number;
  cartShare: string;
  growth: string;
}
