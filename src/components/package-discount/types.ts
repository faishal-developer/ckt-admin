export type PackageTabId =
  | 'all-summary'
  | 'details'
  | 'high-performance'
  | 'low-performance';

export type PackageSortOption =
  | 'default'
  | 'highest-order'
  | 'lowest-order'
  | 'highest-value'
  | 'highest-discount'
  | 'bundle-size';

export interface PackageDiscountKpiCard {
  id: string;
  title: string;
  value: string;
  trendPercentage: string;
  trendPositive: boolean;
  comparisonCount: string;
  arrowColor: string;
  deltaColor: string;
}

export interface BundledProductItem {
  id: string;
  name: string;
  sku: string;
  imageUrl?: string;
  price: number;
}

export interface PackageDiscountRow {
  id: string;
  sn: string;
  packageCode: string; // e.g. "#CKT2026"
  bundleCount: number; // e.g. 2, 3, 4, 5
  packageName: string; // e.g. "Arduino Uno Project Promo"
  bundleSummary: string; // e.g. "ABC XYZ Combo ..."
  bundledProducts: BundledProductItem[];
  discountType: 'Flat' | 'Percentage';
  discountTypeLabel: string; // e.g. "Flat" or "5.5%"
  discountValue: number; // e.g. 175
  regularPrice: number; // e.g. 1230 in #FF3300
  packagePrice: number; // e.g. 20500 in #4D4D4D
  isActive: boolean;
  orderCount: number;
  totalOrderValue: number;
  performanceTier: 'high' | 'low' | 'normal';
}

export interface PackageSummaryTotals {
  totalPackages: number;
  totalBundledProducts: number;
  totalOrder: number;
  totalDiscount: number;
  totalProductValue: number;
}
