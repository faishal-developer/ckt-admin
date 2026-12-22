"use client";

import React from "react";
import { Search, ChevronDown } from "lucide-react";
import { ComboCategory, ComboFilterTab, ComboSortOption } from "./types";

interface ComboFilterBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  categories: ComboCategory[];
  selectedCategoryId: string;
  onCategoryChange: (categoryId: string) => void;
  sortBy: ComboSortOption;
  onSortChange: (sort: ComboSortOption) => void;
  activeTab: ComboFilterTab;
  onTabChange: (tab: ComboFilterTab) => void;
  tabCounts: Record<ComboFilterTab, number>;
}

const TABS: { id: ComboFilterTab; label: string }[] = [
  { id: "ALL", label: "All" },
  { id: "ACTIVE", label: "Active" },
  { id: "IN_ACTIVE", label: "In-Active" },
  { id: "DRAFT", label: "Draft" },
  { id: "DELETED", label: "Deleted" },
];

export const ComboFilterBar: React.FC<ComboFilterBarProps> = ({
  searchQuery,
  onSearchChange,
  categories,
  selectedCategoryId,
  onCategoryChange,
  sortBy,
  onSortChange,
  activeTab,
  onTabChange,
  tabCounts,
}) => {
  return (
    <div className="w-full bg-white border border-[#E2E8F0] rounded-[6px] p-4 md:p-5 shadow-2xs flex flex-col gap-4">
      {/* Top Row: Search Pill + Dropdowns */}
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
        {/* Search input pill */}
        <div className="relative w-full lg:w-[494px]">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search Combo by Name, SKU, ID..."
            className="w-full h-10 pl-4 pr-10 rounded-full bg-[#F9FAFB] border border-slate-200 text-sm text-[#4D4D4D] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#1877F2] focus:bg-white transition-all shadow-2xs hover:border-[#1877F2]/70"
          />
          <div className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#9CA3AF] pointer-events-none">
            <Search className="w-4 h-4" />
          </div>
        </div>

        {/* Filters & Sort */}
        <div className="flex items-center gap-3 flex-wrap">
          {/* Category Dropdown */}
          <div className="relative">
            <select
              value={selectedCategoryId}
              onChange={(e) => onCategoryChange(e.target.value)}
              className="appearance-none h-10 pl-3.5 pr-8 rounded-[5px] bg-[#F9FAFB] border border-slate-200 text-xs font-semibold text-[#4D4D4D] focus:outline-none focus:border-[#1877F2] cursor-pointer"
            >
              <option value="ALL">All Categories</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name} ({cat.comboCount})
                </option>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 text-[#9CA3AF] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          {/* Sort By Dropdown */}
          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as ComboSortOption)}
              className="appearance-none h-10 pl-3.5 pr-8 rounded-[5px] bg-[#F9FAFB] border border-slate-200 text-xs font-semibold text-[#4D4D4D] focus:outline-none focus:border-[#1877F2] cursor-pointer"
            >
              <option value="newest">Sort By: Newest First</option>
              <option value="oldest">Sort By: Oldest First</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="stock_desc">Stock: High to Low</option>
              <option value="stock_asc">Stock: Low to High</option>
              <option value="most_ordered">Most Invoiced / Ordered</option>
            </select>
            <ChevronDown className="w-4 h-4 text-[#9CA3AF] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Bottom Row: 5 Status Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-1 scrollbar-none border-t border-[#E2E8F0]">
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          const count = tabCounts[tab.id] ?? 0;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onTabChange(tab.id)}
              className={`h-8 px-4 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer shrink-0 ${
                isActive
                  ? "bg-[#1877F2] text-white shadow-2xs"
                  : "bg-[#F1F4F7] text-[#4D4D4D] hover:bg-[#E2EDF4] hover:text-[#1877F2]"
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`text-[10px] px-1.5 py-0.2 rounded-full font-bold ${
                  isActive
                    ? "bg-white/20 text-white"
                    : "bg-white text-[#64748B] border border-[#E2E8F0]"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
