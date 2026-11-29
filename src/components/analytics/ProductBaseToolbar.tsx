"use client";

import React, { useState, useRef, useEffect } from "react";
import { Search, ChevronDown } from "lucide-react";
import {
  ProductBaseSubTabId,
  ProductBaseSortOptionId,
} from "@/types/product-analytics";
import {
  PRODUCT_BASE_SUB_TABS,
  PRODUCT_BASE_SORT_OPTIONS,
} from "@/data/mock-product-analytics";

interface ProductBaseToolbarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  activeSubTab: ProductBaseSubTabId;
  onSubTabChange: (tabId: ProductBaseSubTabId) => void;
  sortOption: ProductBaseSortOptionId;
  onSortChange: (option: ProductBaseSortOptionId) => void;
}

export const ProductBaseToolbar: React.FC<ProductBaseToolbarProps> = ({
  searchQuery,
  onSearchChange,
  activeSubTab,
  onSubTabChange,
  sortOption,
  onSortChange,
}) => {
  const [isSortOpen, setIsSortOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setIsSortOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const currentSortLabel =
    PRODUCT_BASE_SORT_OPTIONS.find((opt) => opt.id === sortOption)?.label ??
    "Sort By";

  return (
    <div className="w-full max-w-[1080px] mx-auto bg-white border border-[#9CA3AF] rounded-[5px] p-5 space-y-5">
      {/* Top Row (Search + Sort) */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        {/* Keyword Search Input */}
        <div className="w-full max-w-[700px] h-[40px] rounded-full bg-[#F9FAFB] border-[0.5px] border-[#9CA3AF] px-4 flex items-center justify-between">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search By Keyword"
            className="w-full bg-transparent border-none outline-hidden text-sm font-medium text-[#4D4D4D] placeholder:text-[#9CA3AF]"
          />
          <Search className="w-[18px] h-[18px] text-[#4D4D4D] shrink-0 ml-2" />
        </div>

        {/* Sort Dropdown */}
        <div ref={dropdownRef} className="relative w-full sm:w-[250px]">
          <button
            type="button"
            onClick={() => setIsSortOpen((prev) => !prev)}
            className="w-full h-[40px] rounded-full bg-[#F9FAFB] border-[0.5px] border-[#9CA3AF] px-5 flex items-center justify-between cursor-pointer"
          >
            <span className="text-sm font-medium text-[#9CA3AF] truncate">
              {sortOption === "default" ? "Sort By" : `Sort: ${currentSortLabel}`}
            </span>
            <ChevronDown className="w-[18px] h-[18px] text-[#4D4D4D] shrink-0" />
          </button>

          {isSortOpen && (
            <div className="absolute top-[46px] right-0 w-full bg-white border border-[#9CA3AF] rounded-[8px] shadow-lg py-1.5 z-30">
              {PRODUCT_BASE_SORT_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    onSortChange(opt.id);
                    setIsSortOpen(false);
                  }}
                  className={`w-full text-left px-4 py-2 text-sm font-medium transition-colors ${
                    sortOption === opt.id
                      ? "bg-[#1877F2]/10 text-[#1877F2] font-semibold"
                      : "text-[#4D4D4D] hover:bg-[#F9FAFB]"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Bottom Row (Sub-Tab Filter Pill Bar) */}
      <div className="w-full h-[65px] rounded-full bg-[#F9FAFB] px-5 flex items-center justify-between gap-3 overflow-x-auto scrollbar-none">
        {PRODUCT_BASE_SUB_TABS.map((tab) => {
          const isActive = activeSubTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSubTabChange(tab.id)}
              className={`min-w-[150px] h-[45px] rounded-full text-sm font-semibold transition-all flex items-center justify-center shrink-0 cursor-pointer ${
                isActive
                  ? "bg-[#1877F2] text-white border-[0.5px] border-[#9CA3AF]"
                  : "bg-white text-[#4D4D4D] border-[0.5px] border-[#9CA3AF] hover:shadow-[0_0_2px_#666666]"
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
