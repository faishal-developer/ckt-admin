// admin/src/components/faqs/types.ts

export type FaqStatus = 'PENDING' | 'APPROVED' | 'ANSWERED' | 'ON_HOLD' | 'CANCEL';
export type FaqStatusFilter = 'ALL' | FaqStatus;
export type FaqSource = 'WEBSITE' | 'FACEBOOK' | 'WHATSAPP' | 'INSTAGRAM' | 'ADMIN';
export type FaqSortOption = 'NEWEST' | 'OLDEST' | 'UNANSWERED_FIRST' | 'MOST_QUESTIONS';
export type QuestionVolumeFilter = 'ALL' | 'MAX' | 'MIN';

export interface ProductSummary {
  id: string;
  name: string;
  code: string; // e.g., '#P2026'
  sku: string;
  category: string; // e.g., 'Boards & Modules › Development Boards'
  secondaryCategories?: string[];
  price: number;
  originalPrice: number;
  stock: number;
  thumbnail?: string;
  totalQuestions?: number;
}

export interface FaqItem {
  id: string;
  productId: string | null;
  product?: ProductSummary | null;
  askerName: string;
  askerAvatar?: string;
  source: FaqSource;
  question: string;
  answer?: string | null;
  answeredBy?: string | null;
  answeredAt?: string | null;
  status: FaqStatus;
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface FaqFormData {
  productId?: string | null;
  askerName: string;
  askerAvatar?: string;
  source: FaqSource;
  question: string;
  answer?: string;
  status?: FaqStatus;
}

export interface FaqPaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface FaqStatusCounts {
  all: number;
  pending: number;
  approved: number;
  answered: number;
  onHold: number;
  cancel: number;
}

export interface FaqListResponse {
  data: FaqItem[];
  meta: FaqPaginationMeta;
  statusCounts: FaqStatusCounts;
}
