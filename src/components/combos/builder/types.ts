// admin/src/components/combos/builder/types.ts

export type ComboDiscountType = "FLAT" | "PERCENTAGE";
export type ComboStatus = "DRAFT" | "PUBLISHED" | "ARCHIVED";

export interface ComboVariantItem {
  id: string; // e.g. "var-1"
  code: string; // e.g. "#P2026-A"
  title: string; // e.g. "Black Edition / DIP"
  attributes: Record<string, string>; // e.g. { Color: "Black", Edition: "DIP" }
  sku: string;
  category: string;
  thumbnailUrl: string;
  originalPrice: number;
  effectiveUnitPrice: number;
  stock: number;
  quantity: number;
  isActive: boolean; // green (true) / red (false)
}

export interface ComboBuilderItem {
  id: string; // unique item entry id
  productId: string;
  code: string; // e.g. "#P2026"
  title: string;
  sku: string;
  category: string;
  categoryPath?: string;
  thumbnailUrl: string;
  isVariable: boolean;
  originalPrice: number; // for simple products
  effectiveUnitPrice: number; // calculated proportional price
  stock: number;
  quantity: number; // stepper >= 1
  isActive: boolean; // toggle included/excluded
  isExpanded?: boolean; // for variable products UI
  selectedVariantId?: string;
  variants?: ComboVariantItem[];
}

export interface ComboBuilderFinancials {
  originalTotal: number;
  discountType: ComboDiscountType;
  discountAmountInput: number;
  effectiveDiscount: number;
  discountedSubtotal: number;
  grandTotal: number;
  activeItemCount: number;
}

export interface ComboSummaryRecord {
  id: string;
  title: string;
  slug?: string;
  status: ComboStatus;
  discountType: ComboDiscountType;
  discountValue: number;
  originalTotal: number;
  grandTotal: number;
  activeItemCount: number;
  updatedAt: string;
}

export interface SearchCatalogProduct {
  id: string;
  code: string;
  title: string;
  sku: string;
  category: string;
  categoryPath: string;
  brand?: string;
  tags?: string[];
  thumbnailUrl: string;
  images?: string[];
  description?: string;
  specs?: string[];
  isVariable: boolean;
  basePrice: number;
  offerPrice?: number;
  stock: number;
  variants?: {
    id: string;
    code: string;
    title: string;
    attributes: Record<string, string>;
    sku: string;
    price: number;
    stock: number;
    thumbnailUrl: string;
  }[];
}
