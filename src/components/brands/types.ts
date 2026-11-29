// admin/src/components/brands/types.ts

export type BrandStatusFilter = 'all' | 'active' | 'inactive';

export type BrandSortOption =
  | 'newest'
  | 'oldest'
  | 'name_asc'
  | 'name_desc'
  | 'products_desc';

export interface BrandItem {
  id: string;
  brandCode: number;
  displayId: string; // e.g. "#BRD-001"
  name: string;
  slug: string;
  metaTitle?: string | null;
  metaDescription?: string | null;
  keyword?: string | null;
  logoUrl?: string | null;
  bannerUrl?: string | null;
  coverImageUrl?: string | null;
  isActive: boolean;
  frontView: boolean;
  totalProducts: number;
  categoryIds?: string[];
  createdAt: string;
  updatedAt: string;
}

export interface BrandFormData {
  name: string;
  metaTitle: string;
  metaDescription: string;
  keyword: string;
  logoUrl: string;
  bannerUrl: string;
  coverImageUrl: string;
  isActive: boolean;
  frontView: boolean;
}

export interface BrandFormErrors {
  name?: string;
  metaTitle?: string;
  metaDescription?: string;
  keyword?: string;
}

export interface BrandPaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface BrandListResponse {
  data: BrandItem[];
  meta: BrandPaginationMeta;
}
