// admin/src/components/attributes/types.ts

export type AttributeStatusFilter = 'all' | 'active' | 'inactive';

export type AttributeSortOption =
  | 'newest'
  | 'oldest'
  | 'set_asc'
  | 'name_asc'
  | 'values_desc';

export interface AttributeValueItem {
  id: string;
  attributeId?: string;
  value: string;
  sortOrder: number;
}

export interface AttributeCategoryRef {
  id: string;
  name: string;
}

export interface AttributeItem {
  id: string;
  attributeCode: number;
  displayId: string; // e.g. "#ATTR-001"
  attributeSetName: string;
  attributeName: string;
  slug: string;
  categoryId?: string | null;
  category?: AttributeCategoryRef | null;
  values: AttributeValueItem[];
  isActive: boolean;
  frontView: boolean;
  totalProducts: number;
  createdAt: string;
  updatedAt: string;
}

export interface AttributeFormData {
  attributeSetName: string;
  attributeName: string;
  categoryId?: string | null;
  isActive: boolean;
  frontView: boolean;
  values: string[];
}

export interface AttributePaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface AttributeListResponse {
  data: AttributeItem[];
  meta: AttributePaginationMeta;
}
