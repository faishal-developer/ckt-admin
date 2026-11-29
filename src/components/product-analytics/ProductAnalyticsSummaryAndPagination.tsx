"use client";

import React, { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Download,
  Eye,
  Users,
  Target,
  BarChart2,
  TrendingUp,
  Percent,
} from "lucide-react";
import { ProductSummaryStats } from "@/types/productAnalytics";

interface ProductAnalyticsSummaryAndPaginationProps {
  summary: ProductSummaryStats;
  selectedCount: number;
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
  onPageChange: (page: number) => void;
  onExportCSV?: () => void;
}

export const ProductAnalyticsSummaryAndPagination: React.FC<
  ProductAnalyticsSummaryAndPaginationProps
> = ({
  summary,
  selectedCount,
  currentPage,
  totalPages,
  totalItems,
  itemsPerPage,
  onPageChange,
  onExportCSV,
}) => {
  const [jumpPage, setJumpPage] = useState("");

  const startIndex = Math.min((currentPage - 1) * itemsPerPage + 1, totalItems);
  const endIndex = Math.min(currentPage * itemsPerPage, totalItems);

  const handleJumpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const pageNum = parseInt(jumpPage, 10);
    if (!isNaN(pageNum) && pageNum >= 1 && pageNum <= totalPages) {
      onPageChange(pageNum);
      setJumpPage("");
    }
  };

  const statItems = [
    {
      label: "Total View",
      value: summary.totalView.toLocaleString(),
      icon: Eye,
    },
    {
      label: "Unique Visitors",
      value: summary.uniqueVisitors.toLocaleString(),
      icon: Users,
    },
    {
      label: "Average Reach",
      value: summary.averageReach.toLocaleString(),
      icon: Target,
    },
    {
      label: "View Ratio",
      value: summary.viewRatio.toLocaleString(),
      icon: BarChart2,
    },
    {
      label: "Sales Ratio",
      value: summary.salesRatio.toLocaleString(),
      icon: TrendingUp,
    },
    {
      label: "Order Ratio (Sum)",
      value: summary.orderRatioSum.toLocaleString(),
      icon: Percent,
    },
    {
      label: "Order Ratio (Net)",
      value: summary.orderRatioNet.toLocaleString(),
      icon: Percent,
    },
  ];

  return (
    <div className="w-full flex flex-col gap-4 mt-4">
      {/* 1. Summary Statistics Strip (matching Figma y = 771..861) */}
      <div className="w-full bg-[#F9FAFB] border border-[#E2E8F0] rounded-[5px] p-3.5 sm:p-4">
        <div className="flex items-center justify-between pb-2 mb-2 border-b border-dashed border-[#CBD5E1]">
          <span className="text-[12px] font-bold text-[#4D4D4D] tracking-wide uppercase">
            Aggregate Product View & Ratio Summary
          </span>
          <span className="text-[11px] font-medium text-[#777777]">
            Active Catalog Analytics
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
          {statItems.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div
                key={idx}
                className="min-h-[50px] bg-white border border-[#E2E8F0] rounded-[5px] p-2 flex flex-col justify-center shadow-2xs hover:border-[#1877F2]/40 transition-colors"
              >
                <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#777777] truncate">
                  <Icon className="w-3 h-3 text-[#1877F2] shrink-0" />
                  <span className="truncate">{stat.label}</span>
                </div>
                <span className="text-[14px] font-bold text-[#4D4D4D] mt-0.5 tracking-tight">
                  {stat.value}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. Pagination Toolbar (matching Figma y = 881..941) */}
      <div className="w-full min-h-[60px] bg-[#E2EDF4] border border-[#CBD5E1] rounded-[5px] px-4 py-2.5 flex flex-col md:flex-row items-center justify-between gap-3 text-[#4D4D4D]">
        {/* Left: Selected counter and results status */}
        <div className="flex items-center gap-3">
          <div
            className={`w-[32px] h-[32px] rounded-full flex items-center justify-center text-[12px] font-bold shadow-2xs transition-colors ${
              selectedCount > 0
                ? "bg-[#1877F2] text-white ring-2 ring-[#1877F2]/30"
                : "bg-white text-[#777777] border border-[#CBD5E1]"
            }`}
            title={`${selectedCount} items selected`}
          >
            {selectedCount > 0 ? selectedCount : 24}
          </div>
          <span className="text-[13px] font-medium text-[#4D4D4D]">
            Showing{" "}
            <strong className="text-[#1877F2] font-bold">{startIndex}</strong> -{" "}
            <strong className="text-[#1877F2] font-bold">{endIndex}</strong> of{" "}
            <strong className="text-[#4D4D4D] font-bold">{totalItems}</strong>
          </span>
        </div>

        {/* Center: Circular Page Controls */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={currentPage <= 1}
            onClick={() => onPageChange(currentPage - 1)}
            aria-label="Previous page"
            className="w-[32px] h-[32px] rounded-full bg-white border border-[#CBD5E1] hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center text-[#4D4D4D] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
            const isActive = page === currentPage;
            return (
              <button
                key={page}
                type="button"
                onClick={() => onPageChange(page)}
                className={`w-[32px] h-[32px] rounded-full text-[13px] font-bold transition-all flex items-center justify-center cursor-pointer ${
                  isActive
                    ? "bg-[#1877F2] text-white shadow-xs"
                    : "bg-white text-[#4D4D4D] border border-[#CBD5E1] hover:bg-gray-50"
                }`}
              >
                {page}
              </button>
            );
          })}

          <button
            type="button"
            disabled={currentPage >= totalPages}
            onClick={() => onPageChange(currentPage + 1)}
            aria-label="Next page"
            className="w-[32px] h-[32px] rounded-full bg-white border border-[#CBD5E1] hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center text-[#4D4D4D] transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Right: Quick Page Jump and Export */}
        <div className="flex items-center gap-3">
          <form onSubmit={handleJumpSubmit} className="flex items-center gap-1.5">
            <span className="text-[12px] font-medium text-[#777777]">Go to:</span>
            <input
              type="number"
              min={1}
              max={totalPages}
              value={jumpPage}
              onChange={(e) => setJumpPage(e.target.value)}
              placeholder={`${currentPage}`}
              aria-label="Jump to page number"
              className="w-[46px] h-[30px] rounded-[5px] bg-white border border-[#CBD5E1] text-center text-[12px] font-bold text-[#4D4D4D] focus:outline-none focus:border-[#1877F2]"
            />
            <button
              type="submit"
              className="h-[30px] px-2.5 rounded-[5px] bg-white border border-[#CBD5E1] hover:bg-gray-50 text-[11px] font-bold text-[#4D4D4D] cursor-pointer"
            >
              Go
            </button>
          </form>

          {onExportCSV && (
            <button
              type="button"
              onClick={onExportCSV}
              className="h-[30px] px-3 rounded-full bg-white hover:bg-gray-50 border border-[#CBD5E1] flex items-center gap-1.5 text-[12px] font-bold text-[#4D4D4D] shadow-2xs transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-[#1877F2]" />
              <span>Export CSV</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
