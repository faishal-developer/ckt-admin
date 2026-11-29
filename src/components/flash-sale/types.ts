export type CampaignStatus = 'Scheduled' | 'Running' | 'Expired' | 'Inactive';

export type DiscountBadgeVariant = 'flat-purple' | 'pct-blue' | 'flat-dark';

export type ViewMode = 'summary' | 'details';

export type SortOption =
  | 'newest'
  | 'oldest'
  | 'highest-order'
  | 'highest-value'
  | 'status';

export interface FlashSaleKpiCard {
  id: string;
  label: string;
  value: string;
  trendText?: string;
  trendPositive?: boolean;
  hasArrow?: boolean;
  trendColor?: string;
  arrowColor?: string;
}

export interface FlashSaleCampaign {
  id: string;
  sn: string;
  code: string;
  name: string;
  nameLine2?: string;
  startTime: string;
  startDate: string;
  endTime: string;
  endDate: string;
  discountLabel: string; // e.g. "Flat", "% Pct"
  discountScope: string; // e.g. "On Product", "On Category"
  discountVariant: DiscountBadgeVariant;
  discountValueNumber: number;
  remainingStock: number;
  totalStock: number;
  orderCount: number;
  totalDiscount: number;
  productValue: number;
  status: CampaignStatus;
  productCount: number;
  conversionRate?: number;
}

export interface FlashSaleSummaryTotals {
  totalCampaign: number;
  totalProduct: number;
  totalOrder: number;
  totalDiscount: number;
  productValue: number;
  currentStock: number;
  flashStock: number;
}

// --- Create Flash Sale Form & Stacked Pricing Schema ---

export type FlashDiscountType = 'PERCENTAGE' | 'FIXED_AMOUNT';

export type FlashTargetType = 'PRODUCT' | 'CATEGORY';

export interface FlashSaleItemForm {
  id: string; // client temporary id
  targetType: FlashTargetType;
  productId?: string;
  categoryId?: string;
  targetLabel: string;
  targetSku?: string;
  targetThumbnail?: string;
  startDate: string;
  endDate: string;
  currentPrice: number;
  currentStock: number;
  flashPrice: number | '';
  flashStock: number | '';
  perCustomerLimit: number | '';
}

export interface FlashSaleFormData {
  name: string;
  discountType: FlashDiscountType;
  bannerText: string;
  bannerColor: string;
  bannerImageUrl: string;
  isActive: boolean;
  startDate: string;
  endDate: string;
  items: FlashSaleItemForm[];
}

export interface FlashSaleFormErrors {
  name?: string;
  discountType?: string;
  bannerColor?: string;
  startDate?: string;
  endDate?: string;
  items?: Record<string, { flashPrice?: string; flashStock?: string; target?: string }>;
  general?: string;
}

export interface FlashSaleItemRecord {
  id: string;
  flashSaleId: string;
  targetType: FlashTargetType;
  productId: string | null;
  categoryId: string | null;
  targetLabel: string;
  targetSku: string | null;
  targetThumbnail: string | null;
  startDate: string | null;
  endDate: string | null;
  flashPrice: number;
  flashStock: number | null;
  soldCount: number;
  perCustomerLimit: number | null;
}

export interface FlashSaleRecord {
  id: string;
  code: string;
  name: string;
  discountType: FlashDiscountType;
  bannerText: string | null;
  bannerColor: string | null;
  bannerImageUrl: string | null;
  isActive: boolean;
  startDate: string;
  endDate: string | null;
  items: FlashSaleItemRecord[];
  createdAt: string;
  updatedAt: string;
}

export interface StackedProductPricing {
  originalPrice: number;
  regularDiscountAmount: number;
  regularDiscountPercent: number;
  priceAfterRegularDiscount: number; // Current Price (Baseline)
  hasActiveFlashSale: boolean;
  flashSale: {
    id: string;
    name: string;
    bannerText?: string;
    bannerColor?: string;
    endDate?: string | null;
    flashDiscountAmount: number;
    flashDiscountPercent: number;
    remainingFlashStock: number | null;
    perCustomerLimit: number | null;
  } | null;
  finalPrice: number;
  totalDiscountAmount: number;
  totalDiscountPercent: number;
}
