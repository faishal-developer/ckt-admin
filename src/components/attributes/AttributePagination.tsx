'use client';

import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface AttributePaginationProps {
  currentPage: number;
  totalPages: number;
  totalRecords: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
}

export const AttributePagination: React.FC<AttributePaginationProps> = ({
  currentPage,
  totalPages,
  totalRecords,
  pageSize,
  onPageChange,
  onPageSizeChange,
}) => {
  const startItem = totalRecords === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const endItem = Math.min(currentPage * pageSize, totalRecords);

  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      if (currentPage > 3) pages.push('...');
      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);
      for (let i = start; i <= end; i++) pages.push(i);
      if (currentPage < totalPages - 2) pages.push('...');
      pages.push(totalPages);
    }
    return pages;
  };

  return (
    <div className="w-full bg-white border border-[#E2E8F0] rounded-[5px] px-4 py-3 flex flex-wrap items-center justify-between gap-4 shadow-xs select-none">
      {/* Left: Range and Page Size */}
      <div className="flex items-center gap-3 text-xs text-[#4D4D4D]">
        <span>
          Showing <strong className="text-black">{startItem}</strong>–
          <strong className="text-black">{endItem}</strong> of{' '}
          <strong className="text-black">{totalRecords}</strong> attributes
        </span>

        <div className="flex items-center gap-1.5 ml-2">
          <span className="text-gray-400">Rows per page:</span>
          <select
            value={pageSize}
            onChange={(e) => onPageSizeChange(Number(e.target.value))}
            className="h-[30px] rounded-[4px] border border-slate-200 bg-[#F9FAFB] px-2 text-xs text-[#4D4D4D] focus:outline-none focus:border-[#1877F2] cursor-pointer"
          >
            <option value={10}>10</option>
            <option value={20}>20</option>
            <option value={50}>50</option>
          </select>
        </div>
      </div>

      {/* Right: Previous, numbered pills, Next */}
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage <= 1}
          className="h-[32px] px-2.5 rounded-[5px] border border-slate-200 text-xs font-semibold text-[#4D4D4D] hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1 transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
          <span>Prev</span>
        </button>

        {getPageNumbers().map((p, idx) => {
          if (p === '...') {
            return (
              <span key={`dots-${idx}`} className="px-1 text-xs text-gray-400">
                ...
              </span>
            );
          }
          const isCurrent = p === currentPage;
          return (
            <button
              key={`page-${p}`}
              type="button"
              onClick={() => onPageChange(Number(p))}
              className={`min-w-[32px] h-[32px] px-2 rounded-[5px] text-xs font-bold transition-colors cursor-pointer ${
                isCurrent
                  ? 'bg-[#1877F2] text-white shadow-xs'
                  : 'bg-white border border-slate-200 text-[#4D4D4D] hover:bg-slate-50'
              }`}
            >
              {p}
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage >= totalPages}
          className="h-[32px] px-2.5 rounded-[5px] border border-slate-200 text-xs font-semibold text-[#4D4D4D] hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed flex items-center gap-1 transition-colors cursor-pointer"
        >
          <span>Next</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
