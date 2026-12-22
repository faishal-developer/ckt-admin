"use client";

import React, { useState } from "react";
import { Search, ChevronDown } from "lucide-react";
import {
  ProductAnalyticsTabId,
  ProductSortOptionId,
} from "@/types/productAnalytics";
import { PRODUCT_SORT_OPTIONS } from "@/data/mockProductAnalyticsData";

interface ProductAnalyticsFilterHeaderProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  activeTab: ProductAnalyticsTabId;
  onTabChange: (tab: ProductAnalyticsTabId) => void;
  activeSort: ProductSortOptionId;
  onSortChange: (sortId: ProductSortOptionId) => void;
}

const TABS: Array<{ id: ProductAnalyticsTabId; label: string }> = [
  { id: "all-product", label: "All Product" },
  { id: "top-product", label: "Top Product" },
  { id: "low-product", label: "Low Product" },
  { id: "trending", label: "Trending" },
  { id: "comparison", label: "Comparison" },
];

export const ProductAnalyticsFilterHeader: React.FC<
  ProductAnalyticsFilterHeaderProps
> = ({
  searchQuery,
  onSearchChange,
  activeTab,
  onTabChange,
  activeSort,
  onSortChange,
}) => {
  const [isSortOpen, setIsSortOpen] = useState(false);

  const currentSortLabel =
    PRODUCT_SORT_OPTIONS.find((s) => s.id === activeSort)?.label || "Sort by";

  return (
    <div className="w-full max-w-[1081px] mx-auto min-h-[155px] bg-white rounded-[5px] border border-slate-200 p-4 flex flex-col justify-between shadow-xs select-none">
      {/* 1. Top Search & Sort Row */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        {/* Left Search Input Pill */}
        <div className="flex-1 min-w-[280px] max-w-[700px] h-[39.5px] rounded-full bg-[#F9FAFB] border border-slate-200 px-4 flex items-center gap-2.5 shadow-2xs hover:border-[#1877F2]/70 transition-colors focus-within:border-[#1877F2]">
          <Search className="size-4 text-[#9CA3AF] shrink-0" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by product"
            className="w-full bg-transparent text-xs sm:text-sm text-[#4D4D4D] placeholder:text-[#9CA3AF] outline-none"
          />
        </div>

        {/* Right Sort Dropdown Pill */}
        <div className="relative w-full sm:w-[250px]">
          <button
            type="button"
            onClick={() => setIsSortOpen(!isSortOpen)}
            className="w-full h-[39.5px] rounded-full bg-[#F9FAFB] border border-slate-200 px-5 flex items-center justify-between gap-2 shadow-2xs cursor-pointer hover:bg-gray-50 hover:border-[#1877F2]/70 transition-colors focus-within:border-[#1877F2]"
          >
            <span className="text-xs sm:text-sm text-[#4D4D4D] truncate font-medium">
              {currentSortLabel}
            </span>
            <ChevronDown
              className={`size-4 text-[#4D4D4D] transition-transform ${
                isSortOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {isSortOpen && (
            <div className="absolute top-full right-0 mt-1.5 w-full bg-white rounded-[8px] border border-slate-200 shadow-lg z-30 py-1 overflow-hidden">
              {PRODUCT_SORT_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    onSortChange(opt.id);
                    setIsSortOpen(false);
                  }}
                  className={`w-full text-left px-4 py-2 text-xs transition-colors ${
                    opt.id === activeSort
                      ? "bg-[#1877F2] text-white font-semibold"
                      : "text-[#4D4D4D] hover:bg-gray-100"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* 2. Bottom View Mode Tabs Pill Row */}
      <div className="mt-4 w-full h-[65px] rounded-[32.5px] bg-[#F9FAFB] px-3 flex items-center justify-between gap-2.5 overflow-x-auto shadow-2xs scrollbar-thin">
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onTabChange(tab.id)}
              className={`flex-1 min-w-[120px] max-w-[185px] h-[45px] rounded-full border border-slate-200 text-xs font-semibold shrink-0 transition-colors flex items-center justify-center cursor-pointer ${
                isActive
                  ? "bg-[#1877F2] text-white shadow-xs border-[#1877F2]"
                  : "bg-white text-[#4D4D4D] hover:bg-gray-50"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
    </div>
  );
};
