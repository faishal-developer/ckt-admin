"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface ComboPaginationProps {
  currentPage: number;
  totalPages: number;
  pageSize: number;
  totalRecords: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
}

export const ComboPagination: React.FC<ComboPaginationProps> = ({
  currentPage,
  totalPages,
  pageSize,
  totalRecords,
  onPageChange,
  onPageSizeChange,
}) => {
  const [goToPageInput, setGoToPageInput] = useState("");

  const handleGoTo = (e: React.FormEvent) => {
    e.preventDefault();
    const target = parseInt(goToPageInput, 10);
    if (!isNaN(target) && target >= 1 && target <= totalPages) {
      onPageChange(target);
      setGoToPageInput("");
    }
  };

  return (
    <div className="w-full min-h-[60px] bg-[#E2EDF4] border border-[#AFD8F0] rounded-[6px] px-4 py-3 flex flex-wrap items-center justify-between gap-4 text-xs text-[#4D4D4D] shadow-2xs">
      {/* Left: Per-page dropdown + Total count */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1.5">
          <span className="font-medium text-[#64748B]">Per page:</span>
          <select
            value={pageSize}
            onChange={(e) => onPageSizeChange(Number(e.target.value))}
            className="h-8 px-2.5 rounded-[4px] border border-[#9CA3AF] bg-white text-xs font-semibold text-[#1E293B] cursor-pointer focus:outline-none focus:border-[#1877F2]"
          >
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={20}>20</option>
            <option value={50}>50</option>
          </select>
        </div>

        <span className="text-[#64748B] font-medium border-l border-[#AFD8F0] pl-3">
          Total : <strong className="text-[#1E293B] font-bold">{totalRecords}</strong>
        </span>
      </div>

      {/* Center: Circular navigation + Ratio pill */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          disabled={currentPage <= 1}
          onClick={() => onPageChange(currentPage - 1)}
          className="w-8 h-8 rounded-full bg-white border border-[#9CA3AF] flex items-center justify-center text-[#4D4D4D] hover:bg-gray-50 hover:text-[#1877F2] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer shadow-2xs"
          title="Previous Page"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        {/* Ratio pill: e.g. "3 / 25" */}
        <div className="h-8 px-3 rounded-full bg-white border border-[#9CA3AF] flex items-center justify-center font-bold text-xs text-[#1E293B] shadow-2xs">
          <span>{currentPage}</span>
          <span className="mx-1 text-[#9CA3AF]">/</span>
          <span>{totalPages || 1}</span>
        </div>

        <button
          type="button"
          disabled={currentPage >= totalPages}
          onClick={() => onPageChange(currentPage + 1)}
          className="w-8 h-8 rounded-full bg-white border border-[#9CA3AF] flex items-center justify-center text-[#4D4D4D] hover:bg-gray-50 hover:text-[#1877F2] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer shadow-2xs"
          title="Next Page"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Right: Go To page input */}
      <form onSubmit={handleGoTo} className="flex items-center gap-2">
        <span className="text-[#64748B] font-medium">Go To:</span>
        <input
          type="number"
          min={1}
          max={totalPages}
          value={goToPageInput}
          onChange={(e) => setGoToPageInput(e.target.value)}
          placeholder="Page"
          className="w-16 h-8 px-2 rounded-[4px] border border-[#9CA3AF] bg-white text-xs text-center font-semibold text-[#1E293B] focus:outline-none focus:border-[#1877F2]"
        />
        <button
          type="submit"
          className="h-8 px-3 rounded-[4px] bg-[#1877F2] hover:bg-[#1664d9] text-white text-xs font-semibold cursor-pointer transition-colors shadow-2xs"
        >
          Go
        </button>
      </form>
    </div>
  );
};
