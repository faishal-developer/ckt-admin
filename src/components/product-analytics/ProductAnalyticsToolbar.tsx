"use client";

import React from "react";
import { Check, SlidersHorizontal, ChevronDown } from "lucide-react";
import { ProductFilterState } from "@/types/productAnalytics";
import { PRODUCT_SORT_OPTIONS } from "@/data/mockProductAnalyticsData";

interface ProductAnalyticsToolbarProps {
  filters: ProductFilterState;
  onFilterChange: (nextFilters: Partial<ProductFilterState>) => void;
  isAllSelected: boolean;
  onToggleSelectAll: () => void;
}

export const ProductAnalyticsToolbar: React.FC<
  ProductAnalyticsToolbarProps
> = ({
  filters,
  onFilterChange,
  isAllSelected,
  onToggleSelectAll,
}) => {
  const currentSortLabel =
    PRODUCT_SORT_OPTIONS.find((s) => s.id === filters.sort)?.label ||
    "Name (A-Z) + Quantity (High-Low)";

  return (
    <div className="w-full max-w-[1341px] mx-auto min-h-[42px] bg-[#F9FAFB] border border-[#9CA3AF] rounded-[5px] px-3 sm:px-4 py-1.5 flex flex-wrap items-center justify-between gap-3 text-xs text-[#4D4D4D] shadow-2xs select-none">
      {/* 1. Left Selection & Sort Context */}
      <div className="flex items-center gap-3">
        {/* Checkbox */}
        <button
          type="button"
          onClick={onToggleSelectAll}
          className={`size-4 rounded-[3px] border flex items-center justify-center transition-colors cursor-pointer ${
            isAllSelected
              ? "bg-[#1877F2] border-[#1877F2] text-white"
              : "bg-white border-[#4D4D4D] hover:border-[#1877F2]"
          }`}
          aria-label="Select all products"
        >
          {isAllSelected && <Check className="size-3 stroke-[3]" />}
        </button>

        <span className="font-semibold text-[#4D4D4D]">Sort by:</span>

        {/* Active Sort Chip */}
        <div className="px-2.5 py-1 rounded-[4px] bg-white border border-[#9CA3AF]/60 font-medium text-[#4D4D4D] flex items-center gap-1.5 shadow-2xs">
          <span>{currentSortLabel}</span>
        </div>
      </div>

      {/* 2. Middle Filter Dimension Chips */}
      <div className="flex flex-wrap items-center gap-2">
        {/* Min / Max View Pill */}
        <button
          type="button"
          onClick={() => {
            const nextMin = filters.minViews ? undefined : 300;
            onFilterChange({ minViews: nextMin });
          }}
          className={`h-[28px] px-2.5 rounded-[4px] border flex items-center gap-1 font-medium transition-colors cursor-pointer ${
            filters.minViews
              ? "bg-[#1877F2] border-[#1877F2] text-white"
              : "bg-white border-[#9CA3AF]/60 text-[#4D4D4D] hover:bg-gray-100"
          }`}
        >
          <SlidersHorizontal className="size-3" />
          <span>Min / Max View</span>
        </button>

        {/* Price Range Pill */}
        <button
          type="button"
          onClick={() => {
            const nextMinPrice = filters.minPrice ? undefined : 500;
            onFilterChange({ minPrice: nextMinPrice });
          }}
          className={`h-[28px] px-2.5 rounded-[4px] border flex items-center gap-1 font-medium transition-colors cursor-pointer ${
            filters.minPrice
              ? "bg-[#1877F2] border-[#1877F2] text-white"
              : "bg-white border-[#9CA3AF]/60 text-[#4D4D4D] hover:bg-gray-100"
          }`}
        >
          <span>Price Range</span>
          <ChevronDown className="size-3 text-[#4D4D4D]" />
        </button>

        {/* Category + Subcategory Pill */}
        <div className="h-[28px] px-2.5 rounded-[4px] bg-white border border-[#9CA3AF]/60 flex items-center gap-1 font-medium text-[#4D4D4D]">
          <span>Category + Subcategory</span>
        </div>
      </div>

      {/* 3. Right Status Toggles */}
      <div className="flex items-center gap-2">
        {/* Out-of-Stock Toggle */}
        <button
          type="button"
          onClick={() =>
            onFilterChange({ outOfStockOnly: !filters.outOfStockOnly })
          }
          className={`h-[28px] px-2.5 rounded-[4px] border flex items-center gap-1 font-medium transition-colors cursor-pointer ${
            filters.outOfStockOnly
              ? "bg-[#FF3300] border-[#FF3300] text-white"
              : "bg-white border-[#9CA3AF]/60 text-[#4D4D4D] hover:bg-gray-100"
          }`}
        >
          <span>Out-of-Stock</span>
        </button>

        {/* Active Only Toggle */}
        <button
          type="button"
          onClick={() => onFilterChange({ activeOnly: !filters.activeOnly })}
          className={`h-[28px] px-2.5 rounded-[4px] border flex items-center gap-1 font-medium transition-colors cursor-pointer ${
            filters.activeOnly
              ? "bg-[#25D366] border-[#25D366] text-white"
              : "bg-white border-[#9CA3AF]/60 text-[#4D4D4D] hover:bg-gray-100"
          }`}
        >
          <span>Active Only</span>
        </button>
      </div>
    </div>
  );
};
