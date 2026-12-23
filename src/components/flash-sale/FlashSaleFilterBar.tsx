"use client";

import React, { useState, useRef, useEffect } from "react";
import { Search, ChevronDown, Check, Plus } from "lucide-react";
import { ViewMode, SortOption } from "./types";

interface FlashSaleFilterBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  onOpenCreateModal?: () => void;
}

const SORT_OPTIONS: Array<{ value: SortOption; label: string }> = [
  { value: "newest", label: "Newest First" },
  { value: "oldest", label: "Oldest First" },
  { value: "highest-order", label: "Highest Order" },
  { value: "highest-value", label: "Highest Product Value" },
  { value: "status", label: "Status" },
];

export const FlashSaleFilterBar: React.FC<FlashSaleFilterBarProps> = ({
  searchQuery,
  onSearchChange,
  viewMode,
  onViewModeChange,
  sortBy,
  onSortChange,
  onOpenCreateModal,
}) => {
  const [isSortOpen, setIsSortOpen] = useState(false);
  const sortRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (sortRef.current && !sortRef.current.contains(event.target as Node)) {
        setIsSortOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const activeSortLabel =
    SORT_OPTIONS.find((opt) => opt.value === sortBy)?.label || "Newest First";

  return (
    <div className="mt-4 space-y-2.5">
      {/* Primary CTA placed outside top-right of the filter bar */}
      {onOpenCreateModal && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={onOpenCreateModal}
            className="h-[38px] px-5 rounded-full bg-[#1877F2] hover:bg-[#166fe5] text-white text-sm font-bold flex items-center justify-center gap-2 shadow-sm transition-colors shrink-0 cursor-pointer"
          >
            <Plus className="w-4 h-4 text-white" />
            <span>Create Flash Sale</span>
          </button>
        </div>
      )}

      <div className="bg-white border border-slate-200 rounded-[5px] px-5 py-2.5 flex flex-wrap items-center justify-between gap-4 shadow-sm">
      {/* 1. Search Pill Input (Left) */}
      <div className="relative w-full sm:w-[380px]">
        <div className="w-full h-[42px] rounded-full bg-[#F9FAFB] border border-slate-200 px-5 flex items-center justify-between hover:border-[#1877F2]/70 transition-colors focus-within:border-[#1877F2]">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search By Code or Name"
            className="w-full bg-transparent text-sm text-[#4D4D4D] placeholder-[#9CA3AF] focus:outline-none pr-2 font-medium"
          />
          <Search className="w-4 h-4 text-[#4D4D4D] shrink-0" />
        </div>
      </div>

      {/* 2. View Mode Toggle Pills (Center) */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => onViewModeChange("summary")}
          className={`h-[40px] px-7 rounded-full text-sm font-semibold transition-colors ${
            viewMode === "summary"
              ? "bg-[#1877F2] text-white shadow-sm"
              : "bg-white text-[#4D4D4D] border border-slate-200 hover:bg-slate-50"
          }`}
        >
          Flash Summary
        </button>

        <button
          type="button"
          onClick={() => onViewModeChange("details")}
          className={`h-[40px] px-7 rounded-full text-sm font-semibold transition-colors ${
            viewMode === "details"
              ? "bg-[#1877F2] text-white shadow-sm"
              : "bg-white text-[#4D4D4D] border border-slate-200 hover:bg-slate-50"
          }`}
        >
          Active Flash Orders
        </button>
      </div>

      {/* 3. Sort Dropdown (Right) */}
      <div className="relative" ref={sortRef}>
        <button
          type="button"
          onClick={() => setIsSortOpen((prev) => !prev)}
          className="h-[42px] min-w-[200px] px-5 rounded-full bg-[#F9FAFB] border border-slate-200 flex items-center justify-between gap-2 text-sm hover:border-[#1877F2] transition-colors"
        >
          <div className="flex items-center gap-1.5 truncate">
            <span className="text-[#9CA3AF] font-medium">Sort By:</span>
            <span className="text-[#4D4D4D] font-bold truncate">
              {activeSortLabel}
            </span>
          </div>
          <ChevronDown
            className={`w-4 h-4 text-[#4D4D4D] shrink-0 transition-transform duration-200 ${
              isSortOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {isSortOpen && (
          <div className="absolute right-0 top-full mt-1.5 w-56 bg-white border border-[#E2E8F0] rounded-[8px] shadow-lg py-1 z-30 animate-in fade-in-50 duration-150">
            {SORT_OPTIONS.map((option) => {
              const isSelected = option.value === sortBy;
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => {
                    onSortChange(option.value);
                    setIsSortOpen(false);
                  }}
                  className={`w-full px-4 py-2 text-left text-xs sm:text-sm flex items-center justify-between transition-colors ${
                    isSelected
                      ? "bg-[#DBE5FF]/40 text-[#1877F2] font-bold"
                      : "text-[#4D4D4D] hover:bg-slate-50 font-medium"
                  }`}
                >
                  <span>{option.label}</span>
                  {isSelected && <Check className="w-4 h-4 text-[#1877F2]" />}
                </button>
              );
            })}
          </div>
        )}
      </div>
      </div>
    </div>
  );
};
