// admin/src/components/reviews/types.ts

export type ReviewStatus =
  | 'PENDING'
  | 'APPROVED'
  | 'REJECTED'
  | 'ON_HOLD'
  | 'CANCELLED';

export type ReviewStatusFilter =
  | 'ALL'
  | 'PENDING'
  | 'REPLIED'
  | 'ON_HOLD'
  | 'CANCEL'
  | 'APPROVED'
  | 'REJECTED';

export type RatingSecondaryFilter = 'ALL' | 'TOP' | 'LOW' | 'MAX_REVIEW' | 'MIN_REVIEW';

export type ReviewSortOption =
  | 'NEWEST'
  | 'OLDEST'
  | 'HIGHEST_RATING'
  | 'LOWEST_RATING'
  | 'MAX_REVIEW'
  | 'MIN_REVIEW';

export interface ProductSummary {
  id: string;
  name: string;
  code: string; // e.g. "#P2026"
  sku: string;
  categoryPath: string;
  price: number;
  originalPrice: number;
  stock: number;
  thumbnail: string;
  averageRating?: number;
  totalReviews?: number;
}

export interface ReviewItem {
  id: string;
  productId: string;
  product: ProductSummary;
  userId?: string | null;
  reviewerName: string;
  reviewerAvatar?: string;
  rating: number; // integer 1-5
  comment: string;
  adminReply?: string | null;
  isReplied: boolean;
  status: ReviewStatus;
  isAdminCreated: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ReviewFormData {
  productId: string;
  reviewerName: string;
  rating: number;
  comment: string;
  adminReply?: string;
  status: ReviewStatus;
}

export interface ReviewFormErrors {
  productId?: string;
  reviewerName?: string;
  rating?: string;
  comment?: string;
}

export interface ReviewPaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface ReviewCountsMeta {
  all: number;
  pending: number;
  replied: number;
  onHold: number;
  cancelled: number;
  approved: number;
  rejected: number;
  topRating: number;
  lowRating: number;
}

export interface ReviewListResponse {
  success: boolean;
  reviews: ReviewItem[];
  meta: ReviewPaginationMeta;
  counts: ReviewCountsMeta;
}
