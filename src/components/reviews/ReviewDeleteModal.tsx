// admin/src/components/reviews/ReviewDeleteModal.tsx
'use client';

import React from 'react';
import { AlertTriangle, Trash2, Loader2 } from 'lucide-react';
import { ReviewItem } from './types';

interface ReviewDeleteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => Promise<void>;
  review: ReviewItem | null;
  isDeleting?: boolean;
}

export const ReviewDeleteModal: React.FC<ReviewDeleteModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  review,
  isDeleting = false,
}) => {
  if (!isOpen || !review) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="w-full max-w-[460px] bg-white rounded-lg border border-slate-200 shadow-xl overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        <div className="p-6 text-center space-y-4">
          <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center mx-auto">
            <AlertTriangle className="w-6 h-6" />
          </div>

          <div>
            <h3 className="text-base font-bold text-[#4D4D4D]">
              Delete Product Review?
            </h3>
            <p className="text-xs text-gray-500 mt-1">
              Are you sure you want to permanently delete this review by{' '}
              <span className="font-semibold text-gray-700">
                &ldquo;{review.reviewerName}&rdquo;
              </span>
              ?
            </p>
          </div>

          <div className="p-3 rounded-md bg-gray-50 border border-gray-200 text-left text-xs space-y-1">
            <p className="font-semibold text-gray-700 truncate">
              {review.product.name}
            </p>
            <p className="text-gray-500 line-clamp-2">
              &ldquo;{review.comment}&rdquo;
            </p>
            <p className="text-[11px] text-[#1877F2] font-medium pt-1">
              Score: {review.rating}/5 Stars • Status: {review.status}
            </p>
          </div>

          <p className="text-[11px] text-amber-600 bg-amber-50 p-2 rounded border border-amber-200">
            Note: Deleting this review will automatically update the product&apos;s
            average rating and total reviews count.
          </p>

          <div className="flex items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              disabled={isDeleting}
              className="px-5 py-2 rounded-full border border-slate-200 text-xs font-semibold text-gray-700 hover:bg-gray-100 transition-colors"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={onConfirm}
              disabled={isDeleting}
              className="px-5 py-2 rounded-full bg-red-600 hover:bg-red-700 text-white text-xs font-semibold shadow-sm flex items-center gap-1.5 transition-colors disabled:opacity-50"
            >
              {isDeleting ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Trash2 className="w-3.5 h-3.5" />
              )}
              <span>Delete Permanently</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
