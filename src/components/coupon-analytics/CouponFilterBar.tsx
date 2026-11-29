"use client";

import React, { useState, useRef, useEffect } from "react";
import { Search, ChevronDown, Plus } from "lucide-react";
import { CouponTabId, CouponSortOption } from "@/types/couponAnalytics";

interface CouponFilterBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedSort: CouponSortOption;
  onSortChange: (sort: CouponSortOption) => void;
  activeTab: CouponTabId;
  onTabChange: (tab: CouponTabId) => void;
  onOpenAddCoupon?: () => void;
}

const SORT_OPTIONS: Array<{ label: string; value: CouponSortOption }> = [
  { label: "Highest Usage", value: "highest-usage" },
  { label: "Lowest Usage", value: "lowest-usage" },
  { label: "Discount Value", value: "discount-value" },
  { label: "Redemption Count", value: "redemption-count" },
];

export const CouponFilterBar: React.FC<CouponFilterBarProps> = ({
  searchQuery,
  onSearchChange,
  selectedSort,
  onSortChange,
  activeTab,
  onTabChange,
  onOpenAddCoupon,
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
    SORT_OPTIONS.find((opt) => opt.value === selectedSort)?.label || "Short By";

  return (
    <div className="w-full max-w-[1080px] mx-auto min-h-[155px] rounded-[5px] bg-white border border-[#9CA3AF] p-[10px] shadow-xs">
      {/* Top Controls Row */}
      <div className="px-[10px] pt-[10px] flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Keyword Search Pill */}
        <div className="w-full md:flex-1 h-[40px] rounded-full bg-[#F9FAFB] border border-[#9CA3AF] px-4 flex items-center justify-between focus-within:border-[#1877F2] transition-colors">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search By Keyword"
            className="w-full bg-transparent outline-none text-[13px] text-[#4D4D4D] placeholder:text-[#9CA3AF]"
          />
          <Search size={16} className="text-[#4D4D4D] shrink-0 ml-2" />
        </div>

        {/* Sort Dropdown Pill */}
        <div className="relative w-full md:w-[220px]" ref={sortRef}>
          <button
            type="button"
            onClick={() => setIsSortOpen((prev) => !prev)}
            className="w-full h-[40px] rounded-full bg-[#F9FAFB] border border-[#9CA3AF] px-5 flex items-center justify-between cursor-pointer hover:border-[#1877F2] transition-colors"
          >
            <span className="text-[13px] text-[#4D4D4D] font-medium truncate">
              {currentSortLabel === "Short By" ? (
                <span className="text-[#9CA3AF]">Short By</span>
              ) : (
                currentSortLabel
              )}
            </span>
            <ChevronDown
              size={16}
              className={`text-[#4D4D4D] transition-transform duration-200 ${
                isSortOpen ? "rotate-180" : ""
              }`}
              strokeWidth={2}
            />
          </button>

          {isSortOpen && (
            <div className="absolute right-0 mt-1 w-full bg-white border border-[#9CA3AF] rounded-[8px] shadow-lg py-1 z-30 animate-in fade-in zoom-in-95 duration-150">
              {SORT_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => {
                    onSortChange(opt.value);
                    setIsSortOpen(false);
                  }}
                  className={`w-full text-left px-4 py-2 text-[13px] transition-colors ${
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

        {/* Primary Action Button: + Add Coupon */}
        {onOpenAddCoupon && (
          <button
            type="button"
            onClick={onOpenAddCoupon}
            className="w-full md:w-auto h-[40px] px-5 rounded-full bg-[#1877F2] hover:bg-[#166fe5] text-white text-[13px] font-semibold flex items-center justify-center gap-2 shadow-xs transition-colors shrink-0 cursor-pointer"
          >
            <Plus size={16} className="text-white" />
            <span>Add Coupon</span>
          </button>
        )}
      </div>

      {/* Bottom View Switcher Sub-bar */}
      <div className="mt-[20px] w-full max-w-[1060px] mx-auto min-h-[65px] rounded-full bg-[#F9FAFB] px-4 md:px-[61px] flex flex-wrap md:flex-nowrap items-center justify-between gap-3 py-2">
        {/* Tab 1 - Bar Graph */}
        <button
          type="button"
          onClick={() => onTabChange("bar-graph")}
          className={`w-full md:w-[249.5px] h-[44.5px] rounded-full text-[14px] font-semibold flex items-center justify-center transition-all cursor-pointer ${
            activeTab === "bar-graph"
              ? "bg-[#1877F2] border-[0.5px] border-[#4D4D4D] text-white shadow-xs"
              : "bg-white border-[0.5px] border-[#9CA3AF] text-[#4D4D4D] hover:border-[#1877F2]"
          }`}
        >
          Bar Graph
        </button>

        {/* Tab 2 - Details */}
        <button
          type="button"
          onClick={() => onTabChange("details")}
          className={`w-full md:w-[249.5px] h-[44.5px] rounded-full text-[14px] font-semibold flex items-center justify-center transition-all cursor-pointer ${
            activeTab === "details"
              ? "bg-[#1877F2] border-[0.5px] border-[#4D4D4D] text-white shadow-xs"
              : "bg-white border-[0.5px] border-[#9CA3AF] text-[#4D4D4D] hover:border-[#1877F2]"
          }`}
        >
          Details
        </button>

        {/* Tab 3 - Summary */}
        <button
          type="button"
          onClick={() => onTabChange("summary")}
          className={`w-full md:w-[249.5px] h-[44.5px] rounded-full text-[14px] font-semibold flex items-center justify-center transition-all cursor-pointer ${
            activeTab === "summary"
              ? "bg-[#1877F2] border-[0.5px] border-[#4D4D4D] text-white shadow-xs"
              : "bg-white border-[0.5px] border-[#9CA3AF] text-[#4D4D4D] hover:border-[#1877F2]"
          }`}
        >
          Summary
        </button>
      </div>
    </div>
  );
};
