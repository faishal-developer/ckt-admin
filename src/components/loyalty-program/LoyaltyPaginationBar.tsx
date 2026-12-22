'use client';

import React, { useState } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';

interface LoyaltyPaginationBarProps {
  currentPage: number;
  totalPages: number;
  pageSize: number;
  selectedCount: number;
  totalItems: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
  onBulkExport?: () => void;
}

export const LoyaltyPaginationBar: React.FC<LoyaltyPaginationBarProps> = ({
  currentPage,
  totalPages,
  pageSize,
  selectedCount,
  totalItems,
  onPageChange,
  onPageSizeChange,
  onBulkExport,
}) => {
  const [jumpPage, setJumpPage] = useState('');

  const handleJump = (e: React.FormEvent) => {
    e.preventDefault();
    const pageNum = parseInt(jumpPage, 10);
    if (!isNaN(pageNum) && pageNum >= 1 && pageNum <= totalPages) {
      onPageChange(pageNum);
      setJumpPage('');
    }
  };

  return (
    <div className="w-full bg-[#E2EDF4] rounded-[6px] px-4 py-2.5 flex flex-col md:flex-row items-center justify-between gap-3 text-[12px] text-[#4D4D4D]">
      {/* Left: Bulk Action + Page Size */}
      <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-start">
        {/* Bulk Action */}
        <div className="relative">
          <select
            disabled={selectedCount === 0}
            onChange={(e) => {
              if (e.target.value === 'export' && onBulkExport) {
                onBulkExport();
              }
            }}
            className="appearance-none pl-3 pr-7 py-1.5 bg-white text-[#4D4D4D] font-medium border border-slate-200/60 rounded-[4px] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer text-[12px]"
          >
            <option value="">
              Bulk Actions {selectedCount > 0 ? `(${selectedCount})` : ''}
            </option>
            <option value="export">Export Selected</option>
          </select>
          <ChevronDown className="w-3.5 h-3.5 text-[#777777] absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>

        {/* Page Size Selector */}
        <div className="relative">
          <select
            value={pageSize}
            onChange={(e) => onPageSizeChange(Number(e.target.value))}
            className="appearance-none pl-3 pr-7 py-1.5 bg-white text-[#4D4D4D] font-medium border border-slate-200/60 rounded-[4px] cursor-pointer text-[12px]"
          >
            <option value={10}>10 / Page</option>
            <option value={20}>20 / Page</option>
            <option value={50}>50 / Page</option>
          </select>
          <ChevronDown className="w-3.5 h-3.5 text-[#777777] absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>

        <span className="text-[11px] text-[#808080] hidden sm:inline">
          Total {totalItems} entries
        </span>
      </div>

      {/* Right: Page Buttons & Go To */}
      <div className="flex items-center gap-2 w-full md:w-auto justify-center md:justify-end">
        {/* Previous Button */}
        <button
          type="button"
          disabled={currentPage <= 1}
          onClick={() => onPageChange(currentPage - 1)}
          className="w-7 h-7 rounded-full bg-white flex items-center justify-center text-[#4D4D4D] hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer shadow-2xs"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
        </button>

        {/* Current / Total Indicator Badge */}
        <div className="bg-white px-2.5 py-1 rounded-[4px] font-mono text-[11.5px] font-semibold text-[#1877F2] border border-slate-200/30">
          {currentPage} / {Math.max(1, totalPages)}
        </div>

        {/* Next Button */}
        <button
          type="button"
          disabled={currentPage >= totalPages}
          onClick={() => onPageChange(currentPage + 1)}
          className="w-7 h-7 rounded-full bg-white flex items-center justify-center text-[#4D4D4D] hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer shadow-2xs"
        >
          <ChevronRight className="w-3.5 h-3.5" />
        </button>

        {/* Go To Form */}
        <form onSubmit={handleJump} className="flex items-center gap-1.5 ml-2">
          <span className="text-[11px] text-[#808080]">Go to</span>
          <input
            type="number"
            min={1}
            max={totalPages}
            value={jumpPage}
            onChange={(e) => setJumpPage(e.target.value)}
            className="w-12 py-1 px-1.5 text-center text-[12px] bg-white border border-slate-200/60 rounded-[4px] focus:outline-none focus:border-[#1877F2]"
            placeholder="1"
          />
          <button
            type="submit"
            className="px-2 py-1 bg-[#1877F2] text-white rounded-[4px] text-[11px] font-medium hover:bg-[#166fe5] cursor-pointer"
          >
            Go
          </button>
        </form>
      </div>
    </div>
  );
};
