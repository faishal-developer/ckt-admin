"use client";

import React from "react";
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, Download } from "lucide-react";

interface ProjectBuilderFooterProps {
  selectedCount: number;
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  onLimitChange: (limit: number) => void;
  onExportCsv: () => void;
}

export const ProjectBuilderFooter: React.FC<ProjectBuilderFooterProps> = ({
  selectedCount,
  page,
  limit,
  total,
  totalPages,
  onPageChange,
  onLimitChange,
  onExportCsv,
}) => {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1).slice(
    Math.max(0, page - 3),
    Math.max(5, page + 2)
  );

  return (
    <div className="w-full min-h-[60px] bg-[#E2EDF4] rounded-[5px] px-4 py-2.5 flex flex-wrap items-center justify-between gap-3">
      {/* Left */}
      <div className="flex items-center gap-3">
        <span className="px-3 py-1.5 rounded-[4px] bg-white border border-slate-200 text-xs font-semibold text-[#4D4D4D]">
          {selectedCount} Selected
        </span>
        <div className="flex items-center gap-1.5 text-xs text-[#4D4D4D]">
          <span>Show</span>
          <select
            value={limit}
            onChange={(e) => onLimitChange(Number(e.target.value))}
            className="h-[32px] px-2 rounded-[4px] bg-white border border-slate-200 text-xs font-semibold text-[#4D4D4D] focus:outline-none"
          >
            {[10, 20, 50, 100].map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Center Pagination */}
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => onPageChange(1)}
          disabled={page <= 1}
          className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center text-[#4D4D4D] disabled:opacity-40 cursor-pointer"
          title="First Page"
        >
          <ChevronsLeft className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => onPageChange(page - 1)}
          disabled={page <= 1}
          className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center text-[#4D4D4D] disabled:opacity-40 cursor-pointer"
          title="Previous"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        {pages.map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => onPageChange(p)}
            className={`w-8 h-8 rounded-full text-xs font-bold transition-colors cursor-pointer ${
              p === page
                ? "bg-[#1877F2] text-white"
                : "bg-white border border-slate-200 text-[#4D4D4D] hover:border-[#1877F2]"
            }`}
          >
            {p}
          </button>
        ))}

        <button
          type="button"
          onClick={() => onPageChange(page + 1)}
          disabled={page >= totalPages}
          className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center text-[#4D4D4D] disabled:opacity-40 cursor-pointer"
          title="Next"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => onPageChange(totalPages)}
          disabled={page >= totalPages}
          className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center text-[#4D4D4D] disabled:opacity-40 cursor-pointer"
          title="Last Page"
        >
          <ChevronsRight className="w-4 h-4" />
        </button>
      </div>

      {/* Right */}
      <div className="flex items-center gap-3">
        <span className="text-xs font-semibold text-[#4D4D4D]">
          {page}/{totalPages}
        </span>
        <span className="px-3 py-1.5 rounded-[4px] bg-white border border-slate-200 text-xs font-semibold text-[#4D4D4D]">
          Total: {total}
        </span>
        <button
          type="button"
          onClick={onExportCsv}
          className="h-[34px] px-3 rounded-[4px] bg-white border border-slate-200 text-xs font-semibold text-[#1877F2] hover:bg-[#F9FAFB] flex items-center gap-1.5 cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" />
          <span>CSV</span>
        </button>
      </div>
    </div>
  );
};
