"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  ArrowLeftToLine,
  ArrowRightToLine,
  ChevronDown,
  FileSearch,
} from "lucide-react";

interface ProductAnalyticsPaginationProps {
  selectedCount: number;
  currentPage: number;
  pageSize: number;
  totalRecords: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
  onExport: () => void;
}

export const ProductAnalyticsPagination: React.FC<ProductAnalyticsPaginationProps> = ({
  selectedCount,
  currentPage,
  pageSize,
  totalRecords,
  totalPages,
  onPageChange,
  onPageSizeChange,
  onExport,
}) => {
  const [goToInput, setGoToInput] = useState<string>("");
  const [isSizeDropdownOpen, setIsSizeDropdownOpen] = useState<boolean>(false);
  const sizeDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        sizeDropdownRef.current &&
        !sizeDropdownRef.current.contains(e.target as Node)
      ) {
        setIsSizeDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleGoToSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const pageNum = parseInt(goToInput, 10);
    if (!isNaN(pageNum) && pageNum >= 1 && pageNum <= totalPages) {
      onPageChange(pageNum);
      setGoToInput("");
    }
  };

  // Determine numeric page numbers to display
  const pageNumbers: number[] = [];
  const maxButtons = 3;
  for (let i = 1; i <= Math.min(maxButtons, totalPages); i++) {
    pageNumbers.push(i);
  }

  const pageSizeOptions = [10, 20, 50];

  return (
    <div className="w-full max-w-[1080px] mx-auto mt-5 min-h-[60px] bg-[#E2EDF4] rounded-[5px] px-7 py-2.5 flex flex-wrap items-center justify-between gap-4">
      {/* Left Controls */}
      <div className="flex items-center gap-3">
        {/* Selected Counter Box */}
        <div className="w-[150px] h-[42px] bg-white border border-[#9CA3AF] rounded-[5px] flex items-center justify-center text-[15px] font-bold text-[#808080] shadow-2xs">
          {selectedCount} Select
        </div>

        {/* Rows Per Page Dropdown */}
        <div ref={sizeDropdownRef} className="relative">
          <button
            type="button"
            onClick={() => setIsSizeDropdownOpen((prev) => !prev)}
            className="w-[100px] h-[42px] bg-white border border-[#9CA3AF] rounded-[5px] px-3.5 flex items-center justify-between text-[15px] font-bold text-[#808080] cursor-pointer shadow-2xs"
          >
            <span>{pageSize}</span>
            <ChevronDown className="w-[18px] h-[18px] text-[#808080]" />
          </button>

          {isSizeDropdownOpen && (
            <div className="absolute top-[48px] left-0 w-full bg-white border border-[#9CA3AF] rounded-[5px] shadow-lg py-1 z-30">
              {pageSizeOptions.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => {
                    onPageSizeChange(size);
                    setIsSizeDropdownOpen(false);
                  }}
                  className={`w-full text-center py-1.5 text-sm font-bold transition-colors ${
                    pageSize === size
                      ? "bg-[#1877F2]/10 text-[#1877F2]"
                      : "text-[#808080] hover:bg-[#F9FAFB]"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Center Page Buttons */}
      <div className="flex items-center gap-2">
        {/* First Page Button */}
        <button
          type="button"
          onClick={() => onPageChange(1)}
          disabled={currentPage === 1}
          className="w-[40px] h-[42px] rounded-full bg-white flex items-center justify-center text-[#808080] hover:bg-[#F1F4F7] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer shadow-2xs transition-colors"
          title="First Page"
          aria-label="First Page"
        >
          <ArrowLeftToLine className="w-4 h-4" />
        </button>

        {/* Numeric Page Buttons */}
        {pageNumbers.map((pageNum) => {
          const isActive = currentPage === pageNum;
          return (
            <button
              key={pageNum}
              type="button"
              onClick={() => onPageChange(pageNum)}
              className={`w-[40px] h-[42px] rounded-full font-bold text-[15px] flex items-center justify-center transition-colors cursor-pointer shadow-2xs ${
                isActive
                  ? "bg-[#1877F2] text-white"
                  : "bg-white text-[#808080] hover:bg-[#F1F4F7]"
              }`}
            >
              {pageNum}
            </button>
          );
        })}

        {/* Ellipsis if totalPages > 3 */}
        {totalPages > 4 && (
          <span className="text-[#666666] font-bold tracking-widest px-1 select-none">
            ......
          </span>
        )}

        {/* Last Page Number */}
        {totalPages > 3 && (
          <button
            type="button"
            onClick={() => onPageChange(totalPages)}
            className={`w-[40px] h-[42px] rounded-full font-bold text-[15px] flex items-center justify-center transition-colors cursor-pointer shadow-2xs ${
              currentPage === totalPages
                ? "bg-[#1877F2] text-white"
                : "bg-white text-[#808080] hover:bg-[#F1F4F7]"
            }`}
          >
            {totalPages}
          </button>
        )}

        {/* Last Page Button */}
        <button
          type="button"
          onClick={() => onPageChange(totalPages)}
          disabled={currentPage === totalPages}
          className="w-[40px] h-[42px] rounded-full bg-white flex items-center justify-center text-[#808080] hover:bg-[#F1F4F7] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer shadow-2xs transition-colors"
          title="Last Page"
          aria-label="Last Page"
        >
          <ArrowRightToLine className="w-4 h-4" />
        </button>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-3">
        {/* Current / Total Page Box */}
        <div className="w-[100px] h-[42px] bg-white border border-[#9CA3AF] rounded-[5px] flex items-center justify-center text-[15px] font-bold text-[#808080] shadow-2xs">
          {currentPage}/{totalPages}
        </div>

        {/* Total Count Label */}
        <span className="text-[15px] font-bold text-[#808080]">
          Total : {totalRecords}
        </span>

        {/* Go To Form */}
        <form onSubmit={handleGoToSubmit} className="flex items-center gap-1.5">
          <span className="text-[15px] font-bold text-[#808080]">Go To</span>
          <input
            type="number"
            min={1}
            max={totalPages}
            value={goToInput}
            onChange={(e) => setGoToInput(e.target.value)}
            className="w-[75px] h-[42px] bg-white border-[0.5px] border-[#9CA3AF] rounded-[5px] px-2 text-center font-bold text-[#4D4D4D] outline-hidden focus:border-[#1877F2] shadow-2xs"
          />
        </form>

        {/* Export / Inspect Button */}
        <button
          type="button"
          onClick={onExport}
          className="w-[40px] h-[42px] rounded-full bg-white hover:bg-[#F9FAFB] flex items-center justify-center text-[#808080] hover:text-[#1877F2] cursor-pointer shadow-2xs transition-colors"
          title="Export Analytics CSV"
          aria-label="Export Analytics CSV"
        >
          <FileSearch className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
