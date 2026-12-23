export type EngagementFilterTabId =
  | "time-graph"
  | "product-base"
  | "category-base"
  | "customer-base";

export interface EngagementFilterTab {
  id: EngagementFilterTabId;
  label: string;
}

export type EngagementTimeframe = "Daily" | "Weekly" | "Monthly";

export interface EngagementKpiMetric {
  id: string;
  label: string;
  value: string;
  change: string;
  isPositive: boolean;
  subTrendValue: string;
}

export interface EngagementSplinePoint {
  label: string;
  uniqueVisitor: number;
  totalOrder: number;
  loveLikeCount: number;
  questionCount: number;
  ratingCount: number;
  reviewCount: number;
  shareCallCount: number;
  messageCount: number;
}

export interface EngagementSeriesVisibility {
  uniqueVisitor: boolean;
  totalOrder: boolean;
  loveLikeCount: boolean;
  questionCount: boolean;
  ratingCount: boolean;
  reviewCount: boolean;
  shareCallCount: boolean;
  messageCount: boolean;
}

export interface EngagementProductItem {
  id: string;
  sn: number;
  productName: string;
  sku: string;
  category: string;
  uniqueVisitors: number;
  orders: number;
  loveLikes: number;
  questions: number;
  reviews: number;
  rating: number;
  engagementScore: number;
}

export interface EngagementCategoryItem {
  id: string;
  categoryName: string;
  productsCount: number;
  uniqueVisitors: number;
  totalOrders: number;
  loveLikes: number;
  inquiries: number;
  engagementRate: string;
}

export interface EngagementCustomerCohort {
  id: string;
  cohortName: string;
  usersCount: number;
  avgEngagementTime: string;
  interactionsPerUser: number;
  conversionRate: string;
}
