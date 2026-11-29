export type CategoryLevel = 0 | 1 | 2;

export type CategoryStatus = 'active' | 'inactive';
export type CategoryFrontView = 'visible' | 'hidden';

export interface CategoryAncestor {
  id: string;
  name: string;
  slug: string;
}

export interface CategoryItem {
  id: string;
  code: string;
  name: string;
  slug: string;
  description?: string;
  level: CategoryLevel;
  parentId: string | null;
  parentName?: string | null;
  rootCategoryId?: string | null;
  path: string; // Materialized ancestor path e.g. "cat-001/sub-001"
  sortOrder: number;
  status: CategoryStatus;
  isActive: boolean;
  isFeatured: boolean;
  frontView: CategoryFrontView;
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string[];
  logoUrl: string;
  imageUrl?: string; // Canonical alias for logoUrl
  bannerUrl: string;
  coverImageUrl: string;
  productCount: number;
  createdAt: string;
  updatedAt: string;
  deletedAt?: string | null;
  ancestors?: CategoryAncestor[];
}

export interface CategoryTreeNode extends CategoryItem {
  children: CategoryTreeNode[];
  directProductCount: number;
  totalProductCount: number;
  levelPath: string; // e.g. "Components > Sensors > Temperature"
}

export interface CategoryFormData {
  id?: string;
  code?: string;
  name: string;
  slug: string;
  description?: string;
  level: CategoryLevel;
  parentId: string | null;
  rootCategoryId?: string;
  sortOrder: number;
  status: CategoryStatus;
  isActive: boolean;
  isFeatured: boolean;
  frontView: CategoryFrontView;
  metaTitle: string;
  metaDescription: string;
  metaKeywords: string[];
  logoUrl: string;
  imageUrl?: string;
  bannerUrl: string;
  coverImageUrl: string;
}

export interface CategoryFormErrors {
  name?: string;
  slug?: string;
  level?: string;
  parentId?: string;
  rootCategoryId?: string;
  metaTitle?: string;
  metaDescription?: string;
  logoUrl?: string;
  bannerUrl?: string;
  coverImageUrl?: string;
  general?: string;
}

export interface ReorderItem {
  id: string;
  parentId?: string | null;
  sortOrder: number;
}

export interface CategoryDeleteResponse {
  success: boolean;
  message: string;
  subcategoryCount?: number;
  productCount?: number;
  requiresReassignment?: boolean;
}

export interface MediaUploadSlotState {
  label: string;
  dimensionText: string;
  aspectHint: string;
  recommendedSize: string;
  value: string;
  field: 'logoUrl' | 'bannerUrl' | 'coverImageUrl';
  previewWidth?: number;
  previewHeight?: number;
}
