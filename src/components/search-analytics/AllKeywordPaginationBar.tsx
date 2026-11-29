"use client";

import React, { useState } from "react";
import {
  ChevronsLeft,
  ChevronLeft,
  ChevronRight,
  ChevronsRight,
  FileSpreadsheet,
} from "lucide-react";

interface AllKeywordPaginationBarProps {
  currentPage: number;
  totalPages: number;
  pageSize: number;
  totalRecords: number;
  selectedCount: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
  onExportCsv: () => void;
}

export const AllKeywordPaginationBar: React.FC<AllKeywordPaginationBarProps> = ({
  currentPage,
  totalPages,
  pageSize,
  totalRecords,
  selectedCount,
  onPageChange,
  onPageSizeChange,
  onExportCsv,
}) => {
  const [goToInput, setGoToInput] = useState("");

  const handleGoToSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const pageNum = parseInt(goToInput, 10);
    if (!isNaN(pageNum) && pageNum >= 1 && pageNum <= totalPages) {
      onPageChange(pageNum);
      setGoToInput("");
    }
  };

  // Helper to construct pagination sequence matching Figma: 1, 2, 3, '...', 25
  const getPageNumbers = () => {
    const pages: (number | "...")[] = [];
    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      if (currentPage <= 3) {
        pages.push(1, 2, 3, "...", totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1, "...", totalPages - 2, totalPages - 1, totalPages);
      } else {
        pages.push(1, "...", currentPage, "...", totalPages);
      }
    }
    return pages;
  };

  return (
    <div className="w-full min-h-[60px] rounded-[5px] bg-[#E2EDF4] px-3 sm:px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs text-[#4D4D4D] shadow-2xs select-none">
      {/* 1. Left Group: Selection Count & Page Size Dropdown */}
      <div className="flex items-center gap-3">
        {/* Selected Counter Pill */}
        <div className="h-[30px] px-3 rounded-[4px] bg-white border border-[#9CA3AF]/40 flex items-center font-semibold text-[#0C3B79] shadow-2xs">
          {selectedCount} Select
        </div>

        {/* Page Size Selector */}
        <div className="flex items-center gap-1.5">
          <span className="text-[#666666] font-medium hidden sm:inline">Rows:</span>
          <select
            value={pageSize}
            onChange={(e) => onPageSizeChange(Number(e.target.value))}
            className="h-[30px] px-2 rounded-[4px] bg-white border border-[#9CA3AF]/40 text-[#4D4D4D] font-medium text-xs outline-none cursor-pointer shadow-2xs focus:border-[#1877F2]"
            aria-label="Select rows per page"
          >
            <option value={6}>6</option>
            <option value={10}>10</option>
            <option value={20}>20</option>
            <option value={50}>50</option>
          </select>
        </div>
      </div>

      {/* 2. Middle Group: Circular Page Navigation */}
      <div className="flex items-center gap-1 sm:gap-1.5">
        {/* First Page */}
        <button
          type="button"
          onClick={() => onPageChange(1)}
          disabled={currentPage === 1}
          className="size-7 rounded-full bg-white border border-[#9CA3AF]/40 flex items-center justify-center text-[#4D4D4D] disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-100 transition-colors shadow-2xs"
          title="First Page"
          aria-label="First Page"
        >
          <ChevronsLeft className="size-3.5" />
        </button>

        {/* Previous Page */}
        <button
          type="button"
          onClick={() => onPageChange(Math.max(1, currentPage - 1))}
          disabled={currentPage === 1}
          className="size-7 rounded-full bg-white border border-[#9CA3AF]/40 flex items-center justify-center text-[#4D4D4D] disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-100 transition-colors shadow-2xs"
          title="Previous Page"
          aria-label="Previous Page"
        >
          <ChevronLeft className="size-3.5" />
        </button>

        {/* Numbered Page Circles */}
        {getPageNumbers().map((p, idx) => {
          if (p === "...") {
            return (
              <span
                key={`ellipsis-${idx}`}
                className="px-1 text-[#808080] font-medium text-xs tracking-widest"
              >
                ......
              </span>
            );
          }

          const isActive = p === currentPage;
          return (
            <button
              key={`page-${p}`}
              type="button"
              onClick={() => onPageChange(p)}
              className={`size-7 rounded-full text-xs font-semibold flex items-center justify-center transition-colors shadow-2xs ${
                isActive
                  ? "bg-[#1877F2] text-white shadow-sm"
                  : "bg-white text-[#4D4D4D] border border-[#9CA3AF]/40 hover:bg-gray-100"
              }`}
              aria-current={isActive ? "page" : undefined}
            >
              {p}
            </button>
          );
        })}

        {/* Next Page */}
        <button
          type="button"
          onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
          disabled={currentPage === totalPages}
          className="size-7 rounded-full bg-white border border-[#9CA3AF]/40 flex items-center justify-center text-[#4D4D4D] disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-100 transition-colors shadow-2xs"
          title="Next Page"
          aria-label="Next Page"
        >
          <ChevronRight className="size-3.5" />
        </button>

        {/* Last Page */}
        <button
          type="button"
          onClick={() => onPageChange(totalPages)}
          disabled={currentPage === totalPages}
          className="size-7 rounded-full bg-white border border-[#9CA3AF]/40 flex items-center justify-center text-[#4D4D4D] disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-100 transition-colors shadow-2xs"
          title="Last Page"
          aria-label="Last Page"
        >
          <ChevronsRight className="size-3.5" />
        </button>
      </div>

      {/* 3. Right Group: Fraction, Total, Go To, & CSV Export */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Fraction Badge */}
        <div className="h-[30px] px-2.5 rounded-[4px] bg-white border border-[#9CA3AF]/40 flex items-center justify-center font-bold text-[#0C3B79] shadow-2xs">
          {currentPage}/{totalPages}
        </div>

        {/* Total Records Badge */}
        <div className="h-[30px] px-2.5 rounded-[4px] bg-white border border-[#9CA3AF]/40 flex items-center justify-center font-semibold text-[#4D4D4D] shadow-2xs">
          Total : {totalRecords}
        </div>

        {/* Go To Page Input Form */}
        <form onSubmit={handleGoToSubmit} className="flex items-center gap-1">
          <span className="text-[#666666] font-medium hidden md:inline">Go To</span>
          <input
            type="number"
            min={1}
            max={totalPages}
            value={goToInput}
            onChange={(e) => setGoToInput(e.target.value)}
            placeholder={String(currentPage)}
            className="w-10 h-[30px] rounded-[4px] bg-white border border-[#9CA3AF]/40 text-center text-xs font-semibold text-[#4D4D4D] outline-none shadow-2xs focus:border-[#1877F2]"
            aria-label="Jump to page"
          />
        </form>

        {/* CSV Export Button */}
        <button
          type="button"
          onClick={onExportCsv}
          className="h-[30px] px-2.5 rounded-[4px] bg-white border border-[#9CA3AF]/40 text-[#4D4D4D] hover:text-[#1877F2] hover:bg-gray-50 flex items-center gap-1.5 font-medium transition-colors shadow-2xs cursor-pointer"
          title="Export CSV"
          aria-label="Export CSV"
        >
          <FileSpreadsheet className="size-3.5 text-[#1877F2]" />
          <span className="hidden xl:inline">Export</span>
        </button>
      </div>
    </div>
  );
};
