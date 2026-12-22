"use client";

import React from "react";
import { Search, ChevronDown, Download, PlusCircle } from "lucide-react";
import { ChannelTabId, SortOption } from "./types";

interface TransactionFilterBarProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  sortBy: SortOption;
  onSortChange: (value: SortOption) => void;
  activeChannel: ChannelTabId;
  onChannelChange: (channel: ChannelTabId) => void;
  onExport: () => void;
  onOpenLogManual?: () => void;
}

export const TransactionFilterBar: React.FC<TransactionFilterBarProps> = ({
  searchTerm,
  onSearchChange,
  sortBy,
  onSortChange,
  activeChannel,
  onChannelChange,
  onExport,
  onOpenLogManual,
}) => {
  const channelTabs: { id: ChannelTabId; label: string }[] = [
    { id: "all", label: "All Order" },
    { id: "bkash", label: "bkash" },
    { id: "Nagad", label: "Nagad" },
    { id: "Other", label: "Other" },
    { id: "Bank", label: "Bank" },
    { id: "inquiry", label: "?" },
  ];

  return (
    <div className="w-full bg-[#FFFFFF] border border-slate-200 rounded-[6px] p-3 sm:p-4 space-y-3 shadow-xs">
      {/* Top Control Row */}
      <div className="flex flex-col sm:flex-row items-center gap-3">
        {/* Search Input (~62% width) */}
        <div className="relative flex-1 w-full sm:max-w-[660px]">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search By Number, ID, Keyword"
            className="w-full h-10 rounded-full bg-[#F9FAFB] border border-slate-300 pl-4 pr-10 text-xs sm:text-sm text-[#4D4D4D] placeholder-slate-400 focus:outline-none focus:border-[#1877F2]/60 focus:ring-2 focus:ring-[#1877F2]/15"
          />
          <Search className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#4D4D4D] pointer-events-none" />
        </div>

        {/* Sort Dropdown (~23% width) */}
        <div className="relative w-full sm:w-[250px]">
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value as SortOption)}
            className="w-full h-10 appearance-none rounded-full bg-[#F9FAFB] border border-slate-300 px-4 pr-9 text-xs sm:text-sm text-[#4D4D4D] cursor-pointer focus:outline-none focus:border-[#1877F2]/60 focus:ring-2 focus:ring-[#1877F2]/15"
          >
            <option value="newest">Sort By: Newest First</option>
            <option value="oldest">Sort By: Oldest First</option>
            <option value="amount_desc">Sort By: Amount High to Low</option>
            <option value="amount_asc">Sort By: Amount Low to High</option>
            <option value="unverified_first">Sort By: Unverified First</option>
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#4D4D4D] pointer-events-none" />
        </div>

        {/* Export Button (~10% width) */}
        <button
          type="button"
          onClick={onExport}
          className="w-full sm:w-[110px] h-10 rounded-full bg-[#F9FAFB] border border-slate-300 px-3 flex items-center justify-center gap-1.5 text-xs sm:text-sm font-semibold text-[#4D4D4D] hover:bg-slate-100 hover:border-slate-400/70 transition-colors shrink-0 cursor-pointer"
          title="Export CSV spreadsheet"
        >
          <span>Export</span>
          <Download className="w-4 h-4 text-[#4D4D4D]" />
        </button>
      </div>

      {/* Bottom Channel Tab Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-2 bg-[#F9FAFB] rounded-full p-1 border border-slate-200/90">
        <div className="flex items-center gap-1.5 overflow-x-auto w-full no-scrollbar">
          {channelTabs.map((tab) => {
            const isActive = activeChannel === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onChannelChange(tab.id)}
                className={`h-[32px] px-4 rounded-full text-xs sm:text-sm font-semibold transition-all duration-150 shrink-0 cursor-pointer flex items-center justify-center ${
                  isActive
                    ? "bg-[#1877F2] text-[#FFFFFF] shadow-xs border border-[#1877F2]"
                    : "bg-[#FFFFFF] text-[#4D4D4D] border border-slate-300 hover:border-[#1877F2] hover:text-[#1877F2]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Unmatched / Orphan SMS Action Trigger */}
        {activeChannel === "inquiry" && onOpenLogManual && (
          <button
            type="button"
            onClick={onOpenLogManual}
            className="flex items-center gap-1.5 h-[32px] px-3.5 rounded-full bg-[#22B573] hover:bg-[#1fa066] text-white text-xs font-bold shrink-0 transition-colors cursor-pointer shadow-xs"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>Log Manual Payment</span>
          </button>
        )}
      </div>
    </div>
  );
};
