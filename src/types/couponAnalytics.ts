export type CouponTabId = "bar-graph" | "details" | "summary";

export type CouponSortOption =
  | "highest-usage"
  | "lowest-usage"
  | "discount-value"
  | "redemption-count";

export interface CouponKpiCardItem {
  id: string;
  title: string;
  value: string;
  trendDirection: "up" | "down";
  trendPercentage: string;
  trendColor: string; // e.g. #25D366, #FF3300, #1877F2
  comparisonCount: string;
  bgClass?: string;
}

export interface CouponBarItem {
  id: string;
  code: string;
  name: string;
  uses: number;
  heightPx: number;
  percentageHeight: number;
  isPeak: boolean;
  discountGiven: number;
  revenueGenerated: number;
  discountType: "percentage" | "fixed";
  discountValue: number;
}

export interface CouponDetailItem {
  id: string;
  code: string;
  campaignName: string;
  type: "Percentage" | "Fixed Amount" | "Free Shipping";
  discountRate: string;
  minSpend: number;
  totalRedemptions: number;
  totalDiscountGiven: number;
  totalRevenue: number;
  expiryDate: string;
  status: "Active" | "Expired" | "Scheduled";
}

export interface CouponSummaryMetrics {
  totalCoupons: number;
  activeCoupons: number;
  totalRedemptions: number;
  totalDiscountGiven: number;
  totalRevenueGenerated: number;
  avgOrderValueWithCoupon: number;
  roiPercentage: number;
  couponConversionRate: number;
  topSegments: Array<{ name: string; percentage: number; count: number }>;
}
