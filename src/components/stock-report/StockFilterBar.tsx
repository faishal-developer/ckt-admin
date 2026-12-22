"use client";

import React, { useState } from "react";
import { Search, ChevronDown } from "lucide-react";
import { StockMode } from "@/types/stockReport";
import { STOCK_CATEGORIES } from "@/data/mockStockReportData";

interface StockFilterBarProps {
  searchQuery: string;
  onSearchChange: (val: string) => void;
  activeMode: StockMode;
  onModeChange: (mode: StockMode) => void;
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

export const StockFilterBar: React.FC<StockFilterBarProps> = ({
  searchQuery,
  onSearchChange,
  activeMode,
  onModeChange,
  selectedCategory,
  onCategoryChange,
}) => {
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);

  return (
    <div className="w-full max-w-[1080px] mx-auto min-h-[65px] rounded-[5px] bg-white border border-slate-200 px-5 py-2.5 flex flex-wrap items-center justify-between gap-4 shadow-xs">
      {/* Search Input (w-[400px], h-[42px], rounded-full, bg-[#F9FAFB], border border-slate-200) */}
      <div className="relative w-full sm:w-[400px] h-[42px]">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search By ID or Name or SKU"
          className="w-full h-full pl-5 pr-11 rounded-full bg-[#F9FAFB] border border-slate-200 text-sm text-[#4D4D4D] placeholder-[#9CA3AF] focus:outline-none focus:border-[#1877F2] transition-colors hover:border-[#1877F2]/70"
        />
        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
          <Search className="w-4 h-4 text-[#4D4D4D]" />
        </div>
      </div>

      {/* Mode Switcher Pills (flex gap-6) */}
      <div className="flex items-center gap-6">
        <button
          type="button"
          onClick={() => onModeChange("all-product")}
          className={`w-[153px] h-[40px] rounded-full text-sm font-semibold transition-all cursor-pointer ${
            activeMode === "all-product"
              ? "bg-[#1877F2] text-white shadow-xs"
              : "bg-white border border-slate-200 text-[#4D4D4D] hover:bg-gray-50"
          }`}
        >
          All Product
        </button>

        <button
          type="button"
          onClick={() => onModeChange("category-base")}
          className={`w-[153px] h-[40px] rounded-full text-sm font-semibold transition-all cursor-pointer ${
            activeMode === "category-base"
              ? "bg-[#1877F2] text-white shadow-xs"
              : "bg-white border border-slate-200 text-[#4D4D4D] hover:bg-gray-50"
          }`}
        >
          Category Base
        </button>
      </div>

      {/* Category Dropdown (w-[230px], h-[42px], rounded-full, bg-[#F9FAFB], border border-slate-200) */}
      <div className="relative w-full sm:w-[230px] h-[42px]">
        <button
          type="button"
          onClick={() => setIsCategoryOpen((prev) => !prev)}
          className="w-full h-full px-5 rounded-full bg-[#F9FAFB] border border-slate-200 text-sm flex items-center justify-between text-[#9CA3AF] focus:outline-none focus:border-[#1877F2] transition-colors cursor-pointer hover:border-[#1877F2]/70"
        >
          <span
            className={`truncate ${
              selectedCategory && selectedCategory !== "All Categories"
                ? "text-[#4D4D4D] font-medium"
                : "text-[#9CA3AF]"
            }`}
          >
            {selectedCategory || "Select Category"}
          </span>
          <ChevronDown className="w-4 h-4 text-[#4D4D4D] shrink-0" />
        </button>

        {isCategoryOpen && (
          <div className="absolute right-0 top-[48px] w-full bg-white border border-slate-200 rounded-[10px] shadow-lg z-30 py-1.5 overflow-hidden">
            {STOCK_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  onCategoryChange(cat);
                  setIsCategoryOpen(false);
                }}
                className={`w-full px-4 py-2 text-left text-xs transition-colors truncate ${
                  selectedCategory === cat
                    ? "bg-[#1877F2]/10 text-[#1877F2] font-semibold"
                    : "text-[#4D4D4D] hover:bg-[#F9FAFB]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
