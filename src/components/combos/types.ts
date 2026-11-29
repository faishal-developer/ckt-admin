// admin/src/components/combos/types.ts

export type ComboStatus = "ACTIVE" | "IN_ACTIVE" | "DRAFT" | "DELETED";

export type BundleDiscountType = "fixed" | "percentage";

export type ComboSortOption =
  | "newest"
  | "oldest"
  | "price_asc"
  | "price_desc"
  | "stock_asc"
  | "stock_desc"
  | "most_ordered";

export type ComboFilterTab = "ALL" | "ACTIVE" | "IN_ACTIVE" | "DRAFT" | "DELETED";

export interface ComboPackageItem {
  productId: string;
  title: string;
  sku: string;
  category: string;
  regularPrice: number;       // The strictly enforced bundle valuation price
  standalonePrice: number;    // Standalone discounted price (for display/comparison only)
  quantity: number;          // Quantity required per combo
  stock: number;             // Component product catalog inventory
  imageUrl?: string;
}

export interface ComboEngagementMetrics {
  views: number;
  likes: number;
  wishlist: number;
  cartAdds: number;
  bookmarks: number;
  comments: number;
  ratingScore: number;       // e.g. 4.5
  reviewCount: number;       // e.g. 14 -> "4.5/14"
  orders: number;
  shares: number;
  inquiries: number;
}

export interface ComboCategory {
  id: string;
  name: string;
  slug: string;
  description?: string;
  comboCount: number;
}

export interface ComboPackage {
  id: string;
  cId: string;               // e.g. "#C2126"
  title: string;
  subtitle: string;          // e.g. "Board arduino with USB cable (5 Products)"
  sku: string;
  category: string;
  categoryId: string;
  status: ComboStatus;
  items: ComboPackageItem[];
  regularTotal: number;      // Sum(regularPrice * quantity)
  bundleDiscountType: BundleDiscountType;
  bundleDiscountValue: number;
  bundleDiscountAmount: number;
  finalPrice: number;        // max(0, regularTotal - bundleDiscountAmount)
  availableStock: number;    // min(floor(product.stock / quantity))
  manualStockCap?: number | null; // Optional manual override limit
  effectiveStock: number;    // min(availableStock, manualStockCap ?? availableStock)
  metrics: ComboEngagementMetrics;
  coverImageUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ComboFormState {
  title: string;
  subtitle: string;
  sku: string;
  categoryId: string;
  categoryName: string;
  status: ComboStatus;
  items: ComboPackageItem[];
  bundleDiscountType: BundleDiscountType;
  bundleDiscountValue: number;
  manualStockCap: number | null;
  coverImageUrl?: string;
}
