export type LoyaltyTierName =
  | 'Bronze'
  | 'Silver'
  | 'Gold'
  | 'Platinum'
  | 'Diamond';

export interface LoyaltyTierConfig {
  id: string;
  name: LoyaltyTierName;
  badgeColor: string; // e.g. #FB923C, #94A3B8, #EAB308, #6366F1, #FE549E
  minCumulativeSpendBDT: number; // e.g. 10000, 50000, 100000, 250000, 500000
  discountPercent: number; // e.g. 1, 2, 3, 4, 5
  minOrderSpendBDT: number; // e.g. 100, 200, 300, 400, 500
  maxDiscountCapBDT?: number; // 0 = no cap
  customerCount: number;
  isActive: boolean;
}

export interface LoyaltyRulesSettings {
  enableGlobally: boolean;
  applyOnRegularProducts: boolean;
  applyOnFlatDiscountOnly: boolean;
  calculationBase: 'post_flat_price' | 'original_mrp';
  excludeFlatPlusFreeDelivery: boolean;
  excludeFlashSale: boolean;
  excludePackageBundle: boolean;
  excludePromoCoupon: boolean;
  countPromotionalOrdersForUpgrade: boolean;
}

export interface LoyaltyKpiCard {
  id: string;
  label: string;
  value: string;
  trendPercentage: string;
  trendPositive: boolean;
  comparisonCount: string;
  arrowColor?: string;
  percentageColor?: string;
}

export interface OrderDiscountAuditItem {
  orderId: string;
  date: string;
  orderTotalBDT: number;
  eligibleSubtotalBDT: number;
  excludedSubtotalBDT: number;
  exclusionReason?: string;
  loyaltyDiscountSavedBDT: number;
  appliedTier: LoyaltyTierName;
}

export interface CustomerLoyaltyRow {
  id: string;
  sn: string;
  name: string;
  phone: string;
  avatarUrl?: string;
  tier: LoyaltyTierName;
  discountPercent: number; // 1, 2, 3, 4, 5
  totalOrders: number;
  discountGetBDT: number; // cumulative discount received
  orderValueBDT: number; // cumulative completed order value
  nextTierName: LoyaltyTierName | 'Max';
  nextTierProgressPercent: number; // 0 to 100
  nextTierTargetSpendBDT: number;
  recentOrdersAudit: OrderDiscountAuditItem[];
}

export interface LoyaltySummaryTotals {
  totalCustomers: number;
  activeLoyalCustomers: number;
  totalOrders: number;
  totalDiscountBDT: number;
  totalOrderValueBDT: number;
}

export type LoyaltySortOption =
  | 'highest-value'
  | 'most-orders'
  | 'highest-discount'
  | 'closest-rank'
  | 'recently-upgraded';

export type LoyaltyFilterTab = 'all' | LoyaltyTierName;
