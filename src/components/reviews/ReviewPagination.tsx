// admin/src/components/reviews/ReviewPagination.tsx
'use client';

import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ReviewPaginationMeta } from './types';

interface ReviewPaginationProps {
  meta: ReviewPaginationMeta;
  onPageChange: (page: number) => void;
  onLimitChange: (limit: number) => void;
}

export const ReviewPagination: React.FC<ReviewPaginationProps> = ({
  meta,
  onPageChange,
  onLimitChange,
}) => {
  const { page, limit, total, totalPages } = meta;

  if (total === 0) return null;

  const start = (page - 1) * limit + 1;
  const end = Math.min(page * limit, total);

  // Generate numbered pages
  const pageNumbers: number[] = [];
  const maxButtons = 5;
  let startPage = Math.max(1, page - Math.floor(maxButtons / 2));
  const endPage = Math.min(totalPages, startPage + maxButtons - 1);

  if (endPage - startPage + 1 < maxButtons) {
    startPage = Math.max(1, endPage - maxButtons + 1);
  }

  for (let i = startPage; i <= endPage; i++) {
    pageNumbers.push(i);
  }

  return (
    <div className="w-full bg-[#E2EDF4] rounded-md px-4 py-3 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#4D4D4D]">
      {/* Left: Summary and Page Size */}
      <div className="flex items-center gap-3">
        <span>
          Showing <span className="font-semibold text-gray-900">{start}</span>–
          <span className="font-semibold text-gray-900">{end}</span> of{' '}
          <span className="font-semibold text-gray-900">{total}</span> reviews
        </span>

        <div className="flex items-center gap-1.5 pl-3 border-l border-slate-200">
          <span className="text-gray-500">Rows:</span>
          <select
            value={limit}
            onChange={(e) => onLimitChange(Number(e.target.value))}
            className="h-7 px-2 bg-white border border-slate-200 rounded text-xs text-[#4D4D4D] focus:outline-none cursor-pointer"
          >
            <option value={10}>10</option>
            <option value={20}>20</option>
            <option value={50}>50</option>
          </select>
        </div>
      </div>

      {/* Right: Numbered Buttons & Arrows */}
      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={() => onPageChange(page - 1)}
          disabled={page <= 1}
          className="h-8 px-2.5 rounded-full border border-slate-200 bg-white hover:bg-gray-100 disabled:opacity-40 disabled:hover:bg-white flex items-center justify-center transition-colors"
          title="Previous Page"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        {startPage > 1 && (
          <>
            <button
              type="button"
              onClick={() => onPageChange(1)}
              className="w-8 h-8 rounded-full border border-slate-200 bg-white hover:bg-gray-100 flex items-center justify-center font-medium"
            >
              1
            </button>
            {startPage > 2 && <span className="px-1 text-gray-400">...</span>}
          </>
        )}

        {pageNumbers.map((num) => {
          const isCurrent = num === page;
          return (
            <button
              key={num}
              type="button"
              onClick={() => onPageChange(num)}
              className={`w-8 h-8 rounded-full font-medium transition-colors flex items-center justify-center ${
                isCurrent
                  ? 'bg-[#1877F2] text-white shadow-sm'
                  : 'bg-white border border-slate-200 hover:bg-gray-100 text-[#4D4D4D]'
              }`}
            >
              {num}
            </button>
          );
        })}

        {endPage < totalPages && (
          <>
            {endPage < totalPages - 1 && (
              <span className="px-1 text-gray-400">...</span>
            )}
            <button
              type="button"
              onClick={() => onPageChange(totalPages)}
              className="w-8 h-8 rounded-full border border-slate-200 bg-white hover:bg-gray-100 flex items-center justify-center font-medium"
            >
              {totalPages}
            </button>
          </>
        )}

        <button
          type="button"
          onClick={() => onPageChange(page + 1)}
          disabled={page >= totalPages}
          className="h-8 px-2.5 rounded-full border border-slate-200 bg-white hover:bg-gray-100 disabled:opacity-40 disabled:hover:bg-white flex items-center justify-center transition-colors"
          title="Next Page"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
