export type CouponTabType = 'details' | 'summary';

export type OrderStatusType = 'Delivered' | 'Pending' | 'Cancel';

export type CouponDiscountKind = 'flat' | 'percentage' | 'free_shipping' | 'flash';

export type CouponSortOption =
  | 'highest-usage'
  | 'lowest-usage'
  | 'discount-value'
  | 'redemption-count';

export interface CouponCardSummary {
  id: string;
  code: string; // e.g., "#AAAA", "#BBBB", "#CCCC", "#DDDD", "#EEEE", "#Circuit Point BD"
  title: string; // e.g., "First Time Discount", "Flat 50 BDT Off", "Flat Sale", "Free Shipping"
  subtitle?: string; // secondary line shown in Summary tab (e.g., "First Time Discount")
  discountKind: CouponDiscountKind;
  typeBadgeLabel: string; // e.g., "10%", "Flat: 65 ৳", "Free Shipping", "Flash: 70 ৳"
  totalUsage: number; // e.g., 5 or 125
  totalDiscount: number; // e.g., 250 or 11000
  orderValue: number; // e.g., 3254 or 25300
  totalCustomers: number; // e.g., 125
  uniqueCustomers: number; // e.g., 110
  imageUrl?: string;
}

export interface CouponUsageDetailRow {
  id: string;
  sn: number;
  time: string; // e.g., "10:23:11 PM"
  date: string; // e.g., "05/06/2026"
  orderId: string; // e.g., "#3026"
  customerName: string; // e.g., "Rahim Uddin"
  customerPhone: string; // e.g., "01845145632"
  couponCode: string; // e.g., "#KT2026"
  productImageUrl?: string;
  typeLabel: string; // e.g., "Flat: 65 ৳", "10%", "Free Shipping", "Flash: 70 ৳"
  discountAmount: number; // e.g., 1100
  orderValue: number; // e.g., 2500
  orderStatus: OrderStatusType; // "Delivered" | "Pending" | "Cancel"
}

export interface CouponAggregateMetrics {
  totalCoupons: number; // 12
  totalUsage: number; // 1214
  totalDiscount: number; // 1214
  orderValue: number; // 32101
  totalCustomers: number; // 1214
  uniqueCustomers: number; // 1014
}

// --- New Coupon Creation, Entity & Evaluation Contracts ---

export type CouponOfferType = 'PERCENTAGE' | 'FIXED_AMOUNT';

export interface CouponRecord {
  id: string;
  code: string;
  displayName: string;
  offerType: CouponOfferType;
  discountValue: number;
  startDate: string | null;
  endDate: string | null;
  thumbnailUrl: string | null;
  isActive: boolean;
  minSpend: number | null;
  maxSpend: number | null;
  totalCoupons: number | null;
  usedCount: number;
  remainingCoupons: number | null;
  perCustomerLimit: number | null;
  includedProductIds: string[];
  includedCategoryIds: string[];
  excludedProductIds: string[];
  excludedCategoryIds: string[];
  createdAt: string;
  updatedAt: string;
}

export interface CouponFormData {
  code: string;
  displayName: string;
  offerType: CouponOfferType;
  discountValue: number | '';
  startDate: string;
  endDate: string;
  thumbnailUrl: string;
  isActive: boolean;
  minSpend: number | '';
  maxSpend: number | '';
  totalCoupons: number | '';
  perCustomerLimit: number | '';
  includedProductIds: string[];
  includedCategoryIds: string[];
  excludedProductIds: string[];
  excludedCategoryIds: string[];
}

export interface CouponFormErrors {
  code?: string;
  displayName?: string;
  offerType?: string;
  discountValue?: string;
  startDate?: string;
  endDate?: string;
  minSpend?: string;
  maxSpend?: string;
  totalCoupons?: string;
  perCustomerLimit?: string;
  productControl?: string;
  general?: string;
}

export interface CartItemEvaluation {
  productId: string;
  categoryId?: string;
  subCategoryId?: string;
  name?: string;
  sku?: string;
  price?: number;
  unitPrice?: number;
  quantity: number;
}

export interface CouponEvaluationRequest {
  couponCode: string;
  customerId?: string;
  items: CartItemEvaluation[];
}

export interface CouponEvaluationResult {
  isValid: boolean;
  message: string;
  discountAmount: number;
  eligibleSubtotal: number;
  totalSubtotal: number;
  finalTotal: number;
  ineligibleItemIds: string[];
  eligibleItemIds: string[];
  offerType?: CouponOfferType;
  discountValue?: number;
}
