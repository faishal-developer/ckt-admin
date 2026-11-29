"use client";

import React, { useState } from "react";
import {
  ChevronDown,
  ChevronsLeft,
  ChevronsRight,
  FileSpreadsheet,
} from "lucide-react";

interface StockPaginationFooterProps {
  selectedCount: number;
  pageSize: number;
  onPageSizeChange: (size: number) => void;
  currentPage: number;
  totalPages: number;
  totalRecords: number;
  onPageChange: (page: number) => void;
  onExportCsv: () => void;
}

export const StockPaginationFooter: React.FC<StockPaginationFooterProps> = ({
  selectedCount,
  pageSize,
  onPageSizeChange,
  currentPage,
  totalPages,
  totalRecords,
  onPageChange,
  onExportCsv,
}) => {
  const [jumpPage, setJumpPage] = useState<string>("");
  const [isSizeOpen, setIsSizeOpen] = useState(false);

  const handleJumpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const target = parseInt(jumpPage, 10);
    if (!isNaN(target) && target >= 1 && target <= totalPages) {
      onPageChange(target);
      setJumpPage("");
    }
  };

  return (
    <div className="w-full max-w-[1080px] mx-auto min-h-[60px] rounded-[5px] bg-[#E2EDF4] px-4 sm:px-7 py-2.5 flex flex-wrap items-center justify-between gap-4">
      {/* Left Controls */}
      <div className="flex items-center gap-3">
        {/* Selected count box: "2 Select" (w-[150px], h-[42px], rounded-[5px], bg-white, border border-[#9CA3AF], font-bold text-[#808080]) */}
        <div className="w-[150px] h-[42px] rounded-[5px] bg-white border border-[#9CA3AF] flex items-center justify-center text-sm font-bold text-[#808080] shadow-xs">
          {selectedCount} Select
        </div>

        {/* Per-page dropdown: "10" with downward chevron (w-[100px], h-[42px], rounded-[5px], bg-white, border border-[#9CA3AF], font-bold text-[#808080]) */}
        <div className="relative w-[100px] h-[42px]">
          <button
            type="button"
            onClick={() => setIsSizeOpen((prev) => !prev)}
            className="w-full h-full rounded-[5px] bg-white border border-[#9CA3AF] px-3 flex items-center justify-between text-sm font-bold text-[#808080] shadow-xs focus:outline-none cursor-pointer"
          >
            <span>{pageSize}</span>
            <ChevronDown className="w-4 h-4 text-[#808080]" />
          </button>

          {isSizeOpen && (
            <div className="absolute left-0 bottom-[46px] w-full bg-white border border-[#9CA3AF] rounded-[5px] shadow-lg py-1 z-20">
              {[10, 20, 50].map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => {
                    onPageSizeChange(size);
                    setIsSizeOpen(false);
                  }}
                  className={`w-full px-3 py-1.5 text-left text-xs font-semibold ${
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

      {/* Center Pagination (40px circles) */}
      <div className="flex items-center gap-2">
        {/* First Page (|<) */}
        <button
          type="button"
          onClick={() => onPageChange(1)}
          disabled={currentPage === 1}
          className="w-[40px] h-[40px] rounded-full bg-white flex items-center justify-center text-[#808080] hover:text-[#1877F2] transition-colors shadow-xs disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          title="First Page"
        >
          <ChevronsLeft className="w-4 h-4" />
        </button>

        {/* Page 1 */}
        <button
          type="button"
          onClick={() => onPageChange(1)}
          className={`w-[40px] h-[40px] rounded-full flex items-center justify-center text-sm font-bold shadow-xs transition-colors cursor-pointer ${
            currentPage === 1
              ? "bg-[#1877F2] text-white"
              : "bg-white text-[#808080] hover:bg-gray-50"
          }`}
        >
          1
        </button>

        {/* Page 2 */}
        {totalPages >= 2 && (
          <button
            type="button"
            onClick={() => onPageChange(2)}
            className={`w-[40px] h-[40px] rounded-full flex items-center justify-center text-sm font-bold shadow-xs transition-colors cursor-pointer ${
              currentPage === 2
                ? "bg-[#1877F2] text-white"
                : "bg-white text-[#808080] hover:bg-gray-50"
            }`}
          >
            2
          </button>
        )}

        {/* Page 3 */}
        {totalPages >= 3 && (
          <button
            type="button"
            onClick={() => onPageChange(3)}
            className={`w-[40px] h-[40px] rounded-full flex items-center justify-center text-sm font-bold shadow-xs transition-colors cursor-pointer ${
              currentPage === 3
                ? "bg-[#1877F2] text-white"
                : "bg-white text-[#808080] hover:bg-gray-50"
            }`}
          >
            3
          </button>
        )}

        {/* Ellipsis (...... in #666666) */}
        {totalPages > 4 && (
          <span className="px-1 text-[12px] font-bold text-[#666666] tracking-widest select-none">
            ......
          </span>
        )}

        {/* Page 25 / Last page if > 3 */}
        {totalPages > 3 && (
          <button
            type="button"
            onClick={() => onPageChange(totalPages)}
            className={`w-[40px] h-[40px] rounded-full flex items-center justify-center text-sm font-bold shadow-xs transition-colors cursor-pointer ${
              currentPage === totalPages
                ? "bg-[#1877F2] text-white"
                : "bg-white text-[#808080] hover:bg-gray-50"
            }`}
          >
            {totalPages}
          </button>
        )}

        {/* Last Page (>|) */}
        <button
          type="button"
          onClick={() => onPageChange(totalPages)}
          disabled={currentPage === totalPages}
          className="w-[40px] h-[40px] rounded-full bg-white flex items-center justify-center text-[#808080] hover:text-[#1877F2] transition-colors shadow-xs disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          title="Last Page"
        >
          <ChevronsRight className="w-4 h-4" />
        </button>
      </div>

      {/* Right Info & Export */}
      <div className="flex items-center gap-3">
        {/* Fraction badge box: "3/25" (w-[100px], h-[42px], rounded-[5px], bg-white, border border-[#9CA3AF], font-bold text-[#808080]) */}
        <div className="w-[100px] h-[42px] rounded-[5px] bg-white border border-[#9CA3AF] flex items-center justify-center text-sm font-bold text-[#808080] shadow-xs">
          {currentPage}/{totalPages}
        </div>

        {/* Label: "Total: 130" (font-bold text-[#808080]) */}
        <span className="text-sm font-bold text-[#808080]">
          Total: {totalRecords}
        </span>

        {/* Form: "Go To" + jump input (w-[75px], h-[42px]) */}
        <form onSubmit={handleJumpSubmit} className="flex items-center gap-2">
          <span className="text-sm font-bold text-[#808080]">Go To</span>
          <input
            type="number"
            min={1}
            max={totalPages}
            value={jumpPage}
            onChange={(e) => setJumpPage(e.target.value)}
            placeholder="#"
            className="w-[75px] h-[42px] rounded-[5px] bg-white border-[0.5px] border-[#9CA3AF] px-2 text-center text-sm font-bold text-[#4D4D4D] focus:outline-none focus:border-[#1877F2]"
          />
        </form>

        {/* Export button: 40px white circle with document-search icon (#808080) */}
        <button
          type="button"
          onClick={onExportCsv}
          className="w-[40px] h-[40px] rounded-full bg-white flex items-center justify-center text-[#808080] hover:text-[#1877F2] hover:bg-gray-50 transition-colors shadow-xs cursor-pointer"
          title="Export CSV Stock Report"
        >
          <FileSpreadsheet className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
