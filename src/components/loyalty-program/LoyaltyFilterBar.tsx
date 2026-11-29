'use client';

import React from 'react';
import { ChevronDown, Search } from 'lucide-react';
import { LoyaltyFilterTab, LoyaltySortOption } from './types';

interface LoyaltyFilterBarProps {
  searchTerm: string;
  onSearchChange: (val: string) => void;
  sortBy: LoyaltySortOption;
  onSortChange: (val: LoyaltySortOption) => void;
  activeTab: LoyaltyFilterTab;
  onTabChange: (tab: LoyaltyFilterTab) => void;
  counts: {
    all: number;
    Bronze: number;
    Silver: number;
    Gold: number;
    Platinum: number;
    Diamond: number;
  };
}

export const LoyaltyFilterBar: React.FC<LoyaltyFilterBarProps> = ({
  searchTerm,
  onSearchChange,
  sortBy,
  onSortChange,
  activeTab,
  onTabChange,
  counts,
}) => {
  const tabs: Array<{ id: LoyaltyFilterTab; label: string; count: number }> = [
    { id: 'all', label: 'All', count: counts.all },
    { id: 'Bronze', label: 'Bronze', count: counts.Bronze },
    { id: 'Silver', label: 'Silver', count: counts.Silver },
    { id: 'Gold', label: 'Gold', count: counts.Gold },
    { id: 'Platinum', label: 'Platinum', count: counts.Platinum },
    { id: 'Diamond', label: 'Diamond', count: counts.Diamond },
  ];

  return (
    <div className="w-full bg-white rounded-[8px] p-3 md:p-4 border border-[#E2E8F0] shadow-xs space-y-3">
      {/* Top Controls: Search Bar + Sort Dropdown */}
      <div className="flex flex-col sm:flex-row items-center gap-3">
        {/* Search Input */}
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-[#9CA3AF] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search By Keyword (Customer Name, Phone, SN...)"
            className="w-full pl-9 pr-3 py-2 text-[13px] bg-white text-[#4D4D4D] placeholder-[#BFBFBF] border border-[#9CA3AF]/60 rounded-[6px] focus:outline-none focus:border-[#1877F2] transition-colors"
          />
        </div>

        {/* Sort Dropdown */}
        <div className="relative w-full sm:w-[260px]">
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value as LoyaltySortOption)}
            className="w-full appearance-none pl-3 pr-8 py-2 text-[13px] bg-white text-[#4D4D4D] font-medium border border-[#9CA3AF]/60 rounded-[6px] focus:outline-none focus:border-[#1877F2] transition-colors cursor-pointer"
          >
            <option value="highest-value">Sort By: Highest Value (৳)</option>
            <option value="most-orders">Sort By: Most Orders</option>
            <option value="highest-discount">Sort By: Highest Discount (৳)</option>
            <option value="closest-rank">Sort By: Closest to Next Rank</option>
            <option value="recently-upgraded">Sort By: Recently Upgraded</option>
          </select>
          <ChevronDown className="w-4 h-4 text-[#777777] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>
      </div>

      {/* Bottom Filter Pills Bar */}
      <div className="w-full bg-[#F9FAFB] p-1.5 rounded-[6px] border border-[#E2E8F0] overflow-x-auto flex items-center gap-1.5 scrollbar-thin">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onTabChange(tab.id)}
              className={`px-3.5 py-1.5 rounded-full text-[12px] font-medium whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 ${
                isActive
                  ? 'bg-[#1877F2] text-white shadow-xs font-semibold'
                  : 'bg-white text-[#585858] hover:bg-gray-100 border border-[#E2E8F0]'
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`text-[11px] px-1.5 py-0.2 rounded-full font-bold ${
                  isActive
                    ? 'bg-white/25 text-white'
                    : 'bg-[#F1F4F7] text-[#4D4D4D]'
                }`}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
