// admin/src/components/reviews/ReviewFilterBar.tsx
'use client';

import React from 'react';
import { Search, ChevronDown, Download, Plus } from 'lucide-react';
import {
  ReviewStatusFilter,
  RatingSecondaryFilter,
  ReviewSortOption,
  ReviewCountsMeta,
} from './types';

interface ReviewFilterBarProps {
  search: string;
  onSearchChange: (value: string) => void;
  status: ReviewStatusFilter;
  onStatusChange: (status: ReviewStatusFilter) => void;
  secondaryFilter: RatingSecondaryFilter;
  onSecondaryFilterChange: (filter: RatingSecondaryFilter) => void;
  sortBy: ReviewSortOption;
  onSortByChange: (sort: ReviewSortOption) => void;
  onAddNewReview: () => void;
  onExport: () => void;
  counts?: ReviewCountsMeta;
  isExporting?: boolean;
}

export const ReviewFilterBar: React.FC<ReviewFilterBarProps> = ({
  search,
  onSearchChange,
  status,
  onStatusChange,
  secondaryFilter,
  onSecondaryFilterChange,
  sortBy,
  onSortByChange,
  onAddNewReview,
  onExport,
  counts,
  isExporting = false,
}) => {
  const statusTabs: Array<{ id: ReviewStatusFilter; label: string; count?: number }> = [
    { id: 'ALL', label: 'All Rating', count: counts?.all },
    { id: 'PENDING', label: 'Pending', count: counts?.pending },
    { id: 'REPLIED', label: 'Replied', count: counts?.replied },
    { id: 'ON_HOLD', label: 'On Hold', count: counts?.onHold },
    { id: 'CANCEL', label: 'Cancel', count: counts?.cancelled },
  ];

  const secondaryPills: Array<{ id: RatingSecondaryFilter; label: string }> = [
    { id: 'TOP', label: 'Top Rating' },
    { id: 'LOW', label: 'Low Rating' },
    { id: 'MAX_REVIEW', label: 'Max Review' },
    { id: 'MIN_REVIEW', label: 'Minimum Review' },
  ];

  return (
    <div className="w-full bg-white border border-slate-200 rounded-md p-3 sm:p-4 space-y-3.5 shadow-sm">
      {/* Top Row: Search Input, Sort Dropdown, Export Button */}
      <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
        {/* Search Input (max-w-[660px], pill-shaped) */}
        <div className="relative w-full lg:max-w-[660px] h-[45px]">
          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search By Name, Number, ID, Keyword"
            className="w-full h-full pl-5 pr-11 rounded-full bg-[#F9FAFB] border border-slate-200 text-sm text-[#4D4D4D] placeholder-[#9CA3AF] focus:outline-none focus:ring-2 focus:ring-[#1877F2]/30 focus:border-[#1877F2] transition-all hover:border-[#1877F2]/70"
          />
          <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-[#4D4D4D]">
            <Search className="w-5 h-5" />
          </div>
        </div>

        {/* Right Controls: Sort Dropdown & Export */}
        <div className="flex items-center gap-3 shrink-0">
          {/* Sort Dropdown (w-[250px]) */}
          <div className="relative w-full sm:w-[250px] h-[45px]">
            <select
              value={sortBy}
              onChange={(e) => onSortByChange(e.target.value as ReviewSortOption)}
              className="w-full h-full appearance-none pl-4 pr-10 rounded-full bg-[#F9FAFB] border border-slate-200 text-sm text-[#4D4D4D] font-medium focus:outline-none focus:ring-2 focus:ring-[#1877F2]/30 cursor-pointer hover:border-[#1877F2]/70 transition-colors focus-within:border-[#1877F2]"
            >
              <option value="NEWEST">Sort By: Newest First</option>
              <option value="OLDEST">Sort By: Oldest First</option>
              <option value="HIGHEST_RATING">Sort By: Highest Rating</option>
              <option value="LOWEST_RATING">Sort By: Lowest Rating</option>
              <option value="MAX_REVIEW">Sort By: Max Reviews</option>
              <option value="MIN_REVIEW">Sort By: Minimum Reviews</option>
            </select>
            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-[#4D4D4D]">
              <ChevronDown className="w-4 h-4" />
            </div>
          </div>

          {/* Export Button (w-[110px]) */}
          <button
            type="button"
            onClick={onExport}
            disabled={isExporting}
            className="h-[45px] px-4 rounded-full bg-[#F9FAFB] border border-slate-200 text-sm font-medium text-[#4D4D4D] flex items-center justify-center gap-2 hover:bg-gray-100 transition-colors shrink-0 disabled:opacity-50 hover:border-[#1877F2]/70 focus-within:border-[#1877F2]"
            title="Export reviews to CSV"
          >
            <Download className="w-4 h-4 text-[#9CA3AF]" />
            <span>{isExporting ? 'Exporting...' : 'Export'}</span>
          </button>
        </div>
      </div>

      {/* Filter Row 1: Status Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
        {statusTabs.map((tab) => {
          const isActive = status === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onStatusChange(tab.id)}
              className={`h-[42px] px-5 rounded-full text-sm font-medium transition-all shrink-0 flex items-center gap-2 border ${
                isActive
                  ? 'bg-[#1877F2] text-white border-[#1877F2] shadow-sm'
                  : 'bg-white text-[#4D4D4D] border-slate-200 hover:bg-gray-50'
              }`}
            >
              <span>{tab.label}</span>
              {typeof tab.count === 'number' && (
                <span
                  className={`text-xs px-2 py-0.5 rounded-full ${
                    isActive ? 'bg-white/20 text-white' : 'bg-gray-100 text-[#4D4D4D]'
                  }`}
                >
                  {tab.count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Filter Row 2: Primary Action & Secondary Filters */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-1 border-t border-gray-100">
        {/* Primary CTA Button: "Add New Review" */}
        <button
          type="button"
          onClick={onAddNewReview}
          className="h-[45px] px-6 rounded-full bg-[#1877F2] hover:bg-[#166fe5] text-white font-medium text-sm flex items-center justify-center gap-2 shadow-sm transition-colors shrink-0 cursor-pointer"
        >
          <Plus className="w-5 h-5 stroke-[2.5]" />
          <span>Add New Review</span>
        </button>

        {/* Secondary Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          {secondaryPills.map((pill) => {
            const isSelected = secondaryFilter === pill.id;
            return (
              <button
                key={pill.id}
                type="button"
                onClick={() =>
                  onSecondaryFilterChange(isSelected ? 'ALL' : pill.id)
                }
                className={`h-[38px] px-4 rounded-full text-xs sm:text-sm font-medium transition-all shrink-0 border ${
                  isSelected
                    ? 'bg-[#1877F2]/10 border-[#1877F2] text-[#1877F2] font-semibold'
                    : 'bg-[#F9FAFB] border-slate-200 text-[#4D4D4D] hover:bg-gray-100'
                }`}
              >
                {pill.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
