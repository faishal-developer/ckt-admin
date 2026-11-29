// admin/src/components/tags/types.ts

export type TagStatusFilter = 'all' | 'active' | 'inactive';

export type TagSortOption =
  | 'newest'
  | 'oldest'
  | 'name_asc'
  | 'name_desc'
  | 'products_desc';

export interface TagItem {
  id: string;
  tagCode: number;
  displayId: string; // e.g. "#TAG-001"
  name: string;
  slug: string;
  metaTitle?: string;
  metaDescription?: string;
  keyword?: string;
  categoryIds?: string[];
  isActive: boolean;
  frontView: boolean;
  totalProducts: number;
  createdAt: string;
  updatedAt: string;
}

export interface TagFormData {
  name: string;
  metaTitle?: string;
  metaDescription?: string;
  keyword?: string;
  isActive: boolean;
  frontView: boolean;
}

export interface TagPaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface TagListResponse {
  data: TagItem[];
  meta: TagPaginationMeta;
}

export interface ProductTagRef {
  id: string;
  name: string;
  slug: string;
}
