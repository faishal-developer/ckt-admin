"use client";

import React, { useState } from "react";
import { Search, ChevronDown } from "lucide-react";
import { SearchPillTabId } from "@/types/searchAnalytics";
import { MOCK_SORT_OPTIONS } from "@/data/mockSearchAnalyticsData";
import { KEYWORD_SORT_OPTIONS } from "@/data/mockKeywordLogData";

interface SearchAnalyticsToolbarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  activeTab: SearchPillTabId;
  onTabChange: (tab: SearchPillTabId) => void;
  activeSort: string;
  onSortChange: (sortId: string) => void;
}

const TABS: Array<{ id: SearchPillTabId; label: string }> = [
  { id: "time-graph", label: "Time Graph" },
  { id: "all-keyword", label: "All Keyword" },
  { id: "summary", label: "Summary" },
  { id: "user-summary", label: "User Summary" },
  { id: "top-match", label: "Top Match" },
  { id: "top-not-match", label: "Top Not Match" },
];

export const SearchAnalyticsToolbar: React.FC<SearchAnalyticsToolbarProps> = ({
  searchQuery,
  onSearchChange,
  activeTab,
  onTabChange,
  activeSort,
  onSortChange,
}) => {
  const [isSortOpen, setIsSortOpen] = useState(false);

  const currentSortOptions =
    activeTab === "all-keyword" ? KEYWORD_SORT_OPTIONS : MOCK_SORT_OPTIONS;

  const selectedSortLabel =
    currentSortOptions.find((s) => s.id === activeSort)?.label ||
    (activeTab === "all-keyword" ? "Latest Search" : "Sort By");

  return (
    <div className="w-full min-h-[155px] bg-white rounded-[5px] border border-[#9CA3AF] p-4 flex flex-col justify-between shadow-xs">
      {/* 1. Top Search & Sort Row */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        {/* Search Input */}
        <div className="flex-1 min-w-[280px] max-w-[700px] h-[40px] rounded-full bg-[#F9FAFB] border-[0.5px] border-[#9CA3AF] px-4 flex items-center justify-between gap-2 shadow-2xs">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search By Keyword"
            className="w-full bg-transparent text-sm text-[#4D4D4D] placeholder:text-[#9CA3AF] outline-none"
          />
          <Search className="size-4 text-[#4D4D4D] shrink-0" />
        </div>

        {/* Sort Dropdown */}
        <div className="relative w-full sm:w-[250px]">
          <button
            type="button"
            onClick={() => setIsSortOpen(!isSortOpen)}
            className="w-full h-[40px] rounded-full bg-[#F9FAFB] border-[0.5px] border-[#9CA3AF] px-5 flex items-center justify-between gap-2 shadow-2xs cursor-pointer hover:bg-gray-50"
          >
            <span className="text-sm text-[#4D4D4D] truncate font-medium">
              {selectedSortLabel}
            </span>
            <ChevronDown
              className={`size-4 text-[#4D4D4D] transition-transform ${
                isSortOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {isSortOpen && (
            <div className="absolute top-full right-0 mt-1.5 w-full bg-white rounded-[8px] border border-[#9CA3AF] shadow-lg z-30 py-1 overflow-hidden">
              {currentSortOptions.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    onSortChange(opt.id);
                    setIsSortOpen(false);
                  }}
                  className={`w-full text-left px-4 py-2 text-xs transition-colors ${
                    opt.id === activeSort
                      ? "bg-[#1877F2] text-white font-semibold"
                      : "text-[#4D4D4D] hover:bg-gray-100"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* 2. Bottom Pill Navigation Bar */}
      <div className="mt-5 w-full h-[65px] rounded-[32.5px] bg-[#F9FAFB] px-3 flex items-center justify-between gap-2.5 overflow-x-auto shadow-2xs">
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onTabChange(tab.id)}
              className={`w-[150px] h-[45px] rounded-full border-[0.5px] border-[#9CA3AF] text-xs font-semibold shrink-0 transition-all cursor-pointer flex items-center justify-center ${
                isActive
                  ? "bg-[#1877F2] text-white border-[#1877F2] shadow-xs"
                  : "bg-white text-[#4D4D4D] hover:bg-gray-50"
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
