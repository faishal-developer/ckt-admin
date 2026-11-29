// admin/src/services/reviewAdminService.ts
import {
  ReviewItem,
  ReviewFormData,
  ReviewStatus,
  ReviewStatusFilter,
  RatingSecondaryFilter,
  ReviewSortOption,
  ReviewListResponse,
  ProductSummary,
} from '../components/reviews/types';
import {
  INITIAL_MOCK_REVIEWS,
  MOCK_REVIEW_PRODUCTS,
} from '../components/reviews/mockReviews';
import { persistReviewsToDisk, syncReviewsFromDisk, buildReviewsCsv } from './reviewPersistence';

let reviewsStore: ReviewItem[] = [...INITIAL_MOCK_REVIEWS];
const productsStore: ProductSummary[] = [...MOCK_REVIEW_PRODUCTS];

// Initial aggregation calculation for all products
function recalculateAllProductRatings(): void {
  for (const product of productsStore) {
    const approvedReviews = reviewsStore.filter(
      (r) => r.productId === product.id && r.status === 'APPROVED'
    );
    product.totalReviews = approvedReviews.length;
    if (approvedReviews.length > 0) {
      const sum = approvedReviews.reduce((acc, r) => acc + r.rating, 0);
      product.averageRating = Math.round((sum / approvedReviews.length) * 10) / 10;
    } else {
      product.averageRating = 0;
    }
  }

  // Sync product snapshot within reviews
  for (const review of reviewsStore) {
    const prod = productsStore.find((p) => p.id === review.productId);
    if (prod) {
      review.product = { ...prod };
    }
  }
}

// Run initial calculation
syncReviewsFromDisk(reviewsStore, productsStore);
recalculateAllProductRatings();

function matchesReviewProductHint(
  review: ReviewItem,
  productId?: string,
  productSlug?: string,
  productName?: string
): boolean {
  if (productId && review.productId === productId) return true;
  const hay = `${review.productId} ${review.product?.name || ''} ${review.product?.sku || ''}`.toLowerCase();
  const hint = (productSlug || productName || '').toLowerCase().replace(/-/g, ' ');
  const tokens = hint.split(/\s+/).filter((t) => t.length >= 3);
  return tokens.length > 0 && tokens.some((t) => hay.includes(t));
}

export class ReviewAdminService {
  /**
   * Recalculates product rating statistics using ONLY APPROVED reviews
   */
  private static recalculateProductRating(productId: string): void {
    const product = productsStore.find((p) => p.id === productId);
    if (!product) return;

    const approvedReviews = reviewsStore.filter(
      (r) => r.productId === productId && r.status === 'APPROVED'
    );

    product.totalReviews = approvedReviews.length;
    if (approvedReviews.length > 0) {
      const sum = approvedReviews.reduce((acc, r) => acc + r.rating, 0);
      product.averageRating = Math.round((sum / approvedReviews.length) * 10) / 10;
    } else {
      product.averageRating = 0;
    }

    // Update snapshots in reviews
    for (const review of reviewsStore) {
      if (review.productId === productId) {
        review.product = { ...product };
      }
    }
  }

  static getCatalogProducts(): ProductSummary[] {
    syncReviewsFromDisk(reviewsStore, productsStore);
    return productsStore.map((p) => ({ ...p }));
  }

