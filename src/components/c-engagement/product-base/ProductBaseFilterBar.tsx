"use client";

import React, { useState, useRef, useEffect } from "react";
import { Search, ChevronDown } from "lucide-react";
import { EngagementSubTab, ProductSortOptionId } from "./types";
import { ENGAGEMENT_SUB_TABS, SORT_OPTIONS } from "./mockData";

interface ProductBaseFilterBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedSort: ProductSortOptionId;
  onSortChange: (sort: ProductSortOptionId) => void;
  activeSubTab: EngagementSubTab;
  onSubTabChange: (tab: EngagementSubTab) => void;
}

export const ProductBaseFilterBar: React.FC<ProductBaseFilterBarProps> = ({
  searchQuery,
  onSearchChange,
  selectedSort,
  onSortChange,
  activeSubTab,
  onSubTabChange,
}) => {
  const [isSortOpen, setIsSortOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsSortOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const currentSort = SORT_OPTIONS.find((s) => s.id === selectedSort);

  return (
    <div className="w-full max-w-[1080px] bg-white border border-slate-200 rounded-[5px] p-5 shadow-xs">
      {/* Row 1 — Search & Sort Controls */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Left Keyword Search Input */}
        <div className="w-full md:w-[700px] flex-1 h-[40px] rounded-full bg-[#F9FAFB] border border-slate-200 px-4 flex items-center justify-between focus-within:border-[#1877F2] transition-colors hover:border-[#1877F2]/70">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search By Keyword"
            className="w-full bg-transparent outline-none text-[13px] text-[#4D4D4D] placeholder:text-[#BFBFBF]"
          />
          <Search size={18} className="text-[#4D4D4D] shrink-0 ml-2" />
        </div>

        {/* Right Sort Dropdown */}
        <div className="relative w-full md:w-[250px]" ref={dropdownRef}>
          <button
            type="button"
            onClick={() => setIsSortOpen((prev) => !prev)}
            className="w-full h-[40px] rounded-full bg-[#F9FAFB] border border-slate-200 px-5 flex items-center justify-between cursor-pointer hover:border-[#1877F2] transition-colors"
          >
            <span className="text-[13px] text-[#4D4D4D] font-medium truncate">
              {currentSort && currentSort.id !== "default" ? (
                currentSort.label
              ) : (
                <span className="text-[#BFBFBF]">Sort By</span>
              )}
            </span>
            <ChevronDown
              size={18}
              className={`text-[#4D4D4D] shrink-0 transition-transform duration-200 ${
                isSortOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {isSortOpen && (
            <div className="absolute right-0 mt-1 w-full bg-white border border-slate-200 rounded-[8px] shadow-lg py-1 z-30 animate-in fade-in zoom-in-95 duration-150">
              {SORT_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    onSortChange(opt.id);
                    setIsSortOpen(false);
                  }}
                  className={`w-full text-left px-4 py-2 text-[13px] transition-colors ${
                    selectedSort === opt.id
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

      {/* Row 2 — Engagement Sub-Tab Pill Bar */}
      <div className="mt-5 w-full max-w-[1060px] mx-auto h-[65px] bg-[#F9FAFB] rounded-full px-[10px] flex items-center gap-[10px] overflow-x-auto scrollbar-none">
        {ENGAGEMENT_SUB_TABS.map((tab) => {
          const isActive = activeSubTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSubTabChange(tab.id)}
              className={`w-[140px] h-[45px] rounded-full text-[13px] font-medium transition-colors flex items-center justify-center shrink-0 cursor-pointer ${
                isActive
                  ? "bg-[#1877F2] text-white border border-slate-200 shadow-xs"
                  : "bg-white text-[#4D4D4D] border border-slate-200 hover:bg-gray-50"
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
