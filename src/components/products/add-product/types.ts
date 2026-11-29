// admin/src/components/products/add-product/types.ts

export interface CategoryNode {
  id: string;
  name: string;
  level: number;
  parentId?: string;
  children?: CategoryNode[];
}

export interface PricingTier {
  id: string;
  minQuantity: number;
  discountPrice: number;
}

export interface ProductVariantGroup {
  id: string;
  attributeLabel: string; // e.g. "A", "Size", "Color"
  variantValue: string;   // e.g. "28", "30", "Red", "XL"
  imageUrl?: string;
  tiers: PricingTier[];
  startDate: string;      // MM/DD/YYYY
  endDate: string;        // MM/DD/YYYY
}

export interface ProductDimensions {
  unit: "mm" | "cm" | "inch" | "m";
  length: number | "";
  width: number | "";
  height: number | "";
}

export interface ProductWeight {
  unit: "gram" | "kg" | "lb" | "oz";
  weight: number | "";
}

export interface ProductWarrantyConfig {
  enabled: boolean;
  type: "No Warranty" | "Brand Warranty" | "Seller Warranty" | "Replacement Warranty";
  duration: "7 Days" | "1 Month" | "3 Months" | "6 Months" | "1 Year" | "2 Years" | "Lifetime";
  policy: string;
}

export interface ProductViewControls {
  showLikeLove: boolean;      // default false
  showSoldUnit: boolean;      // default true
  showTotalView: boolean;     // default false
  showStockQuantity: boolean; // default false
  showModelNumber: boolean;   // default false
}

export interface MediaAsset {
  id: string;
  url: string;
  name: string;
  type: "image" | "video";
  size?: string;
}

export interface ProductSelectedAttribute {
  attributeId: string;
  attributeSetName: string;
  attributeName: string;
  selectedValues: string[];
}

export interface ProductFormData {
  // Section 1: Title, Meta, Brand, Category
  titleEn: string;
  titleBn: string;
  metaTitleEn: string;
  metaDescriptionEn: string;
  shortDescription: string;
  brand: string; // "No Brand" or brand name
  brandId?: string | null;
  isNoBrand: boolean;
  selectedCategoryIds: string[];
  mainCategoryId: string;

  // Section 2: Images & Video
  images: Array<{
    slotIndex: number; // 0, 1, 2, 3
    url: string;
    altText?: string;
  }>;
  alternativeText: string;
  videoFileUrl?: string;
  videoFileName?: string;
  videoYoutubeUrl?: string;
  videoTitle?: string;
  videoAltText?: string;

  // Section 3: Pricing & Variants
  regularPrice: number | "";
  specialPrice: number | "";
  stockQuantity: number | "";
  sellerSku: string;
  hasQuantityPricing: boolean;
  variants: ProductVariantGroup[];

  // Section 4: Specifications & Detailed Description
  dimensions: ProductDimensions;
  weight: ProductWeight;
  specificationsEn: string;
  specificationsBn: string;
  descriptionEn: string;
  descriptionBn: string;

  // Section 5: Warranty
  warranty: ProductWarrantyConfig;

  // Section 6: View Control
  viewControl: ProductViewControls;

  // Optional Product Attributes
  attributes?: ProductSelectedAttribute[];

  // Optional Product Tags
  tagIds?: string[];

  // Metadata
  status?: "draft" | "published";
}
