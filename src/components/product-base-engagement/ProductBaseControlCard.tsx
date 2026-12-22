"use client";

import React, { useState } from "react";
import { Search, ChevronDown } from "lucide-react";
import {
  ProductBaseEngagementTabId,
  ProductBaseSortOptionId,
} from "@/types/productBaseEngagement";
import {
  PRODUCT_BASE_ENGAGEMENT_TABS,
  PRODUCT_BASE_SORT_OPTIONS,
} from "@/data/mockProductBaseEngagement";

interface ProductBaseControlCardProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  activeTab: ProductBaseEngagementTabId;
  onTabChange: (tabId: ProductBaseEngagementTabId) => void;
  sortOption: ProductBaseSortOptionId;
  onSortChange: (sortId: ProductBaseSortOptionId) => void;
}

export const ProductBaseControlCard: React.FC<ProductBaseControlCardProps> = ({
  searchQuery,
  onSearchChange,
  activeTab,
  onTabChange,
  sortOption,
  onSortChange,
}) => {
  const [isSortOpen, setIsSortOpen] = useState(false);

  const currentSortLabel =
    PRODUCT_BASE_SORT_OPTIONS.find((s) => s.id === sortOption)?.label ||
    "Short By";

  return (
    <div className="w-full max-w-[1080px] mx-auto bg-white rounded-[5px] border border-slate-200 p-4 sm:p-5 space-y-4 shadow-xs">
      {/* Top Row: Search & Sort Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
        {/* Left Search Input (w-[700px], h-[40px], rounded-full, bg-[#F9FAFB], border border-slate-200) */}
        <div className="relative w-full sm:w-[700px] h-[40px]">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search By Keyword"
            className="w-full h-full pl-5 pr-11 rounded-full bg-[#F9FAFB] border border-slate-200 text-sm text-[#4D4D4D] placeholder-[#BFBFBF] focus:outline-none focus:border-[#1877F2] transition-colors hover:border-[#1877F2]/70"
          />
          <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
            <Search className="w-4 h-4 text-[#4D4D4D]" />
          </div>
        </div>

        {/* Right Sort Dropdown (w-[250px], h-[40px], rounded-full, bg-[#F9FAFB], border border-slate-200) */}
        <div className="relative w-full sm:w-[250px] h-[40px]">
          <button
            type="button"
            onClick={() => setIsSortOpen((prev) => !prev)}
            className="w-full h-full px-5 rounded-full bg-[#F9FAFB] border border-slate-200 text-sm flex items-center justify-between text-[#BFBFBF] focus:outline-none focus:border-[#1877F2] transition-colors hover:border-[#1877F2]/70"
          >
            <span
              className={
                sortOption !== "default"
                  ? "text-[#4D4D4D] font-medium"
                  : "text-[#BFBFBF]"
              }
            >
              {currentSortLabel}
            </span>
            <ChevronDown className="w-4 h-4 text-[#4D4D4D] shrink-0" />
          </button>

          {isSortOpen && (
            <div className="absolute right-0 top-[45px] w-full bg-white border border-slate-200 rounded-[10px] shadow-lg z-30 py-1.5 overflow-hidden">
              {PRODUCT_BASE_SORT_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    onSortChange(opt.id);
                    setIsSortOpen(false);
                  }}
                  className={`w-full px-4 py-2 text-left text-xs transition-colors ${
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

      {/* Bottom Row: Category Filter Pill Bar */}
      {/* Enclosed inside full-width pill container (h-[65px], rounded-[32.5px], bg-[#F9FAFB], p-2.5) */}
      <div className="w-full h-[65px] rounded-[32.5px] bg-[#F9FAFB] p-2.5 overflow-x-auto scrollbar-none flex items-center">
        <div className="flex items-center gap-2.5 min-w-max mx-auto">
          {PRODUCT_BASE_ENGAGEMENT_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onTabChange(tab.id)}
                className={`w-[140px] h-[45px] rounded-full border border-slate-200 text-[13px] transition-all flex items-center justify-center shrink-0 cursor-pointer ${
                  isActive
                    ? "bg-[#1877F2] text-white font-semibold shadow-xs border-[#1877F2]"
                    : "bg-white text-[#4D4D4D] hover:bg-gray-50"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
