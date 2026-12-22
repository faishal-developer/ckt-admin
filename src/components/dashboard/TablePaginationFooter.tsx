"use client";

import React, { useState } from "react";
import {
  ChevronsLeft,
  ChevronsRight,
  ChevronDown,
  FileSearch,
} from "lucide-react";

interface TablePaginationFooterProps {
  selectedCount: number;
  currentPage: number;
  totalPages: number;
  pageSize: number;
  totalRecords: number;
  onPageChange: (page: number) => void;
  onPageSizeChange?: (size: number) => void;
  onExportClick?: () => void;
}

export const TablePaginationFooter: React.FC<TablePaginationFooterProps> = ({
  selectedCount,
  currentPage,
  totalPages,
  pageSize,
  totalRecords,
  onPageChange,
  onPageSizeChange,
  onExportClick,
}) => {
  const [isSizeDropdownOpen, setIsSizeDropdownOpen] = useState(false);

  const handleSizeSelect = (size: number) => {
    if (onPageSizeChange) {
      onPageSizeChange(size);
    }
    setIsSizeDropdownOpen(false);
  };

  return (
    <div className="w-full min-h-[44px] bg-[#EBF2F7] border border-[#D4E1EB] px-3 py-1.5 flex flex-wrap items-center justify-between gap-2 rounded-[6px] select-none">
      {/* Left Group: Selected Pill + Page Size */}
      <div className="flex items-center gap-2">
        <div className="min-w-[100px] sm:min-w-[112px] h-[30px] px-3 rounded-[5px] bg-white border border-[#CBD5E1] text-[#475569] font-medium flex items-center justify-center text-[11px] shadow-2xs">
          {selectedCount} Selected
        </div>

        {/* Page Size Dropdown */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setIsSizeDropdownOpen(!isSizeDropdownOpen)}
            className="w-[68px] sm:w-[74px] h-[30px] rounded-[5px] bg-white border border-[#CBD5E1] text-[#475569] flex items-center justify-center gap-1 text-[11px] font-medium shadow-2xs cursor-pointer hover:bg-[#F8FAFC] hover:border-[#94A3B8] transition-colors"
          >
            <span>{pageSize}</span>
            <ChevronDown className="size-3 text-[#64748B]" />
          </button>

          {isSizeDropdownOpen && (
            <div className="absolute bottom-full left-0 mb-1 w-[104px] bg-white rounded-[6px] border border-[#CBD5E1] shadow-md z-30 py-1">
              {[5, 10, 20, 50].map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => handleSizeSelect(size)}
                  className={`w-full text-left px-3 py-1.5 text-[11px] transition-colors ${
                    size === pageSize
                      ? "bg-[#1877F2] text-white font-semibold"
                      : "text-[#475569] hover:bg-[#F1F5F9]"
                  }`}
                >
                  {size} per page
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Center Group: Circular Pagination Controls */}
      <div className="flex items-center gap-1">
        {/* First Page */}
        <button
          type="button"
          onClick={() => onPageChange(1)}
          disabled={currentPage === 1}
          className="w-[28px] h-[28px] rounded-full bg-white border border-[#CBD5E1] text-[#64748B] flex items-center justify-center text-[11px] hover:bg-[#F8FAFC] hover:border-[#94A3B8] hover:text-[#1E293B] disabled:opacity-40 cursor-pointer shadow-2xs transition-colors"
          title="First Page"
        >
          <ChevronsLeft className="size-3.5" />
        </button>

        {/* Page 1 */}
        <button
          type="button"
          onClick={() => onPageChange(1)}
          className={`w-[28px] h-[28px] rounded-full flex items-center justify-center text-[11px] font-semibold shadow-2xs cursor-pointer transition-colors ${
            currentPage === 1
              ? "bg-[#1877F2] text-white border-0"
              : "bg-white border border-[#CBD5E1] text-[#475569] hover:bg-[#F8FAFC] hover:border-[#94A3B8] hover:text-[#1E293B]"
          }`}
        >
          1
        </button>

        {/* Page 2 */}
        <button
          type="button"
          onClick={() => onPageChange(2)}
          className={`w-[28px] h-[28px] rounded-full flex items-center justify-center text-[11px] font-semibold shadow-2xs cursor-pointer transition-colors ${
            currentPage === 2
              ? "bg-[#1877F2] text-white border-0"
              : "bg-white border border-[#CBD5E1] text-[#475569] hover:bg-[#F8FAFC] hover:border-[#94A3B8] hover:text-[#1E293B]"
          }`}
        >
          2
        </button>

        {/* Page 3 */}
        <button
          type="button"
          onClick={() => onPageChange(3)}
          className={`w-[28px] h-[28px] rounded-full flex items-center justify-center text-[11px] font-semibold shadow-2xs cursor-pointer transition-colors ${
            currentPage === 3
              ? "bg-[#1877F2] text-white border-0"
              : "bg-white border border-[#CBD5E1] text-[#475569] hover:bg-[#F8FAFC] hover:border-[#94A3B8] hover:text-[#1E293B]"
          }`}
        >
          3
        </button>

        {/* Ellipsis */}
        <span className="text-[11px] font-medium text-[#94A3B8] px-1">•••</span>

        {/* Last Page (e.g. 25) */}
        <button
          type="button"
          onClick={() => onPageChange(totalPages)}
          className={`w-[28px] h-[28px] rounded-full flex items-center justify-center text-[11px] font-semibold shadow-2xs cursor-pointer transition-colors ${
            currentPage === totalPages
              ? "bg-[#1877F2] text-white border-0"
              : "bg-white border border-[#CBD5E1] text-[#475569] hover:bg-[#F8FAFC] hover:border-[#94A3B8] hover:text-[#1E293B]"
          }`}
        >
          {totalPages}
        </button>

        {/* Last Page Chevrons */}
        <button
          type="button"
          onClick={() => onPageChange(totalPages)}
          disabled={currentPage === totalPages}
          className="w-[28px] h-[28px] rounded-full bg-white border border-[#CBD5E1] text-[#64748B] flex items-center justify-center text-[11px] hover:bg-[#F8FAFC] hover:border-[#94A3B8] hover:text-[#1E293B] disabled:opacity-40 cursor-pointer shadow-2xs transition-colors"
          title="Last Page"
        >
          <ChevronsRight className="size-3.5" />
        </button>
      </div>

      {/* Right Group: Fraction, Total, Go To, Export */}
      <div className="flex items-center gap-2">
        <div className="min-w-[58px] h-[30px] px-2.5 rounded-[5px] bg-white border border-[#CBD5E1] flex items-center justify-center text-[11px] font-medium text-[#475569] shadow-2xs">
          {currentPage}/{totalPages}
        </div>

        <span className="text-[11px] font-medium text-[#64748B] hidden sm:inline">
          Total: {totalRecords}
        </span>

        <button
          type="button"
          onClick={() => onPageChange(Math.min(currentPage + 1, totalPages))}
          className="h-[30px] px-3 rounded-full bg-white border border-[#CBD5E1] text-[#475569] text-[11px] font-medium hover:bg-[#F8FAFC] hover:border-[#94A3B8] hover:text-[#1E293B] flex items-center justify-center cursor-pointer shadow-2xs transition-colors"
        >
          Go To
        </button>

        <button
          type="button"
          onClick={onExportClick}
          className="w-[30px] h-[30px] rounded-full bg-white border border-[#CBD5E1] text-[#64748B] flex items-center justify-center hover:bg-[#F8FAFC] hover:border-[#94A3B8] hover:text-[#1E293B] cursor-pointer shadow-2xs transition-colors"
          title="Export / Inspect Details"
        >
          <FileSearch className="size-3.5" />
        </button>
      </div>
    </div>
  );
};
