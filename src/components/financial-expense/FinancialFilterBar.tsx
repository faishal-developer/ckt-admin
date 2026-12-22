'use client';

import React from 'react';
import { ChevronDown, Plus, Search } from 'lucide-react';
import { GroupingMode, SortOption, TimeframeFilter, ViewTab } from './types';

interface FinancialFilterBarProps {
  searchTerm: string;
  onSearchChange: (val: string) => void;
  sortBy: SortOption;
  onSortChange: (val: SortOption) => void;
  activeTab: ViewTab;
  onTabChange: (tab: ViewTab) => void;
  timeframe: TimeframeFilter;
  onTimeframeChange: (tf: TimeframeFilter) => void;
  grouping: GroupingMode;
  onGroupingChange: (grp: GroupingMode) => void;
  onOpenAddCosting: () => void;
}

export const FinancialFilterBar: React.FC<FinancialFilterBarProps> = ({
  searchTerm,
  onSearchChange,
  sortBy,
  onSortChange,
  activeTab,
  onTabChange,
  timeframe,
  onTimeframeChange,
  grouping,
  onGroupingChange,
  onOpenAddCosting,
}) => {
  return (
    <div className="w-full bg-white rounded-[5px] p-3 md:p-4 border border-slate-200 shadow-xs space-y-3">
      {/* Top Row: Search Input + Sort Dropdown + '+ Add Costing' Button */}
      <div className="flex flex-col sm:flex-row items-center gap-2.5 md:gap-3">
        {/* Search Input (~65% width) */}
        <div className="relative flex-1 w-full">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search By Keyword"
            className="w-full pl-4 pr-10 py-2 text-[13px] bg-[#F9FAFB] text-[#4D4D4D] placeholder-[#9CA3AF] border border-slate-200 rounded-full focus:outline-none focus:border-[#1877F2] transition-colors"
          />
          <Search className="w-4 h-4 text-[#4D4D4D] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>

        {/* Sort Dropdown */}
        <div className="relative w-full sm:w-[220px]">
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value as SortOption)}
            className="w-full appearance-none pl-4 pr-8 py-2 text-[12.5px] bg-[#F9FAFB] text-[#4D4D4D] font-medium border border-slate-200 rounded-full focus:outline-none focus:border-[#1877F2] transition-colors cursor-pointer"
          >
            <option value="newest">Sort By: Date (Newest)</option>
            <option value="oldest">Sort By: Date (Oldest)</option>
            <option value="amount_desc">Sort By: Amount (High to Low)</option>
            <option value="amount_asc">Sort By: Amount (Low to High)</option>
            <option value="category_asc">Sort By: Category (A–Z)</option>
            <option value="pending_first">Sort By: Pending First</option>
            <option value="paid_first">Sort By: Paid First</option>
          </select>
          <ChevronDown className="w-3.5 h-3.5 text-[#4D4D4D] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>

        {/* Primary CTA: + Add Costing */}
        <button
          type="button"
          onClick={onOpenAddCosting}
          className="w-full sm:w-auto px-4 py-2 rounded-full bg-[#1877F2] hover:bg-[#166fe5] text-white text-[12.5px] font-semibold flex items-center justify-center gap-1.5 shadow-xs transition-colors cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>+ Add Costing</span>
        </button>
      </div>

      {/* Bottom Row: View Tabs + Timeframe Filters + Grouping Selector */}
      <div className="w-full bg-[#F9FAFB] p-2 rounded-full border border-slate-200/40 overflow-x-auto flex flex-col md:flex-row items-stretch md:items-center justify-between gap-2.5 scrollbar-thin">
        {/* Primary View Tabs */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => onTabChange('all_report')}
            className={`px-3.5 py-1.5 rounded-full text-[12px] font-semibold transition-all cursor-pointer ${
              activeTab === 'all_report'
                ? 'bg-[#1877F2] text-white shadow-xs'
                : 'bg-white text-[#4D4D4D] border border-slate-200 hover:bg-gray-100'
            }`}
          >
            All Report
          </button>
          <button
            type="button"
            onClick={() => onTabChange('this_month')}
            className={`px-3.5 py-1.5 rounded-full text-[12px] font-semibold transition-all cursor-pointer ${
              activeTab === 'this_month'
                ? 'bg-[#1877F2] text-white shadow-xs'
                : 'bg-white text-[#4D4D4D] border border-slate-200 hover:bg-gray-100'
            }`}
          >
            This Month Expense
          </button>
          <button
            type="button"
            onClick={() => onTabChange('summary')}
            className={`px-3.5 py-1.5 rounded-full text-[12px] font-semibold transition-all cursor-pointer ${
              activeTab === 'summary'
                ? 'bg-[#1877F2] text-white shadow-xs'
                : 'bg-white text-[#4D4D4D] border border-slate-200 hover:bg-gray-100'
            }`}
          >
            Summary
          </button>
        </div>

        {/* Right side: Timeframe dropdown + Grouping toggle */}
        <div className="flex items-center gap-2 justify-end shrink-0">
          {/* Timeframe Quick Filter */}
          <div className="relative">
            <select
              value={timeframe}
              onChange={(e) => onTimeframeChange(e.target.value as TimeframeFilter)}
              className="appearance-none pl-3 pr-7 py-1 text-[11.5px] bg-white text-[#4D4D4D] font-medium border border-slate-200 rounded-full focus:outline-none focus:border-[#1877F2] cursor-pointer"
            >
              <option value="today">Today</option>
              <option value="this_week">This Week</option>
              <option value="this_month">This Month</option>
              <option value="last_month">Last Month</option>
              <option value="this_quarter">This Quarter</option>
              <option value="this_year">This Year</option>
              <option value="last_year">Last Year</option>
              <option value="custom">Custom Range</option>
            </select>
            <ChevronDown className="w-3 h-3 text-[#4D4D4D] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          {/* Grouping Mode (Day, Month, Year) */}
          <div className="flex items-center bg-white border border-slate-200 rounded-full p-0.5 text-[11px] font-medium">
            <button
              type="button"
              onClick={() => onGroupingChange('day')}
              className={`px-2 py-0.5 rounded-full cursor-pointer transition-colors ${
                grouping === 'day' ? 'bg-[#1877F2] text-white font-bold' : 'text-[#4D4D4D] hover:text-black'
              }`}
            >
              Day
            </button>
            <button
              type="button"
              onClick={() => onGroupingChange('month')}
              className={`px-2 py-0.5 rounded-full cursor-pointer transition-colors ${
                grouping === 'month' ? 'bg-[#1877F2] text-white font-bold' : 'text-[#4D4D4D] hover:text-black'
              }`}
            >
              Month
            </button>
            <button
              type="button"
              onClick={() => onGroupingChange('year')}
              className={`px-2 py-0.5 rounded-full cursor-pointer transition-colors ${
                grouping === 'year' ? 'bg-[#1877F2] text-white font-bold' : 'text-[#4D4D4D] hover:text-black'
              }`}
            >
              Year
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
