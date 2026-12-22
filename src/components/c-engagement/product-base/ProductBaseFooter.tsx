"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  ChevronDown,
  ArrowLeftToLine,
  ArrowRightToLine,
  FileSearch,
} from "lucide-react";

interface ProductBaseFooterProps {
  selectedCount: number;
  pageSize: number;
  onPageSizeChange: (size: number) => void;
  currentPage: number;
  totalPages: number;
  totalRecords: number;
  onPageChange: (page: number) => void;
  onExportCsv: () => void;
  onBulkAction?: (action: string) => void;
}

export const ProductBaseFooter: React.FC<ProductBaseFooterProps> = ({
  selectedCount,
  pageSize,
  onPageSizeChange,
  currentPage,
  totalPages,
  totalRecords,
  onPageChange,
  onExportCsv,
  onBulkAction,
}) => {
  const [goToValue, setGoToValue] = useState("");
  const [isBulkOpen, setIsBulkOpen] = useState(false);
  const [isPageSizeOpen, setIsPageSizeOpen] = useState(false);
  const bulkRef = useRef<HTMLDivElement>(null);
  const sizeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (bulkRef.current && !bulkRef.current.contains(e.target as Node)) {
        setIsBulkOpen(false);
      }
      if (sizeRef.current && !sizeRef.current.contains(e.target as Node)) {
        setIsPageSizeOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleGoToSubmit = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      const page = parseInt(goToValue, 10);
      if (!isNaN(page) && page >= 1 && page <= totalPages) {
        onPageChange(page);
        setGoToValue("");
      }
    }
  };

  return (
    <div className="w-full max-w-[1080px] mt-[20px] h-[60px] bg-[#E2EDF4] rounded-[5px] px-[30px] flex items-center justify-between gap-3 overflow-x-auto scrollbar-none">
      {/* 1. Bulk Action Dropdown */}
      <div className="relative shrink-0" ref={bulkRef}>
        <button
          type="button"
          onClick={() => setIsBulkOpen((prev) => !prev)}
          className="w-[150px] h-[42px] bg-white border border-slate-200 rounded-[5px] px-3 text-[13px] font-semibold text-[#808080] flex items-center justify-between hover:border-[#1877F2] transition-colors cursor-pointer"
        >
          <span>{selectedCount} Select</span>
          <ChevronDown size={16} className="text-[#808080]" />
        </button>

        {isBulkOpen && (
          <div className="absolute left-0 bottom-full mb-1 w-[150px] bg-white border border-slate-200 rounded-[5px] shadow-lg py-1 z-30 animate-in fade-in zoom-in-95 duration-150">
            <button
              type="button"
              onClick={() => {
                onBulkAction?.("export");
                setIsBulkOpen(false);
              }}
              className="w-full text-left px-3 py-1.5 text-xs text-[#4D4D4D] hover:bg-[#F9FAFB]"
            >
              Export Selected
            </button>
            <button
              type="button"
              onClick={() => {
                onBulkAction?.("archive");
                setIsBulkOpen(false);
              }}
              className="w-full text-left px-3 py-1.5 text-xs text-[#4D4D4D] hover:bg-[#F9FAFB]"
            >
              Archive
            </button>
            <button
              type="button"
              onClick={() => {
                onBulkAction?.("update-stock");
                setIsBulkOpen(false);
              }}
              className="w-full text-left px-3 py-1.5 text-xs text-[#4D4D4D] hover:bg-[#F9FAFB]"
            >
              Update Stock
            </button>
          </div>
        )}
      </div>

      {/* 2. Page Size Selector */}
      <div className="relative shrink-0" ref={sizeRef}>
        <button
          type="button"
          onClick={() => setIsPageSizeOpen((prev) => !prev)}
          className="w-[100px] h-[42px] bg-white border border-slate-200 rounded-[5px] px-3 text-[13px] font-semibold text-[#808080] flex items-center justify-between hover:border-[#1877F2] transition-colors cursor-pointer"
        >
          <span>{pageSize}</span>
          <ChevronDown size={16} className="text-[#808080]" />
        </button>

        {isPageSizeOpen && (
          <div className="absolute left-0 bottom-full mb-1 w-[100px] bg-white border border-slate-200 rounded-[5px] shadow-lg py-1 z-30 animate-in fade-in zoom-in-95 duration-150">
            {[10, 25, 50, 100].map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => {
                  onPageSizeChange(size);
                  setIsPageSizeOpen(false);
                }}
                className={`w-full text-left px-3 py-1.5 text-xs transition-colors ${
                  pageSize === size
                    ? "bg-[#1877F2]/10 text-[#1877F2] font-semibold"
                    : "text-[#4D4D4D] hover:bg-[#F9FAFB]"
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* 3. Circular Pagination Controls */}
      <div className="flex items-center gap-[5px] shrink-0">
        {/* First Page button */}
        <button
          type="button"
          onClick={() => onPageChange(1)}
          disabled={currentPage === 1}
          className="w-[40px] h-[42px] rounded-full bg-white text-[#808080] flex items-center justify-center hover:bg-gray-50 transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          aria-label="First page"
        >
          <ArrowLeftToLine size={16} />
        </button>

        {/* Page 1 */}
        <button
          type="button"
          onClick={() => onPageChange(1)}
          className={`w-[40px] h-[42px] rounded-full font-bold text-[13px] flex items-center justify-center transition-colors cursor-pointer ${
            currentPage === 1
              ? "bg-[#1877F2] text-white"
              : "bg-white text-[#808080] hover:bg-gray-50"
          }`}
        >
          1
        </button>

        {/* Page 2 */}
        <button
          type="button"
          onClick={() => onPageChange(2)}
          className={`w-[40px] h-[42px] rounded-full font-bold text-[13px] flex items-center justify-center transition-colors cursor-pointer ${
            currentPage === 2
              ? "bg-[#1877F2] text-white"
              : "bg-white text-[#808080] hover:bg-gray-50"
          }`}
        >
          2
        </button>

        {/* Page 3 */}
        <button
          type="button"
          onClick={() => onPageChange(3)}
          className={`w-[40px] h-[42px] rounded-full font-bold text-[13px] flex items-center justify-center transition-colors cursor-pointer ${
            currentPage === 3
              ? "bg-[#1877F2] text-white"
              : "bg-white text-[#808080] hover:bg-gray-50"
          }`}
        >
          3
        </button>

        {/* Ellipsis */}
        <span className="text-[#666666] tracking-widest px-1 font-bold select-none">
          ......
        </span>

        {/* Page 25 */}
        <button
          type="button"
          onClick={() => onPageChange(25)}
          className={`w-[40px] h-[42px] rounded-full font-bold text-[13px] flex items-center justify-center transition-colors cursor-pointer ${
            currentPage === 25
              ? "bg-[#1877F2] text-white"
              : "bg-white text-[#808080] hover:bg-gray-50"
          }`}
        >
          25
        </button>

        {/* Last Page button */}
        <button
          type="button"
          onClick={() => onPageChange(totalPages || 25)}
          disabled={currentPage === totalPages}
          className="w-[40px] h-[42px] rounded-full bg-white text-[#808080] flex items-center justify-center hover:bg-gray-50 transition-colors disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          aria-label="Last page"
        >
          <ArrowRightToLine size={16} />
        </button>
      </div>

      {/* 4. Page Fraction Badge */}
      <div className="w-[100px] h-[42px] bg-white border border-slate-200 rounded-[5px] flex items-center justify-center text-[13px] font-bold text-[#808080] shrink-0">
        {currentPage} / {totalPages || 25}
      </div>

      {/* 5. Total Count Text */}
      <div className="text-[13px] font-bold text-[#808080] whitespace-nowrap shrink-0">
        Total: {totalRecords}
      </div>

      {/* 6. Go To Page Input */}
      <div className="flex items-center gap-2 shrink-0">
        <span className="text-[13px] font-bold text-[#808080]">Go To</span>
        <input
          type="text"
          value={goToValue}
          onChange={(e) => setGoToValue(e.target.value)}
          onKeyDown={handleGoToSubmit}
          placeholder=""
          className="w-[75px] h-[42px] bg-white border border-slate-200 rounded-[5px] text-center text-[13px] text-[#4D4D4D] outline-none focus:border-[#1877F2]"
        />
      </div>

      {/* 7. Export / Report Button */}
      <button
        type="button"
        onClick={onExportCsv}
        className="w-[40px] h-[42px] rounded-full bg-white text-[#808080] flex items-center justify-center hover:bg-gray-50 hover:text-[#1877F2] transition-colors shrink-0 cursor-pointer shadow-xs"
        title="Export CSV Report"
        aria-label="Export CSV Report"
      >
        <FileSearch size={18} />
      </button>
    </div>
  );
};
