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
    <div className="w-full min-h-[60px] bg-[#E2EDF4] px-4 py-2 flex flex-wrap items-center justify-between gap-3 rounded-[3px] select-none">
      {/* Left Group: Selected Pill + Page Size */}
      <div className="flex items-center gap-3">
        <div className="w-[140px] sm:w-[150px] h-[42px] rounded-[5px] bg-white border border-[#808080] text-[#808080] font-semibold flex items-center justify-center text-xs shadow-2xs">
          {selectedCount} Selected
        </div>

        {/* Page Size Dropdown */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setIsSizeDropdownOpen(!isSizeDropdownOpen)}
            className="w-[90px] sm:w-[100px] h-[42px] rounded-[5px] bg-white border border-[#808080] text-[#808080] flex items-center justify-center gap-1.5 text-xs font-medium shadow-2xs cursor-pointer hover:bg-gray-50"
          >
            <span>{pageSize}</span>
            <ChevronDown className="size-3.5 text-[#808080]" />
          </button>

          {isSizeDropdownOpen && (
            <div className="absolute bottom-full left-0 mb-1 w-[100px] bg-white rounded-[5px] border border-[#808080] shadow-md z-30 py-1">
              {[5, 10, 20, 50].map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => handleSizeSelect(size)}
                  className={`w-full text-left px-3 py-1.5 text-xs ${
                    size === pageSize
                      ? "bg-[#1877F2] text-white font-semibold"
                      : "text-[#4D4D4D] hover:bg-gray-100"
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
      <div className="flex items-center gap-1.5">
        {/* First Page */}
        <button
          type="button"
          onClick={() => onPageChange(1)}
          disabled={currentPage === 1}
          className="w-[36px] sm:w-[40px] h-[36px] sm:h-[40px] rounded-full bg-white border border-[#808080] text-[#808080] flex items-center justify-center text-xs hover:bg-gray-50 disabled:opacity-40 cursor-pointer shadow-2xs"
          title="First Page"
        >
          <ChevronsLeft className="size-4" />
        </button>

        {/* Page 1 */}
        <button
          type="button"
          onClick={() => onPageChange(1)}
          className={`w-[36px] sm:w-[40px] h-[36px] sm:h-[40px] rounded-full flex items-center justify-center text-xs font-semibold shadow-2xs cursor-pointer ${
            currentPage === 1
              ? "bg-[#1877F2] text-white border-0"
              : "bg-white border border-[#808080] text-[#808080] hover:bg-gray-50"
          }`}
        >
          1
        </button>

        {/* Page 2 */}
        <button
          type="button"
          onClick={() => onPageChange(2)}
          className={`w-[36px] sm:w-[40px] h-[36px] sm:h-[40px] rounded-full flex items-center justify-center text-xs font-semibold shadow-2xs cursor-pointer ${
            currentPage === 2
              ? "bg-[#1877F2] text-white border-0"
              : "bg-white border border-[#808080] text-[#808080] hover:bg-gray-50"
          }`}
        >
          2
        </button>

        {/* Page 3 */}
        <button
          type="button"
          onClick={() => onPageChange(3)}
          className={`w-[36px] sm:w-[40px] h-[36px] sm:h-[40px] rounded-full flex items-center justify-center text-xs font-semibold shadow-2xs cursor-pointer ${
            currentPage === 3
              ? "bg-[#1877F2] text-white border-0"
              : "bg-white border border-[#808080] text-[#808080] hover:bg-gray-50"
          }`}
        >
          3
        </button>

        {/* Ellipsis */}
        <span className="text-xs font-semibold text-[#808080] px-1">......</span>

        {/* Last Page (e.g. 25) */}
        <button
          type="button"
          onClick={() => onPageChange(totalPages)}
          className={`w-[36px] sm:w-[40px] h-[36px] sm:h-[40px] rounded-full flex items-center justify-center text-xs font-semibold shadow-2xs cursor-pointer ${
            currentPage === totalPages
              ? "bg-[#1877F2] text-white border-0"
              : "bg-white border border-[#808080] text-[#808080] hover:bg-gray-50"
          }`}
        >
          {totalPages}
        </button>

        {/* Last Page Chevrons */}
        <button
          type="button"
          onClick={() => onPageChange(totalPages)}
          disabled={currentPage === totalPages}
          className="w-[36px] sm:w-[40px] h-[36px] sm:h-[40px] rounded-full bg-white border border-[#808080] text-[#808080] flex items-center justify-center text-xs hover:bg-gray-50 disabled:opacity-40 cursor-pointer shadow-2xs"
          title="Last Page"
        >
          <ChevronsRight className="size-4" />
        </button>
      </div>

      {/* Right Group: Fraction, Total, Go To, Export */}
      <div className="flex items-center gap-2.5">
        <div className="w-[85px] sm:w-[95px] h-[42px] rounded-[5px] bg-white border border-[#808080] flex items-center justify-center text-xs font-semibold text-[#808080] shadow-2xs">
          {currentPage}/{totalPages}
        </div>

        <span className="text-xs font-semibold text-[#808080] hidden sm:inline">
          Total: {totalRecords}
        </span>

        <button
          type="button"
          onClick={() => onPageChange(Math.min(currentPage + 1, totalPages))}
          className="w-[70px] sm:w-[75px] h-[42px] rounded-full bg-white border border-[#808080] text-[#808080] text-xs font-semibold hover:bg-gray-50 flex items-center justify-center cursor-pointer shadow-2xs"
        >
          Go To
        </button>

        <button
          type="button"
          onClick={onExportClick}
          className="w-[40px] h-[40px] rounded-full bg-white border border-[#808080] text-[#808080] flex items-center justify-center hover:bg-gray-50 cursor-pointer shadow-2xs"
          title="Export / Inspect Details"
        >
          <FileSearch className="size-4" />
        </button>
      </div>
    </div>
  );
};
