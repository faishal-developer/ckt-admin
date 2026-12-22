// admin/src/components/reviews/ReviewFormModal.tsx
'use client';

import React, { useState } from 'react';
import { X, Star, Search, Loader2 } from 'lucide-react';
import Image from 'next/image';
import {
  ReviewItem,
  ReviewFormData,
  ReviewStatus,
  ProductSummary,
} from './types';

interface ReviewFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (formData: ReviewFormData) => Promise<void>;
  reviewToEdit?: ReviewItem | null;
  catalogProducts: ProductSummary[];
  isSubmitting?: boolean;
}

export const ReviewFormModal: React.FC<ReviewFormModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  reviewToEdit,
  catalogProducts,
  isSubmitting = false,
}) => {
  // Direct state initialization based on reviewToEdit
  const [productId, setProductId] = useState<string>(
    reviewToEdit ? reviewToEdit.productId : catalogProducts[0]?.id || ''
  );
  const [reviewerName, setReviewerName] = useState<string>(
    reviewToEdit ? reviewToEdit.reviewerName : 'Admin'
  );
  const [rating, setRating] = useState<number>(
    reviewToEdit ? reviewToEdit.rating : 5
  );
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [comment, setComment] = useState<string>(
    reviewToEdit ? reviewToEdit.comment : ''
  );
  const [adminReply, setAdminReply] = useState<string>(
    reviewToEdit ? reviewToEdit.adminReply || '' : ''
  );
  const [status, setStatus] = useState<ReviewStatus>(
    reviewToEdit ? reviewToEdit.status : 'APPROVED'
  );
  const [productSearch, setProductSearch] = useState<string>('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  if (!isOpen) return null;

  const isEditMode = Boolean(reviewToEdit);

  const filteredProducts = catalogProducts.filter((p) => {
    if (!productSearch.trim()) return true;
    const q = productSearch.toLowerCase();
    return (
      p.name.toLowerCase().includes(q) ||
      p.sku.toLowerCase().includes(q) ||
      p.code.toLowerCase().includes(q)
    );
  });

  const selectedProduct = catalogProducts.find((p) => p.id === productId);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!productId) {
      newErrors.productId = 'Please select a product.';
    }
    if (!reviewerName.trim()) {
      newErrors.reviewerName = 'Reviewer name is required.';
    }
    if (!rating || rating < 1 || rating > 5) {
      newErrors.rating = 'Please choose a rating between 1 and 5 stars.';
    }
    if (!comment.trim()) {
      newErrors.comment = 'Review comment is required.';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    await onSubmit({
      productId,
      reviewerName: reviewerName.trim(),
      rating,
      comment: comment.trim(),
      adminReply: adminReply.trim() || undefined,
      status,
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
      <div className="w-full max-w-[700px] bg-white rounded-lg border border-slate-200 shadow-xl overflow-hidden my-8 animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="px-6 py-4 bg-[#F9FAFB] border-b border-gray-200 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-[#4D4D4D]">
              {isEditMode ? 'Edit Product Review' : 'Add New Product Review'}
            </h3>
            <p className="text-xs text-gray-500">
              {isEditMode
                ? 'Update rating, review text, status, or reply'
                : 'Create a verified review and associate with a product'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-full text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Product Selector */}
          <div>
            <label className="block text-xs font-semibold text-[#4D4D4D] mb-1.5">
              Select Product *
            </label>
            <div className="space-y-2">
              <div className="relative">
                <input
                  type="text"
                  value={productSearch}
                  onChange={(e) => setProductSearch(e.target.value)}
                  placeholder="Filter products by title, SKU, or code..."
                  className="w-full h-9 pl-8 pr-3 text-xs rounded-md border border-slate-200 bg-[#F9FAFB] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#1877F2]"
                />
                <Search className="w-4 h-4 text-gray-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>

              <select
                value={productId}
                onChange={(e) => setProductId(e.target.value)}
                className={`w-full h-10 px-3 text-xs rounded-md border bg-white focus:outline-none focus:ring-1 focus:ring-[#1877F2] ${
                  errors.productId ? 'border-red-500' : 'border-slate-200'
                }`}
              >
                <option value="">-- Choose a Product --</option>
                {filteredProducts.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} ({p.sku}) — {p.price} ৳
                  </option>
                ))}
              </select>
              {errors.productId && (
                <p className="text-[11px] text-red-500">{errors.productId}</p>
              )}

              {/* Selected Product Card Preview */}
              {selectedProduct && (
                <div className="flex items-center gap-3 p-2.5 rounded-md bg-[#F9FAFB] border border-gray-200">
                  <div className="w-12 h-12 rounded bg-gray-100 overflow-hidden relative shrink-0">
                    {selectedProduct.thumbnail ? (
                      <Image
                        src={selectedProduct.thumbnail}
                        alt={selectedProduct.name}
                        fill
                        sizes="48px"
                        className="object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-[10px] text-gray-400">
                        Img
                      </div>
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold text-[#4D4D4D] truncate">
                      {selectedProduct.name}
                    </p>
                    <p className="text-[11px] text-gray-500 font-mono">
                      {selectedProduct.sku} • Stock: {selectedProduct.stock}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-bold text-[#1877F2]">
                      {selectedProduct.price} ৳
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Reviewer Name and Status Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-[#4D4D4D] mb-1">
                Reviewer Name *
              </label>
              <input
                type="text"
                value={reviewerName}
                onChange={(e) => setReviewerName(e.target.value)}
                placeholder="e.g. Abdul Kuddus or Admin"
                className={`w-full h-10 px-3 text-xs rounded-md border focus:outline-none focus:ring-1 focus:ring-[#1877F2] ${
                  errors.reviewerName ? 'border-red-500' : 'border-slate-200'
                }`}
              />
              {errors.reviewerName && (
                <p className="text-[11px] text-red-500 mt-0.5">
                  {errors.reviewerName}
                </p>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#4D4D4D] mb-1">
                Status *
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as ReviewStatus)}
                className="w-full h-10 px-3 text-xs rounded-md border border-slate-200 bg-white focus:outline-none focus:ring-1 focus:ring-[#1877F2]"
              >
                <option value="APPROVED">Approved</option>
                <option value="PENDING">Pending</option>
                <option value="REJECTED">Rejected</option>
                <option value="ON_HOLD">On Hold</option>
                <option value="CANCELLED">Cancel</option>
              </select>
            </div>
          </div>

          {/* Star Rating Selector */}
          <div>
            <label className="block text-xs font-semibold text-[#4D4D4D] mb-1">
              Rating Score: {rating} / 5 Stars *
            </label>
            <div className="flex items-center gap-1.5 p-2 rounded-md bg-[#F9FAFB] border border-gray-200">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  onClick={() => setRating(star)}
                  className="p-1 rounded hover:scale-110 transition-transform"
                >
                  <Star
                    className={`w-6 h-6 cursor-pointer ${
                      (hoverRating || rating) >= star
                        ? 'fill-[#1877F2] text-[#1877F2]'
                        : 'text-gray-300'
                    }`}
                  />
                </button>
              ))}
              <span className="text-xs font-bold text-[#1877F2] ml-2">
                {rating === 5
                  ? 'Excellent (5★)'
                  : rating === 4
                  ? 'Very Good (4★)'
                  : rating === 3
                  ? 'Average (3★)'
                  : rating === 2
                  ? 'Poor (2★)'
                  : 'Terrible (1★)'}
              </span>
            </div>
            {errors.rating && (
              <p className="text-[11px] text-red-500 mt-0.5">{errors.rating}</p>
            )}
          </div>

          {/* Review Comment Textarea */}
          <div>
            <label className="block text-xs font-semibold text-[#4D4D4D] mb-1">
              Review Comment *
            </label>
            <textarea
              rows={3}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Write the customer or product review comment here..."
              className={`w-full p-3 text-xs rounded-md border focus:outline-none focus:ring-1 focus:ring-[#1877F2] ${
                errors.comment ? 'border-red-500' : 'border-slate-200'
              }`}
            />
            {errors.comment && (
              <p className="text-[11px] text-red-500 mt-0.5">{errors.comment}</p>
            )}
          </div>

          {/* Admin Reply (Optional) */}
          <div>
            <label className="block text-xs font-semibold text-[#4D4D4D] mb-1">
              Store / Admin Reply (Optional)
            </label>
            <textarea
              rows={2}
              value={adminReply}
              onChange={(e) => setAdminReply(e.target.value)}
              placeholder="Optional response from store admin..."
              className="w-full p-3 text-xs rounded-md border border-slate-200 focus:outline-none focus:ring-1 focus:ring-[#1877F2]"
            />
          </div>

          {/* Actions */}
          <div className="pt-3 border-t border-gray-200 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="px-5 py-2.5 rounded-full border border-slate-200 text-xs font-semibold text-[#4D4D4D] hover:bg-gray-100 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-2.5 rounded-full bg-[#1877F2] hover:bg-[#166fe5] text-white text-xs font-semibold shadow-sm flex items-center gap-2 transition-colors disabled:opacity-50"
            >
              {isSubmitting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
              <span>{isEditMode ? 'Update Review' : 'Create Review'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
