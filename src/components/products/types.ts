export type ProductStatus = "ACTIVE" | "INACTIVE" | "DRAFT" | "DELETED";

export type MarketingBadgeKey =
  | "free_shipping"
  | "flash_sale"
  | "wholesale"
  | "coupon"
  | "featured";

export type ProductFilterTab =
  | "ALL"
  | "ACTIVE"
  | "INACTIVE"
  | "DRAFT"
  | "DELETE"
  | "VIEW_STOCK";

export type ProductSortOption =
  | "recently_added"
  | "oldest"
  | "price_asc"
  | "price_desc"
  | "stock_asc"
  | "best_selling";

export interface ProductItem {
  id: string;
  pId: string;
  title: string;
  sku: string;
  category: string;
  parentCategory: string;
  regularPrice: number;
  sellingPrice: number;
  marginTk: number;
  stock: number;
  totalSold: number;
  status: ProductStatus;
  marketingBadges: MarketingBadgeKey[];
  trend: number;
  trendDirection: "up" | "down";
  imageUrl?: string;
  createdAt: string;
  updatedAt: string;
  relativeTime: string;
  views: number;
  likes: number;
  wishlist: number;
  cart: number;
  orders: number;
  questions: number;
  rating: number;
  reviews: number;
  invoices: number;
  shares: number;
  inquiries: number;
}

export interface ProductStatusKpi {
  all: number;
  active: number;
  inactive: number;
  draft: number;
  deleted: number;
}