  static getReviews(params: {
    page?: number;
    limit?: number;
    search?: string;
    status?: ReviewStatusFilter;
    ratingSecondaryFilter?: RatingSecondaryFilter;
    sortBy?: ReviewSortOption;
    productId?: string;
    productSlug?: string;
    productName?: string;
  }): ReviewListResponse {
    syncReviewsFromDisk(reviewsStore, productsStore);
    const page = Math.max(1, params.page || 1);
    const limit = Math.max(1, Math.min(100, params.limit || 10));
    const search = (params.search || '').trim().toLowerCase();
    const status = params.status || 'ALL';
    const ratingFilter = params.ratingSecondaryFilter || 'ALL';
    const sortBy = params.sortBy || 'NEWEST';

    let result = [...reviewsStore];

    if (params.productId || params.productSlug || params.productName) {
      result = result.filter((r) =>
        matchesReviewProductHint(r, params.productId, params.productSlug, params.productName)
      );
    }

    // Status filtering
    if (status !== 'ALL') {
      if (status === 'REPLIED') {
        result = result.filter(
          (r) => r.isReplied || (r.adminReply && r.adminReply.trim().length > 0)
        );
      } else if (status === 'CANCEL') {
        result = result.filter((r) => r.status === 'CANCELLED');
      } else {
        result = result.filter((r) => r.status === status);
      }
    }

    // Secondary rating filter
    if (ratingFilter === 'TOP') {
      result = result.filter((r) => r.rating >= 4);
    } else if (ratingFilter === 'LOW') {
      result = result.filter((r) => r.rating <= 2);
    }

    // Keyword search
    if (search) {
      result = result.filter((r) => {
        return (
          r.reviewerName.toLowerCase().includes(search) ||
          r.comment.toLowerCase().includes(search) ||
          (r.adminReply && r.adminReply.toLowerCase().includes(search)) ||
          r.product.name.toLowerCase().includes(search) ||
          r.product.sku.toLowerCase().includes(search) ||
          r.product.code.toLowerCase().includes(search) ||
          r.product.categoryPath.toLowerCase().includes(search)
        );
      });
    }

    // Sorting
    result.sort((a, b) => {
      switch (sortBy) {
        case 'NEWEST':
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        case 'OLDEST':
          return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        case 'HIGHEST_RATING':
          return b.rating - a.rating;
        case 'LOWEST_RATING':
          return a.rating - b.rating;
        case 'MAX_REVIEW':
          return (b.product.totalReviews || 0) - (a.product.totalReviews || 0);
        case 'MIN_REVIEW':
          return (a.product.totalReviews || 0) - (b.product.totalReviews || 0);
        default:
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      }
    });

    const total = result.length;
    const totalPages = Math.ceil(total / limit) || 1;
    const startIndex = (page - 1) * limit;
    const paginatedReviews = result.slice(startIndex, startIndex + limit);

    // Global counts metadata for filter pills
    const counts = {
      all: reviewsStore.length,
      pending: reviewsStore.filter((r) => r.status === 'PENDING').length,
      replied: reviewsStore.filter((r) => r.isReplied || Boolean(r.adminReply?.trim())).length,
      onHold: reviewsStore.filter((r) => r.status === 'ON_HOLD').length,
      cancelled: reviewsStore.filter((r) => r.status === 'CANCELLED').length,
      approved: reviewsStore.filter((r) => r.status === 'APPROVED').length,
      rejected: reviewsStore.filter((r) => r.status === 'REJECTED').length,
      topRating: reviewsStore.filter((r) => r.rating >= 4).length,
      lowRating: reviewsStore.filter((r) => r.rating <= 2).length,
    };

    return {
      success: true,
      reviews: paginatedReviews,
      meta: {
        page,
        limit,
        total,
        totalPages,
      },
      counts,
    };
  }

  static getReviewById(id: string): ReviewItem | undefined {
    syncReviewsFromDisk(reviewsStore, productsStore);
    const review = reviewsStore.find((r) => r.id === id);
    return review ? { ...review } : undefined;
  }

