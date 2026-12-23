"use client";

import React, { useState, useRef, useEffect } from "react";
import { Search, ChevronDown } from "lucide-react";
import { FreeShippingTabId, FreeShippingSortOption } from "@/types/freeShipping";

interface FilterTabBarProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  selectedSort: FreeShippingSortOption;
  onSortChange: (sort: FreeShippingSortOption) => void;
  activeTab: FreeShippingTabId;
  onTabChange: (tab: FreeShippingTabId) => void;
}

const SORT_OPTIONS: Array<{ label: string; value: FreeShippingSortOption }> = [
  { label: "Newest First", value: "newest" },
  { label: "Oldest First", value: "oldest" },
  { label: "Order Value: High to Low", value: "order-value-desc" },
  { label: "Order Value: Low to High", value: "order-value-asc" },
  { label: "Discount: High to Low", value: "discount-desc" },
];

const TABS: Array<{ id: FreeShippingTabId; label: string }> = [
  { id: "time-graph", label: "Time Graph" },
  { id: "all-free-ship", label: "All Free Ship" },
  { id: "only-dhaka", label: "Only Dhaka" },
  { id: "all-bangladesh", label: "Outside Dhaka" }, // Filters orders outside Dhaka City (!isDhaka)
];

export const FilterTabBar: React.FC<FilterTabBarProps> = ({
  searchQuery,
  onSearchChange,
  selectedSort,
  onSortChange,
  activeTab,
  onTabChange,
}) => {
  const [isSortOpen, setIsSortOpen] = useState(false);
  const sortRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (sortRef.current && !sortRef.current.contains(event.target as Node)) {
        setIsSortOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const currentSortLabel =
    SORT_OPTIONS.find((opt) => opt.value === selectedSort)?.label || "Sort By";

  return (
    <div className="w-full bg-white border border-slate-200 rounded-[5px] px-4 py-3 space-y-2.5 shadow-xs">
      {/* Top Filter & Sort Controls Row */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Search Input */}
        <div className="w-full md:flex-1 max-w-[700px] h-[34px] rounded-full bg-[#F9FAFB] border border-slate-300/50 px-5 flex items-center justify-between focus-within:border-[#1877F2] transition-colors">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search By Keyword"
            className="w-full bg-transparent outline-none text-xs md:text-sm text-[#4D4D4D] placeholder:text-[#9CA3AF]"
          />
          <Search size={16} className="text-[#4D4D4D] shrink-0 ml-2" />
        </div>

        {/* Sort Dropdown */}
        <div className="relative w-full md:w-[250px]" ref={sortRef}>
          <button
            type="button"
            onClick={() => setIsSortOpen((prev) => !prev)}
            className="w-full h-[34px] rounded-full bg-[#F9FAFB] border border-slate-300/50 px-5 flex items-center justify-between cursor-pointer hover:border-[#1877F2] transition-colors"
          >
            <span className="text-xs md:text-sm text-[#4D4D4D] font-medium truncate">
              {currentSortLabel}
            </span>
            <ChevronDown
              size={16}
              className={`text-[#4D4D4D] transition-transform duration-200 ${
                isSortOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {isSortOpen && (
            <div className="absolute right-0 mt-1 w-full bg-white border border-slate-200 rounded-[8px] shadow-lg py-1 z-30 animate-in fade-in zoom-in-95 duration-150">
              {SORT_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => {
                    onSortChange(opt.value);
                    setIsSortOpen(false);
                  }}
                  className={`w-full text-left px-4 py-2 text-xs md:text-sm transition-colors cursor-pointer ${
                    selectedSort === opt.value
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

      {/* Bottom 4-Tab Switcher Bar */}
      <div className="w-full bg-[#F9FAFB] rounded-full p-2.5 flex flex-wrap items-center justify-between gap-3">
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onTabChange(tab.id)}
              className={`w-full sm:w-[calc(50%-8px)] lg:w-[225px] h-[32px] rounded-full text-sm font-semibold transition-all cursor-pointer flex items-center justify-center ${
                isActive
                  ? "bg-[#1877F2] text-white border border-slate-300/50 shadow-xs"
                  : "bg-white text-[#4D4D4D] border border-slate-200 hover:border-[#1877F2]"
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
