"use client";

import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface ProductPaginationProps {
  currentPage: number;
  totalPages: number;
  pageSize: number;
  totalRecords: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
}

export const ProductPagination: React.FC<ProductPaginationProps> = ({
  currentPage,
  totalPages,
  pageSize,
  totalRecords,
  onPageChange,
  onPageSizeChange,
}) => {
  const startItem = totalRecords === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const endItem = Math.min(currentPage * pageSize, totalRecords);

  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      if (currentPage > 3) pages.push("...");
      const start = Math.max(2, currentPage - 1);
      const end = Math.min(totalPages - 1, currentPage + 1);
      for (let i = start; i <= end; i++) pages.push(i);
      if (currentPage < totalPages - 2) pages.push("...");
      pages.push(totalPages);
    }
    return pages;
  };

  return (
    <div className="w-full bg-white border border-slate-200 rounded-[4px] p-3 shadow-xs flex flex-wrap items-center justify-between gap-4 text-xs text-[#4D4D4D]">
      {/* 1. Item Range & Page Size */}
      <div className="flex items-center gap-4">
        <span>
          Showing <strong className="text-[#1E293B]">{startItem}–{endItem}</strong> of{" "}
          <strong className="text-[#1E293B]">{totalRecords}</strong> products
        </span>

        <div className="flex items-center gap-1.5">
          <span className="text-gray-500">Rows per page:</span>
          <select
            value={pageSize}
            onChange={(e) => onPageSizeChange(Number(e.target.value))}
            className="h-8 px-2.5 rounded border border-slate-200 text-xs font-semibold bg-[#F9FAFB] cursor-pointer focus:outline-none focus:border-[#1877F2]"
          >
            <option value={10}>10</option>
            <option value={20}>20</option>
            <option value={50}>50</option>
          </select>
        </div>
      </div>

      {/* 2. Pagination Buttons */}
      <div className="flex items-center flex-wrap gap-1.5 w-full sm:w-auto justify-between sm:justify-end">
        <button
          type="button"
          disabled={currentPage === 1}
          onClick={() => onPageChange(currentPage - 1)}
          className="h-8 px-3 rounded border border-slate-200 flex items-center gap-1 font-medium hover:bg-gray-100 disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
          <span>Previous</span>
        </button>

        {getPageNumbers().map((p, idx) =>
          typeof p === "number" ? (
            <button
              key={idx}
              type="button"
              onClick={() => onPageChange(p)}
              className={`w-8 h-8 rounded font-bold transition-colors cursor-pointer ${
                currentPage === p
                  ? "bg-[#1877F2] text-white shadow-xs"
                  : "border border-slate-200 hover:bg-gray-100 text-[#4D4D4D]"
              }`}
            >
              {p}
            </button>
          ) : (
            <span key={idx} className="w-8 h-8 flex items-center justify-center text-gray-400">
              {p}
            </span>
          )
        )}

        <button
          type="button"
          disabled={currentPage === totalPages || totalPages === 0}
          onClick={() => onPageChange(currentPage + 1)}
          className="h-8 px-3 rounded border border-slate-200 flex items-center gap-1 font-medium hover:bg-gray-100 disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
        >
          <span>Next</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