  static createReview(data: ReviewFormData): ReviewItem {
    syncReviewsFromDisk(reviewsStore, productsStore);
    const product = productsStore.find((p) => p.id === data.productId);
    if (!product) {
      throw new Error(`Product with ID "${data.productId}" not found.`);
    }

    const now = new Date().toISOString();
    const newId = `rev-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
    const hasReply = Boolean(data.adminReply && data.adminReply.trim().length > 0);

    const newReview: ReviewItem = {
      id: newId,
      productId: data.productId,
      product: { ...product },
      userId: null,
      reviewerName: data.reviewerName.trim() || 'Admin Reviewer',
      reviewerAvatar: undefined,
      rating: Math.min(5, Math.max(1, Math.round(data.rating))),
      comment: data.comment.trim(),
      adminReply: hasReply ? data.adminReply?.trim() : null,
      isReplied: hasReply,
      status: data.status || 'APPROVED', // Default approved when created by Admin
      isAdminCreated: true,
      createdAt: now,
      updatedAt: now,
    };

    reviewsStore.unshift(newReview);
    this.recalculateProductRating(data.productId);
    persistReviewsToDisk(reviewsStore, productsStore);

    return { ...newReview };
  }

  static createPublicReview(input: {
    productId: string;
    productSlug?: string;
    productName?: string;
    reviewerName: string;
    rating: number;
    comment: string;
  }): ReviewItem {
    syncReviewsFromDisk(reviewsStore, productsStore);
    const matched = productsStore.find((p) => {
      if (p.id === input.productId) return true;
      const hint = (input.productSlug || input.productName || '').toLowerCase().replace(/-/g, ' ');
      const tokens = hint.split(/\s+/).filter((t) => t.length >= 3);
      return tokens.length > 0 && tokens.some((t) => p.name.toLowerCase().includes(t));
    });
    const resolvedProduct: ProductSummary = matched || {
      id: input.productId,
      name: input.productName || input.productSlug || 'Storefront Product',
      code: '#EXT',
      sku: input.productSlug || input.productId,
      categoryPath: 'Storefront',
      price: 0,
      originalPrice: 0,
      stock: 0,
      thumbnail: '',
    };
    const now = new Date().toISOString();
    const newReview: ReviewItem = {
      id: `rev-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`,
      productId: resolvedProduct.id,
      product: { ...resolvedProduct },
      userId: null,
      reviewerName: input.reviewerName.trim(),
      rating: Math.min(5, Math.max(1, Math.round(input.rating))),
      comment: input.comment.trim(),
      adminReply: null,
      isReplied: false,
      status: 'PENDING',
      isAdminCreated: false,
      createdAt: now,
      updatedAt: now,
    };
    reviewsStore.unshift(newReview);
    persistReviewsToDisk(reviewsStore, productsStore);
    return { ...newReview };
  }

  static updateReview(id: string, data: Partial<ReviewFormData>): ReviewItem {
    syncReviewsFromDisk(reviewsStore, productsStore);
    const index = reviewsStore.findIndex((r) => r.id === id);
    if (index === -1) {
      throw new Error(`Review with ID "${id}" not found.`);
    }

    const existing = reviewsStore[index];
    const previousProductId = existing.productId;
    const newProductId = data.productId || existing.productId;

    let targetProduct = existing.product;
    if (newProductId !== previousProductId) {
      const found = productsStore.find((p) => p.id === newProductId);
      if (!found) {
        throw new Error(`Product with ID "${newProductId}" not found.`);
      }
      targetProduct = { ...found };
    }

    const hasReply =
      data.adminReply !== undefined
        ? Boolean(data.adminReply && data.adminReply.trim().length > 0)
        : existing.isReplied;

    const updated: ReviewItem = {
      ...existing,
      productId: newProductId,
      product: targetProduct,
      reviewerName:
        data.reviewerName !== undefined
          ? data.reviewerName.trim()
          : existing.reviewerName,
      rating:
        data.rating !== undefined
          ? Math.min(5, Math.max(1, Math.round(data.rating)))
          : existing.rating,
      comment:
        data.comment !== undefined ? data.comment.trim() : existing.comment,
      adminReply:
        data.adminReply !== undefined
          ? data.adminReply.trim() || null
          : existing.adminReply,
      isReplied: hasReply,
      status: data.status !== undefined ? data.status : existing.status,
      updatedAt: new Date().toISOString(),
    };

    reviewsStore[index] = updated;

    this.recalculateProductRating(previousProductId);
    if (newProductId !== previousProductId) {
      this.recalculateProductRating(newProductId);
    }
    persistReviewsToDisk(reviewsStore, productsStore);

    return { ...updated };
  }

  static updateReviewStatus(id: string, status: ReviewStatus): ReviewItem {
    syncReviewsFromDisk(reviewsStore, productsStore);
    const index = reviewsStore.findIndex((r) => r.id === id);
    if (index === -1) {
      throw new Error(`Review with ID "${id}" not found.`);
    }

    const existing = reviewsStore[index];
    const updated: ReviewItem = {
      ...existing,
      status,
      updatedAt: new Date().toISOString(),
    };

    reviewsStore[index] = updated;
    this.recalculateProductRating(existing.productId);
    persistReviewsToDisk(reviewsStore, productsStore);

    return { ...updated };
  }

  static deleteReview(id: string): boolean {
    syncReviewsFromDisk(reviewsStore, productsStore);
    const review = reviewsStore.find((r) => r.id === id);
    if (!review) return false;

    const productId = review.productId;
    reviewsStore = reviewsStore.filter((r) => r.id !== id);

    this.recalculateProductRating(productId);
    persistReviewsToDisk(reviewsStore, productsStore);
    return true;
  }

  static exportCsv(params: {
    search?: string;
    status?: ReviewStatusFilter;
    ratingSecondaryFilter?: RatingSecondaryFilter;
    sortBy?: ReviewSortOption;
  }): string {
    const { reviews } = this.getReviews({ ...params, page: 1, limit: 10000 });
    return buildReviewsCsv(reviews);
  }

  static resetToDefault(): void {
    reviewsStore = [...INITIAL_MOCK_REVIEWS];
    recalculateAllProductRatings();
    persistReviewsToDisk(reviewsStore, productsStore);
  }
}
