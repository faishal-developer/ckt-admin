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
    <div className="w-full mx-auto min-h-[44px] rounded-[5px] bg-[#E2EDF4] px-3 sm:px-4 py-1.5 flex flex-wrap items-center justify-between gap-2.5">
      {/* Left Controls */}
      <div className="flex items-center gap-2">
        {/* Selected count box */}
        <div className="h-[32px] px-3 rounded-[5px] bg-white border border-slate-200 flex items-center justify-center text-xs font-bold text-[#808080] shadow-xs">
          {selectedCount} Select
        </div>

        {/* Per-page dropdown */}
        <div className="relative w-[76px] h-[32px]">
          <button
            type="button"
            onClick={() => setIsSizeOpen((prev) => !prev)}
            className="w-full h-full rounded-[5px] bg-white border border-slate-200 px-2.5 flex items-center justify-between text-xs font-bold text-[#808080] shadow-xs focus:outline-none cursor-pointer"
          >
            <span>{pageSize}</span>
            <ChevronDown className="w-3.5 h-3.5 text-[#808080]" />
          </button>

          {isSizeOpen && (
            <div className="absolute left-0 bottom-[36px] w-full bg-white border border-slate-200 rounded-[5px] shadow-lg py-1 z-20">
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

      {/* Center Pagination (32px circles) */}
      <div className="flex items-center gap-1.5">
        {/* First Page (|<) */}
        <button
          type="button"
          onClick={() => onPageChange(1)}
          disabled={currentPage === 1}
          className="w-[32px] h-[32px] rounded-full bg-white flex items-center justify-center text-[#808080] hover:text-[#1877F2] transition-colors shadow-xs disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          title="First Page"
        >
          <ChevronsLeft className="w-3.5 h-3.5" />
        </button>

        {/* Page 1 */}
        <button
          type="button"
          onClick={() => onPageChange(1)}
          className={`w-[32px] h-[32px] rounded-full flex items-center justify-center text-xs font-bold shadow-xs transition-colors cursor-pointer ${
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
            className={`w-[32px] h-[32px] rounded-full flex items-center justify-center text-xs font-bold shadow-xs transition-colors cursor-pointer ${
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
            className={`w-[32px] h-[32px] rounded-full flex items-center justify-center text-xs font-bold shadow-xs transition-colors cursor-pointer ${
              currentPage === 3
                ? "bg-[#1877F2] text-white"
                : "bg-white text-[#808080] hover:bg-gray-50"
            }`}
          >
            3
          </button>
        )}

        {/* Ellipsis */}
        {totalPages > 4 && (
          <span className="px-1 text-[11px] font-bold text-[#666666] tracking-widest select-none">
            ......
          </span>
        )}

        {/* Last page if > 3 */}
        {totalPages > 3 && (
          <button
            type="button"
            onClick={() => onPageChange(totalPages)}
            className={`w-[32px] h-[32px] rounded-full flex items-center justify-center text-xs font-bold shadow-xs transition-colors cursor-pointer ${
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
          className="w-[32px] h-[32px] rounded-full bg-white flex items-center justify-center text-[#808080] hover:text-[#1877F2] transition-colors shadow-xs disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          title="Last Page"
        >
          <ChevronsRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Right Info & Export */}
      <div className="flex items-center gap-2">
        {/* Fraction badge box */}
        <div className="h-[32px] px-3 rounded-[5px] bg-white border border-slate-200 flex items-center justify-center text-xs font-bold text-[#808080] shadow-xs">
          {currentPage}/{totalPages}
        </div>

        {/* Total label */}
        <span className="text-xs font-bold text-[#808080]">
          Total: {totalRecords}
        </span>

        {/* Go To input */}
        <form onSubmit={handleJumpSubmit} className="flex items-center gap-1.5">
          <span className="text-xs font-bold text-[#808080]">Go To</span>
          <input
            type="number"
            min={1}
            max={totalPages}
            value={jumpPage}
            onChange={(e) => setJumpPage(e.target.value)}
            placeholder="#"
            className="w-[56px] h-[32px] rounded-[5px] bg-white border border-slate-200 px-2 text-center text-xs font-bold text-[#4D4D4D] focus:outline-none focus:border-[#1877F2]"
          />
        </form>

        {/* Export button */}
        <button
          type="button"
          onClick={onExportCsv}
          className="w-[32px] h-[32px] rounded-full bg-white flex items-center justify-center text-[#808080] hover:text-[#1877F2] hover:bg-gray-50 transition-colors shadow-xs cursor-pointer"
          title="Export CSV Stock Report"
        >
          <FileSpreadsheet className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
