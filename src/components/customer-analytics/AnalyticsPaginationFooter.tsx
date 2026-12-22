"use client";

import React, { useState, useRef, useEffect } from "react";
import { ChevronDown, ArrowLeftToLine, ArrowRightToLine, FileSpreadsheet } from "lucide-react";

interface AnalyticsPaginationFooterProps {
  selectedCount?: number;
  selectedLabel?: string;
  pageSize: number;
  onPageSizeChange: (size: number) => void;
  currentPage: number;
  totalPages: number;
  totalCount?: number;
  totalCountLabel?: string;
  onPageChange: (page: number) => void;
  onExport?: () => void;
}

export const AnalyticsPaginationFooter: React.FC<AnalyticsPaginationFooterProps> = ({
  selectedCount,
  selectedLabel,
  pageSize,
  onPageSizeChange,
  currentPage,
  totalPages,
  totalCount = 130,
  totalCountLabel,
  onPageChange,
  onExport,
}) => {
  const [isSizeOpen, setIsSizeOpen] = useState(false);
  const [goToInput, setGoToInput] = useState("");
  const sizeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (sizeRef.current && !sizeRef.current.contains(e.target as Node)) {
        setIsSizeOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const displaySelected = selectedLabel
    ? selectedLabel
    : selectedCount && selectedCount > 0
    ? `${selectedCount} Select`
    : "28 Select";

  const maxPage = Math.max(1, totalPages > 3 ? 25 : totalPages);

  const handleGoTo = () => {
    const num = parseInt(goToInput, 10);
    if (!isNaN(num) && num >= 1 && num <= maxPage) {
      onPageChange(num);
      setGoToInput("");
    }
  };

  return (
    <div className="w-full bg-[#E2EDF4] border border-slate-200 rounded-[10px] p-4 flex flex-wrap items-center justify-between gap-4">
      {/* Left: Selected count box & Page size dropdown */}
      <div className="flex items-center gap-3">
        <div className="w-[100px] h-[42px] bg-white border border-slate-200 rounded-[5px] flex items-center justify-center font-semibold text-[#808080] shadow-2xs">
          {displaySelected}
        </div>
        <div className="relative" ref={sizeRef}>
          <button
            type="button"
            onClick={() => setIsSizeOpen(!isSizeOpen)}
            className="w-[100px] h-[42px] bg-white border border-slate-200 rounded-[5px] flex items-center justify-center gap-1 font-semibold text-[#808080] shadow-2xs hover:bg-[#F9FAFB] cursor-pointer"
          >
            <span>{pageSize}</span>
            <ChevronDown className="w-4 h-4 text-[#808080]" />
          </button>
          {isSizeOpen && (
            <div className="absolute top-[48px] left-0 w-full bg-white border border-slate-200 rounded-[5px] shadow-lg py-1 z-30">
              {[10, 20, 50].map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => {
                    onPageSizeChange(size);
                    setIsSizeOpen(false);
                  }}
                  className="w-full text-center py-1.5 text-xs font-bold hover:bg-[#F9FAFB] text-[#808080] cursor-pointer"
                >
                  {size}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Center: Pagination Buttons */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => onPageChange(1)}
          disabled={currentPage === 1}
          className="w-[40px] h-[42px] rounded-full bg-white flex items-center justify-center text-[#808080] hover:bg-[#F1F4F7] disabled:opacity-50 cursor-pointer shadow-2xs"
          title="First Page"
        >
          <ArrowLeftToLine className="w-4 h-4" />
        </button>
        {[1, 2, 3].map((page) => (
          <button
            key={page}
            type="button"
            onClick={() => onPageChange(page)}
            className={`w-[40px] h-[42px] rounded-full font-semibold flex items-center justify-center cursor-pointer shadow-2xs transition-colors ${
              currentPage === page
                ? "bg-[#1877F2] text-white"
                : "bg-white text-[#808080] hover:bg-[#F1F4F7]"
            }`}
          >
            {page}
          </button>
        ))}
        <span className="text-[#666666] font-bold px-1 select-none">......</span>
        <button
          type="button"
          onClick={() => onPageChange(maxPage)}
          className={`w-[40px] h-[42px] rounded-full font-semibold flex items-center justify-center cursor-pointer shadow-2xs transition-colors ${
            currentPage === maxPage
              ? "bg-[#1877F2] text-white"
              : "bg-white text-[#808080] hover:bg-[#F1F4F7]"
          }`}
        >
          {maxPage}
        </button>
        <button
          type="button"
          onClick={() => onPageChange(maxPage)}
          disabled={currentPage === maxPage}
          className="w-[40px] h-[42px] rounded-full bg-white flex items-center justify-center text-[#808080] hover:bg-[#F1F4F7] disabled:opacity-50 cursor-pointer shadow-2xs"
          title="Last Page"
        >
          <ArrowRightToLine className="w-4 h-4" />
        </button>
      </div>

      {/* Right: Ratio Box, Total & Export */}
      <div className="flex items-center gap-3">
        <div className="w-[100px] h-[42px] bg-white border border-slate-200 rounded-[5px] flex items-center justify-center font-semibold text-[#808080] shadow-2xs">
          {currentPage} / {maxPage}
        </div>
        <span className="font-semibold text-[#808080]">
          {totalCountLabel || `Total : ${totalCount}`}
        </span>
        <div className="flex items-center gap-1.5">
          <span className="font-semibold text-[#808080]">Go To</span>
          <input
            type="number"
            min={1}
            max={maxPage}
            value={goToInput}
            onChange={(e) => setGoToInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleGoTo();
              }
            }}
            className="w-[75px] h-[42px] bg-white border border-slate-200 rounded-[5px] text-center font-bold text-[#4D4D4D] outline-hidden shadow-2xs"
          />
        </div>
        {onExport && (
          <button
            type="button"
            onClick={onExport}
            className="w-[40px] h-[42px] rounded-full bg-white text-[#808080] flex items-center justify-center hover:text-[#1877F2] cursor-pointer shadow-2xs transition-colors"
            title="Export CSV"
          >
            <FileSpreadsheet className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};
