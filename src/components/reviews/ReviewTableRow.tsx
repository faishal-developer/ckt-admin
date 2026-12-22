// admin/src/components/reviews/ReviewTableRow.tsx
'use client';

import React from 'react';
import Image from 'next/image';
import { Star, Pencil, Trash2, User, CornerDownRight } from 'lucide-react';
import { ReviewItem, ReviewStatus } from './types';
import { ReviewStatusDropdown } from './ReviewStatusDropdown';

interface ReviewTableRowProps {
  review: ReviewItem;
  serialNumber: number;
  isSelected?: boolean;
  onToggleSelect?: () => void;
  onEdit: (review: ReviewItem) => void;
  onDelete: (review: ReviewItem) => void;
  onStatusChange: (id: string, status: ReviewStatus) => void;
}

export const ReviewTableRow: React.FC<ReviewTableRowProps> = ({
  review,
  serialNumber,
  isSelected = false,
  onToggleSelect,
  onEdit,
  onDelete,
  onStatusChange,
}) => {
  const { product } = review;
  const [thumbError, setThumbError] = React.useState(false);
  const [avatarError, setAvatarError] = React.useState(false);

  const formattedDate = React.useMemo(() => {
    try {
      const date = new Date(review.createdAt);
      const day = String(date.getDate()).padStart(2, '0');
      const month = String(date.getMonth() + 1).padStart(2, '0');
      const year = date.getFullYear();

      let hours = date.getHours();
      const minutes = String(date.getMinutes()).padStart(2, '0');
      const ampm = hours >= 12 ? 'PM' : 'AM';
      hours = hours % 12;
      hours = hours ? hours : 12;

      return `${day}/${month}/${year}, ${hours}:${minutes} ${ampm}`;
    } catch {
      return review.createdAt;
    }
  }, [review.createdAt]);

  return (
    <div
      className={`w-full min-w-[1080px] bg-white border border-[#E2E8F0] rounded-md p-3.5 flex items-center transition-all hover:border-[#1877F2]/40 hover:shadow-sm ${
        isSelected ? 'bg-blue-50/20 border-[#1877F2]/60' : ''
      }`}
    >
      {/* Column 1: SN & Product Thumbnail (~190px) */}
      <div className="w-[190px] shrink-0 flex items-center gap-3">
        {onToggleSelect && (
          <input
            type="checkbox"
            checked={isSelected}
            onChange={onToggleSelect}
            className="w-4 h-4 rounded border-slate-200 text-[#1877F2] focus:ring-[#1877F2] cursor-pointer shrink-0"
          />
        )}

        <span className="text-xs font-semibold text-[#4D4D4D] w-5 shrink-0">
          {serialNumber}
        </span>

        <div className="flex flex-col items-center">
          <div className="w-[69px] h-[69px] rounded-md bg-[#F1F4F7] border border-slate-300 overflow-hidden relative shrink-0">
            {product.thumbnail && !thumbError ? (
              <Image
                src={product.thumbnail}
                alt={product.name}
                fill
                sizes="69px"
                className="object-cover"
                onError={() => setThumbError(true)}
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs">
                No Img
              </div>
            )}
          </div>
          <span className="text-[11px] font-bold text-[#4D4D4D] mt-1 tracking-tight">
            {product.code || '#P2026'}
          </span>
        </div>
      </div>

      {/* Column 2: Product Details (~490px) */}
      <div className="w-[490px] shrink-0 px-2 space-y-1">
        <h4 className="text-sm font-bold text-[#4D4D4D] leading-snug line-clamp-2">
          {product.name}
        </h4>

        <p className="text-xs text-[#8c8c8c] flex items-center gap-1.5 flex-wrap">
          <span>{product.categoryPath}</span>
          <span className="text-gray-300">•</span>
          <span className="font-mono text-[#666666]">{product.sku}</span>
        </p>

        {/* Bottom Pill: Price, Strikethrough, Stock, Inline Edit Pencil */}
        <div className="inline-flex items-center gap-2.5 bg-[#F1F4F7] rounded-full px-3 py-1 border border-gray-200">
          <span className="text-xs font-bold text-[#1877F2]">
            {product.price} ৳
          </span>
          {product.originalPrice > product.price && (
            <span className="text-[11px] text-[#9CA3AF] line-through">
              {product.originalPrice} ৳
            </span>
          )}
          <span className="text-[11px] px-2 py-0.5 rounded-full bg-white border border-gray-200 text-[#25D366] font-semibold">
            Stock: {product.stock}
          </span>
          <button
            type="button"
            onClick={() => onEdit(review)}
            title="Edit this review"
            className="p-1 rounded-full text-[#4D4D4D] hover:text-[#1877F2] hover:bg-white transition-colors"
          >
            <Pencil className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Column 3: Reviewer & Rating Column (~400px) */}
      <div className="w-[400px] shrink-0 px-2 space-y-1.5">
        {/* Reviewer Header: Avatar + Name + Timestamp */}
        <div className="flex items-center gap-2.5">
          <div className="w-[49px] h-[49px] rounded-full border-2 border-[#1877F2] overflow-hidden relative shrink-0 bg-gray-100 flex items-center justify-center">
            {review.reviewerAvatar && !avatarError ? (
              <Image
                src={review.reviewerAvatar}
                alt={review.reviewerName}
                fill
                sizes="49px"
                className="object-cover"
                onError={() => setAvatarError(true)}
              />
            ) : (
              <User className="w-6 h-6 text-[#1877F2]" />
            )}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="text-sm font-bold text-[#4D4D4D] truncate">
                {review.reviewerName}
              </span>
              {review.isAdminCreated && (
                <span className="text-[10px] px-1.5 py-0.2 rounded bg-blue-100 text-[#1877F2] font-semibold">
                  Admin
                </span>
              )}
            </div>
            <span className="text-[11px] text-gray-500 block">
              | {formattedDate}
            </span>
          </div>
        </div>

        {/* 5-Star Rating Display */}
        <div className="flex items-center gap-0.5 text-[#1877F2]">
          {[1, 2, 3, 4, 5].map((starIdx) => (
            <Star
              key={starIdx}
              className={`w-4 h-4 ${
                starIdx <= review.rating
                  ? 'fill-[#1877F2] text-[#1877F2]'
                  : 'text-gray-300 stroke-[1.5]'
              }`}
            />
          ))}
          <span className="text-xs font-semibold text-[#4D4D4D] ml-1">
            ({review.rating}/5)
          </span>
        </div>

        {/* Review Comment */}
        <p className="text-xs text-[#4D4D4D] leading-relaxed line-clamp-3">
          &ldquo;{review.comment}&rdquo;
        </p>

        {/* Admin Reply (if exists) */}
        {review.adminReply && (
          <div className="mt-1 p-2 rounded bg-[#F1F4F7] border-l-2 border-[#1877F2] text-[11px] text-[#4D4D4D] flex items-start gap-1.5">
            <CornerDownRight className="w-3.5 h-3.5 text-[#1877F2] shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-[#1877F2]">Store Reply: </span>
              <span>{review.adminReply}</span>
            </div>
          </div>
        )}
      </div>

      {/* Column 4: Status & Actions Column (~260px) */}
      <div className="w-[260px] shrink-0 px-2 flex items-center justify-end sm:justify-between gap-3">
        {/* Interactive Status Pill Dropdown */}
        <ReviewStatusDropdown
          status={review.status}
          onChange={(newStatus) => onStatusChange(review.id, newStatus)}
        />

        {/* Action Buttons: Edit and Delete */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onEdit(review)}
            className="p-1.5 rounded text-[#4D4D4D] hover:bg-gray-100 transition-colors"
            title="Edit review"
          >
            <Pencil className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => onDelete(review)}
            className="w-[30px] h-[30px] bg-[#F1F4F7] rounded flex items-center justify-center text-[#4D4D4D] hover:bg-red-50 hover:text-red-600 transition-colors"
            title="Delete review"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
