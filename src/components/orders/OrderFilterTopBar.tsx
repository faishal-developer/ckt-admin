"use client";

import React, { useState } from "react";
import { Search, Calendar, ChevronDown, Check } from "lucide-react";
import { DateRangePreset } from "./types";

interface OrderFilterTopBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  activePreset: DateRangePreset;
  onSelectPreset: (preset: DateRangePreset) => void;
  onApplyCustomDate?: (start: string, end: string) => void;
}

const PRESETS: DateRangePreset[] = ["Today", "Yesterday", "Last Week", "Last Month"];

export function OrderFilterTopBar({
  searchQuery,
  onSearchChange,
  activePreset,
  onSelectPreset,
  onApplyCustomDate,
}: OrderFilterTopBarProps) {
  const [showCustomPopover, setShowCustomPopover] = useState(false);
  const [startDate, setStartDate] = useState("2026-03-01");
  const [endDate, setEndDate] = useState("2026-03-20");

  const handleApplyCustom = () => {
    onSelectPreset("Custom");
    if (onApplyCustomDate) {
      onApplyCustomDate(startDate, endDate);
    }
    setShowCustomPopover(false);
  };

  return (
    <div className="relative w-full bg-[#0C3B79] min-h-[60px] px-4 py-3 flex flex-wrap items-center justify-between gap-3 rounded-t-[10px]">
      {/* 1. Search Pill (Left) */}
      <div className="w-full lg:w-[445px] h-[30px] rounded-full bg-[#F2F2F2] px-4 flex items-center justify-between shadow-xs">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search anything"
          className="w-full bg-transparent text-[#0C3B79] placeholder:text-[#0C3B79]/30 text-xs font-medium focus:outline-none"
        />
        <Search className="w-4 h-4 text-[#0C3B79] shrink-0 ml-2" />
      </div>

      {/* 2. Date Preset Pills + Custom Date (Right / Center-Right) */}
      <div className="flex flex-wrap items-center gap-2 relative">
        {PRESETS.map((preset) => {
          const isActive = activePreset === preset;
          return (
            <button
              key={preset}
              type="button"
              onClick={() => onSelectPreset(preset)}
              className={`h-[30px] min-w-[100px] px-4 rounded-full border border-[#F1F4F7]/50 text-xs font-semibold transition-all ${
                isActive
                  ? "bg-[#F1F4F7] text-[#0C3B79] shadow-xs"
                  : "bg-transparent text-[#F1F4F7] hover:bg-white/10"
              }`}
            >
              {preset}
            </button>
          );
        })}

        {/* 3. Custom Date Button */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setShowCustomPopover(!showCustomPopover)}
            className={`h-[30px] min-w-[150px] px-4 rounded-[4px] text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
              activePreset === "Custom"
                ? "bg-[#22B573] text-white"
                : "bg-[#F1F4F7] text-[#0C3B79] hover:brightness-95"
            }`}
          >
            <Calendar className="w-3.5 h-3.5" />
            <span>Custom Date</span>
            <ChevronDown className={`w-3.5 h-3.5 transition-transform ${showCustomPopover ? "rotate-180" : ""}`} />
          </button>

          {/* Custom Date Popover */}
          {showCustomPopover && (
            <div className="absolute right-0 top-[38px] z-50 w-72 bg-white rounded-lg shadow-xl border border-[#E2E8F0] p-4 text-xs">
              <div className="font-bold text-[#0C3B79] mb-3 flex items-center justify-between">
                <span>Select Date Range</span>
                <span className="text-[10px] text-[#64748B]">Filter Orders</span>
              </div>
              <div className="space-y-3">
                <div>
                  <label className="block text-[11px] font-semibold text-[#4D4D4D] mb-1">
                    Start Date
                  </label>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full h-8 px-2.5 rounded border border-[#CBD5E1] text-[#0C3B79] text-xs focus:outline-none focus:border-[#1877F2]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-[#4D4D4D] mb-1">
                    End Date
                  </label>
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full h-8 px-2.5 rounded border border-[#CBD5E1] text-[#0C3B79] text-xs focus:outline-none focus:border-[#1877F2]"
                  />
                </div>
                <div className="pt-2 flex items-center justify-end gap-2 border-t border-[#F1F4F7]">
                  <button
                    type="button"
                    onClick={() => setShowCustomPopover(false)}
                    className="px-3 py-1.5 rounded text-[#4D4D4D] hover:bg-[#F1F4F7] text-xs font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleApplyCustom}
                    className="px-3.5 py-1.5 rounded bg-[#1877F2] text-white font-bold text-xs hover:bg-[#1664D9] flex items-center gap-1 shadow-xs"
                  >
                    <Check className="w-3.5 h-3.5" />
                    Apply
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
