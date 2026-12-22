// admin/src/components/faqs/FaqPagination.tsx
'use client';

import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { FaqPaginationMeta } from './types';

interface FaqPaginationProps {
  meta: FaqPaginationMeta;
  onPageChange: (newPage: number) => void;
  onLimitChange: (newLimit: number) => void;
}

export const FaqPagination: React.FC<FaqPaginationProps> = ({
  meta,
  onPageChange,
  onLimitChange,
}) => {
  const { total, page, limit, totalPages } = meta;

  const start = total === 0 ? 0 : (page - 1) * limit + 1;
  const end = Math.min(page * limit, total);

  // Generate page numbers to display
  const pageNumbers = React.useMemo(() => {
    const pages: (number | string)[] = [];
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      if (page > 3) pages.push('...');
      const startRange = Math.max(2, page - 1);
      const endRange = Math.min(totalPages - 1, page + 1);
      for (let i = startRange; i <= endRange; i++) pages.push(i);
      if (page < totalPages - 2) pages.push('...');
      pages.push(totalPages);
    }
    return pages;
  }, [page, totalPages]);

  return (
    <div className="w-full max-w-[1340px] mx-auto mt-4 flex flex-wrap items-center justify-between gap-3 bg-white border border-[#E2E8F0] rounded-[5px] px-4 py-3 text-xs text-[#4D4D4D]">
      {/* Left: Range and Rows per Page */}
      <div className="flex items-center gap-4 flex-wrap">
        <span>
          Showing <strong className="font-bold">{start}</strong>–
          <strong className="font-bold">{end}</strong> of{' '}
          <strong className="font-bold">{total}</strong> questions
        </span>

        <div className="flex items-center gap-2">
          <span>Rows per page:</span>
          <select
            value={limit}
            onChange={(e) => {
              onLimitChange(Number(e.target.value));
              onPageChange(1);
            }}
            className="h-8 px-2 rounded border border-slate-200 bg-white text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-[#1877F2] cursor-pointer"
          >
            <option value={10}>10</option>
            <option value={20}>20</option>
            <option value={50}>50</option>
          </select>
        </div>
      </div>

      {/* Right: Pagination Controls */}
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => onPageChange(page - 1)}
          disabled={page <= 1}
          className="h-8 px-2.5 rounded border border-gray-200 bg-white text-xs font-medium hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1 cursor-pointer"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
          <span>Previous</span>
        </button>

        {pageNumbers.map((p, index) => {
          if (p === '...') {
            return (
              <span key={`dots-${index}`} className="px-2 text-gray-400">
                ...
              </span>
            );
          }

          const pageNum = p as number;
          const isActive = pageNum === page;

          return (
            <button
              key={pageNum}
              type="button"
              onClick={() => onPageChange(pageNum)}
              className={`w-8 h-8 rounded text-xs font-bold transition-colors cursor-pointer ${
                isActive
                  ? 'bg-[#1877F2] text-white shadow-xs'
                  : 'bg-white border border-gray-200 text-[#4D4D4D] hover:bg-gray-50'
              }`}
            >
              {pageNum}
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => onPageChange(page + 1)}
          disabled={page >= totalPages}
          className="h-8 px-2.5 rounded border border-gray-200 bg-white text-xs font-medium hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1 cursor-pointer"
        >
          <span>Next</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
