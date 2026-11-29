// admin/src/components/reviews/ReviewListContent.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { Loader2, MessageSquareOff } from 'lucide-react';
import {
  ReviewItem,
  ReviewStatus,
  ReviewStatusFilter,
  RatingSecondaryFilter,
  ReviewSortOption,
  ReviewPaginationMeta,
  ReviewCountsMeta,
  ProductSummary,
  ReviewFormData,
} from './types';
import { ReviewFilterBar } from './ReviewFilterBar';
import { ReviewTableHeader } from './ReviewTableHeader';
import { ReviewTableRow } from './ReviewTableRow';
import { ReviewPagination } from './ReviewPagination';
import { ReviewFormModal } from './ReviewFormModal';
import { ReviewDeleteModal } from './ReviewDeleteModal';

export const ReviewListContent: React.FC = () => {
  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  const [catalogProducts, setCatalogProducts] = useState<ProductSummary[]>([]);
  const [meta, setMeta] = useState<ReviewPaginationMeta>({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 1,
  });
  const [counts, setCounts] = useState<ReviewCountsMeta>({
    all: 0,
    pending: 0,
    replied: 0,
    onHold: 0,
    cancelled: 0,
    approved: 0,
    rejected: 0,
    topRating: 0,
    lowRating: 0,
  });

  const [search, setSearch] = useState<string>('');
  const [status, setStatus] = useState<ReviewStatusFilter>('ALL');
  const [secondaryFilter, setSecondaryFilter] = useState<RatingSecondaryFilter>('ALL');
  const [sortBy, setSortBy] = useState<ReviewSortOption>('NEWEST');
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [refreshToken, setRefreshToken] = useState<number>(0);
  const [isFormModalOpen, setIsFormModalOpen] = useState<boolean>(false);
  const [reviewToEdit, setReviewToEdit] = useState<ReviewItem | null>(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState<boolean>(false);
  const [reviewToDelete, setReviewToDelete] = useState<ReviewItem | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isDeleting, setIsDeleting] = useState<boolean>(false);
  const [isExporting, setIsExporting] = useState<boolean>(false);

  // Fetch catalog products once
  useEffect(() => {
    fetch('/api/admin/reviews?catalog=true')
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.products) {
          setCatalogProducts(data.products);
        }
      })
      .catch((err) => console.error('Failed to load products for review modal:', err));
  }, []);

  // Fetch reviews based on active filters
  useEffect(() => {
    let isMounted = true;
    const controller = new AbortController();

    async function loadReviews() {
      try {
        const params = new URLSearchParams({
          page: String(meta.page),
          limit: String(meta.limit),
          search,
          status,
          ratingFilter: secondaryFilter,
          sortBy,
        });

        const res = await fetch(`/api/admin/reviews?${params.toString()}`, {
          signal: controller.signal,
        });
        const data = await res.json();

        if (isMounted && data.success) {
          setReviews(data.reviews || []);
          if (data.meta) setMeta(data.meta);
          if (data.counts) setCounts(data.counts);
          setIsLoading(false);
        }
      } catch (err: unknown) {
        if ((err as Error)?.name !== 'AbortError') {
          console.error('Failed to fetch reviews:', err);
          if (isMounted) setIsLoading(false);
        }
      }
    }

    loadReviews();
    return () => {
      isMounted = false;
      controller.abort();
    };
  }, [meta.page, meta.limit, search, status, secondaryFilter, sortBy, refreshToken]);

  // Status toggle handler (instant optimistic update)
  const handleStatusChange = async (id: string, newStatus: ReviewStatus) => {
    setReviews((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: newStatus } : r))
    );

    try {
      const res = await fetch(`/api/admin/reviews/${id}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      const data = await res.json();
      if (!data.success) {
        // Revert on failure
        setRefreshToken((prev) => prev + 1);
      } else {
        // Refresh counts
        setRefreshToken((prev) => prev + 1);
      }
    } catch {
      setRefreshToken((prev) => prev + 1);
    }
  };

  // Submit create or edit
  const handleFormSubmit = async (formData: ReviewFormData) => {
    setIsSubmitting(true);
    try {
      if (reviewToEdit) {
        // Edit existing review
        const res = await fetch(`/api/admin/reviews/${reviewToEdit.id}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        });
        const data = await res.json();
        if (data.success) {
          setIsFormModalOpen(false);
          setReviewToEdit(null);
          setIsLoading(true);
          setRefreshToken((prev) => prev + 1);
        } else {
          alert(data.message || 'Failed to update review.');
        }
      } else {
        // Create new review
        const res = await fetch('/api/admin/reviews', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        });
        const data = await res.json();
        if (data.success) {
          setIsFormModalOpen(false);
          setIsLoading(true);
          setRefreshToken((prev) => prev + 1);
        } else {
          alert(data.message || 'Failed to create review.');
        }
      }
    } catch (err) {
      console.error('Submit review error:', err);
      alert('An unexpected error occurred while saving review.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Delete review handler
  const handleDeleteConfirm = async () => {
    if (!reviewToDelete) return;
    setIsDeleting(true);
    try {
      const res = await fetch(`/api/admin/reviews/${reviewToDelete.id}`, {
        method: 'DELETE',
      });
      const data = await res.json();
      if (data.success) {
        setIsDeleteModalOpen(false);
        setReviewToDelete(null);
        setIsLoading(true);
        setRefreshToken((prev) => prev + 1);
      } else {
        alert(data.message || 'Failed to delete review.');
      }
    } catch (err) {
      console.error('Delete review error:', err);
      alert('An error occurred while deleting review.');
    } finally {
      setIsDeleting(false);
    }
  };

  // Export CSV handler
  const handleExportCsv = async () => {
    setIsExporting(true);
    try {
      const params = new URLSearchParams({
        search,
        status,
        ratingFilter: secondaryFilter,
        sortBy,
      });

      const res = await fetch(`/api/admin/reviews/export?${params.toString()}`);
      const blob = await res.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `product-reviews-${new Date().toISOString().slice(0, 10)}.csv`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      console.error('Export error:', err);
    } finally {
      setIsExporting(false);
    }
  };

  const handleSelectAll = () => {
    if (selectedIds.size === reviews.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(reviews.map((r) => r.id)));
    }
  };

  const handleToggleSelect = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="w-full max-w-[1340px] mx-auto p-3 sm:p-6 space-y-5">
      {/* Top Filter and Action Bar */}
      <ReviewFilterBar
        search={search}
        onSearchChange={(val) => {
          setSearch(val);
          setMeta((prev) => ({ ...prev, page: 1 }));
        }}
        status={status}
        onStatusChange={(newStatus) => {
          setStatus(newStatus);
          setMeta((prev) => ({ ...prev, page: 1 }));
        }}
        secondaryFilter={secondaryFilter}
        onSecondaryFilterChange={(filter) => {
          setSecondaryFilter(filter);
          setMeta((prev) => ({ ...prev, page: 1 }));
        }}
        sortBy={sortBy}
        onSortByChange={(newSort) => {
          setSortBy(newSort);
          setMeta((prev) => ({ ...prev, page: 1 }));
        }}
        onAddNewReview={() => {
          setReviewToEdit(null);
          setIsFormModalOpen(true);
        }}
        onExport={handleExportCsv}
        counts={counts}
        isExporting={isExporting}
      />

      {/* Reviews Data Table Section */}
      <div className="w-full overflow-x-auto pb-2 no-scrollbar">
        <div className="space-y-2.5 min-w-[1080px]">
          <ReviewTableHeader
            allSelected={reviews.length > 0 && selectedIds.size === reviews.length}
            onSelectAll={handleSelectAll}
            hasItems={reviews.length > 0}
          />

          {isLoading ? (
            <div className="w-full h-64 bg-white border border-[#E2E8F0] rounded-md flex flex-col items-center justify-center gap-2 text-gray-500">
              <Loader2 className="w-7 h-7 text-[#1877F2] animate-spin" />
              <span className="text-xs font-medium">Loading reviews...</span>
            </div>
          ) : reviews.length === 0 ? (
            <div className="w-full h-64 bg-white border border-[#E2E8F0] rounded-md flex flex-col items-center justify-center gap-3 text-gray-500">
              <MessageSquareOff className="w-10 h-10 text-gray-300 stroke-[1.5]" />
              <p className="text-sm font-semibold text-gray-700">
                No Reviews Found
              </p>
              <p className="text-xs text-gray-400">
                Try adjusting your search keywords, status tabs, or rating filters.
              </p>
            </div>
          ) : (
            reviews.map((review, index) => (
              <ReviewTableRow
                key={review.id}
                review={review}
                serialNumber={(meta.page - 1) * meta.limit + index + 1}
                isSelected={selectedIds.has(review.id)}
                onToggleSelect={() => handleToggleSelect(review.id)}
                onEdit={(r) => {
                  setReviewToEdit(r);
                  setIsFormModalOpen(true);
                }}
                onDelete={(r) => {
                  setReviewToDelete(r);
                  setIsDeleteModalOpen(true);
                }}
                onStatusChange={handleStatusChange}
              />
            ))
          )}
        </div>
      </div>

      {/* Pagination Footer */}
      <ReviewPagination
        meta={meta}
        onPageChange={(newPage) => setMeta((prev) => ({ ...prev, page: newPage }))}
        onLimitChange={(newLimit) =>
          setMeta((prev) => ({ ...prev, limit: newLimit, page: 1 }))
        }
      />

      {/* Add / Edit Review Modal with key-reset */}
      <ReviewFormModal
        key={reviewToEdit?.id || (isFormModalOpen ? 'create' : 'closed')}
        isOpen={isFormModalOpen}
        onClose={() => {
          setIsFormModalOpen(false);
          setReviewToEdit(null);
        }}
        onSubmit={handleFormSubmit}
        reviewToEdit={reviewToEdit}
        catalogProducts={catalogProducts}
        isSubmitting={isSubmitting}
      />

      {/* Delete Confirmation Modal */}
      <ReviewDeleteModal
        isOpen={isDeleteModalOpen}
        onClose={() => {
          setIsDeleteModalOpen(false);
          setReviewToDelete(null);
        }}
        onConfirm={handleDeleteConfirm}
        review={reviewToDelete}
        isDeleting={isDeleting}
      />
    </div>
  );
};
