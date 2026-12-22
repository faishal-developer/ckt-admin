"use client";

import React, { useState, useRef, useEffect } from "react";
import { Search, ChevronDown, Check } from "lucide-react";
import { PackageTabId, PackageSortOption } from "./types";

interface PackageDiscountFilterBarProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  activeTab: PackageTabId;
  onTabChange: (tab: PackageTabId) => void;
  sortBy: PackageSortOption;
  onSortChange: (sort: PackageSortOption) => void;
}

const TABS: Array<{ id: PackageTabId; label: string }> = [
  { id: "all-summary", label: "All Package Summary" },
  { id: "details", label: "Package Details" },
  { id: "high-performance", label: "High Performance" },
  { id: "low-performance", label: "Low Performance" },
];

const SORT_OPTIONS: Array<{ value: PackageSortOption; label: string }> = [
  { value: "default", label: "Default Order" },
  { value: "highest-order", label: "Highest Order" },
  { value: "lowest-order", label: "Lowest Order" },
  { value: "highest-value", label: "Highest Product Value" },
  { value: "highest-discount", label: "Highest Discount" },
  { value: "bundle-size", label: "Bundle Size" },
];

export const PackageDiscountFilterBar: React.FC<PackageDiscountFilterBarProps> = ({
  searchQuery,
  onSearchChange,
  activeTab,
  onTabChange,
  sortBy,
  onSortChange,
}) => {
  const [isSortOpen, setIsSortOpen] = useState(false);
  const sortRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (sortRef.current && !sortRef.current.contains(e.target as Node)) {
        setIsSortOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const activeSortLabel =
    SORT_OPTIONS.find((s) => s.value === sortBy)?.label || "Default Order";

  return (
    <div className="w-full max-w-[1080px] mx-auto min-h-[155px] rounded-[5px] bg-white border border-slate-200 p-[10px] mt-[44px] shadow-sm flex flex-col justify-between">
      {/* Top Controls Row */}
      <div className="px-[10px] pt-[10px] flex flex-wrap items-center justify-between gap-4">
        {/* Keyword Search Pill (w-[700px], h-[40px]) */}
        <div className="w-full lg:w-[700px] h-[40px] rounded-full bg-[#F9FAFB] border border-slate-200 px-5 flex items-center justify-between hover:border-[#1877F2]/70 transition-colors focus-within:border-[#1877F2]">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search By Keyword"
            className="w-full bg-transparent text-[13px] text-[#4D4D4D] placeholder-[#9CA3AF] focus:outline-none pr-3 font-medium"
          />
          <Search className="w-4 h-4 text-[#4D4D4D] shrink-0" />
        </div>

        {/* Sort Dropdown Pill (w-[250px], h-[40px]) */}
        <div className="relative w-full lg:w-[250px]" ref={sortRef}>
          <button
            type="button"
            onClick={() => setIsSortOpen((prev) => !prev)}
            className="w-full h-[40px] rounded-full bg-[#F9FAFB] border border-slate-200 px-5 flex items-center justify-between text-[13px] hover:border-[#1877F2] transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-1.5 truncate">
              <span className="text-[#9CA3AF] font-medium">Short By:</span>
              <span className="text-[#4D4D4D] font-semibold truncate">
                {activeSortLabel}
              </span>
            </div>
            <ChevronDown
              className={`w-4 h-4 text-[#4D4D4D] shrink-0 transition-transform duration-200 ${
                isSortOpen ? "rotate-180" : ""
              }`}
              strokeWidth={2}
            />
          </button>

          {isSortOpen && (
            <div className="absolute right-0 top-full mt-1.5 w-60 bg-white border border-[#E2E8F0] rounded-[8px] shadow-lg py-1 z-30 animate-in fade-in-50 duration-150">
              {SORT_OPTIONS.map((opt) => {
                const isSelected = opt.value === sortBy;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => {
                      onSortChange(opt.value);
                      setIsSortOpen(false);
                    }}
                    className={`w-full px-4 py-2 text-left text-xs sm:text-sm flex items-center justify-between transition-colors ${
                      isSelected
                        ? "bg-[#DBE5FF]/40 text-[#1877F2] font-bold"
                        : "text-[#4D4D4D] hover:bg-slate-50 font-medium"
                    }`}
                  >
                    <span>{opt.label}</span>
                    {isSelected && <Check className="w-4 h-4 text-[#1877F2]" />}
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Bottom 4-Tab Pill Container (mt-[20px], w-[1060px], h-[65px]) */}
      <div className="mt-[20px] w-full max-w-[1060px] mx-auto min-h-[65px] rounded-full bg-[#F9FAFB] px-[17px] py-2 flex flex-wrap items-center justify-between gap-2">
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onTabChange(tab.id)}
              className={`w-full sm:w-[200px] h-[45px] rounded-full text-[13px] font-semibold flex items-center justify-center transition-all cursor-pointer ${
                isActive
                  ? "bg-[#1877F2] border border-slate-200 text-white shadow-xs"
                  : "bg-white border border-slate-200 text-[#4D4D4D] hover:bg-slate-50"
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
