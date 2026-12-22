"use client";

import React from "react";
import { Search, ChevronDown, Download, X } from "lucide-react";
import { ProductSortOption } from "./types";
import { CATEGORIES_LIST } from "./mockData";

interface ProductFilterBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  selectedSort: ProductSortOption;
  onSortChange: (sort: ProductSortOption) => void;
  onExportClick: () => void;
}

export const ProductFilterBar: React.FC<ProductFilterBarProps> = ({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  selectedSort,
  onSortChange,
  onExportClick,
}) => {
  return (
    <div className="w-full flex flex-col md:flex-row items-center gap-2.5 sm:gap-3">
      {/* 1. Search Input (fluid flex-1) */}
      <div className="relative w-full md:w-auto md:flex-1 min-w-0">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search By Name, SKU, ID, Keyword..."
          className="w-full h-10 rounded-full bg-[#F9FAFB] border border-slate-200 pl-4 pr-10 text-xs sm:text-sm text-[#4D4D4D] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#1877F2] focus:ring-1 focus:ring-[#1877F2] transition-all hover:border-[#1877F2]/70"
        />
        {searchQuery ? (
          <button
            type="button"
            onClick={() => onSearchChange("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
            title="Clear search"
          >
            <X className="w-4 h-4" />
          </button>
        ) : (
          <Search className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#4D4D4D] pointer-events-none" />
        )}
      </div>

      {/* 2. Category Dropdown (200px) */}
      <div className="relative w-full md:w-[200px] shrink-0">
        <select
          value={selectedCategory}
          onChange={(e) => onCategoryChange(e.target.value)}
          className="w-full h-10 appearance-none rounded-full bg-[#F9FAFB] border border-slate-200 px-4 pr-9 text-xs sm:text-sm font-medium text-[#4D4D4D] focus:outline-none focus:border-[#1877F2] focus:ring-1 focus:ring-[#1877F2] cursor-pointer transition-all truncate hover:border-[#1877F2]/70"
        >
          {CATEGORIES_LIST.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
        <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#4D4D4D] pointer-events-none" />
      </div>

      {/* 3. Sort Dropdown (200px) */}
      <div className="relative w-full md:w-[200px] shrink-0">
        <select
          value={selectedSort}
          onChange={(e) => onSortChange(e.target.value as ProductSortOption)}
          className="w-full h-10 appearance-none rounded-full bg-[#F9FAFB] border border-slate-200 px-4 pr-9 text-xs sm:text-sm font-medium text-[#4D4D4D] focus:outline-none focus:border-[#1877F2] focus:ring-1 focus:ring-[#1877F2] cursor-pointer transition-all hover:border-[#1877F2]/70"
        >
          <option value="recently_added">Recently Added</option>
          <option value="oldest">Oldest Added</option>
          <option value="price_asc">Price: Low to High</option>
          <option value="price_desc">Price: High to Low</option>
          <option value="stock_asc">Low Stock First</option>
          <option value="best_selling">Best Selling</option>
        </select>
        <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#4D4D4D] pointer-events-none" />
      </div>

      {/* 4. Export Button (100px) */}
      <button
        type="button"
        onClick={onExportClick}
        className="w-full md:w-[100px] h-10 shrink-0 rounded-full bg-white border border-slate-200 text-xs font-semibold text-[#4D4D4D] hover:bg-gray-50 hover:text-[#1877F2] hover:border-[#1877F2] transition-colors flex items-center justify-center gap-1.5 shadow-xs cursor-pointer"
        title="Export filtered products to CSV"
      >
        <Download className="w-3.5 h-3.5 text-[#1877F2]" />
        <span>Export</span>
      </button>
    </div>
  );
};
