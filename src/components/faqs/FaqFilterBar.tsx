// admin/src/components/faqs/FaqFilterBar.tsx
'use client';

import React from 'react';
import { Search, Download, Plus, ChevronDown, Check } from 'lucide-react';
import {
  FaqStatusFilter,
  FaqSortOption,
  QuestionVolumeFilter,
  FaqStatusCounts,
  ProductSummary,
} from './types';

interface FaqFilterBarProps {
  searchQuery: string;
  onSearchChange: (val: string) => void;
  statusFilter: FaqStatusFilter;
  onStatusFilterChange: (val: FaqStatusFilter) => void;
  productId: string;
  onProductIdChange: (val: string) => void;
  questionVolume: QuestionVolumeFilter;
  onQuestionVolumeChange: (val: QuestionVolumeFilter) => void;
  sortBy: FaqSortOption;
  onSortByChange: (val: FaqSortOption) => void;
  statusCounts: FaqStatusCounts;
  products: ProductSummary[];
  onExport: () => void;
  onOpenCreateModal: () => void;
}

const statusTabs: { id: FaqStatusFilter; label: string; countKey: keyof FaqStatusCounts }[] = [
  { id: 'ALL', label: 'All Question', countKey: 'all' },
  { id: 'PENDING', label: 'Pending', countKey: 'pending' },
  { id: 'APPROVED', label: 'Approved', countKey: 'approved' },
  { id: 'ANSWERED', label: 'Answered', countKey: 'answered' },
  { id: 'ON_HOLD', label: 'On Hold', countKey: 'onHold' },
  { id: 'CANCEL', label: 'Cancel', countKey: 'cancel' },
];

const sortOptions: { id: FaqSortOption; label: string }[] = [
  { id: 'NEWEST', label: 'Newest First' },
  { id: 'OLDEST', label: 'Oldest First' },
  { id: 'UNANSWERED_FIRST', label: 'Unanswered First' },
  { id: 'MOST_QUESTIONS', label: 'Most Questions' },
];

export const FaqFilterBar: React.FC<FaqFilterBarProps> = ({
  searchQuery,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  productId,
  onProductIdChange,
  questionVolume,
  onQuestionVolumeChange,
  sortBy,
  onSortByChange,
  statusCounts,
  products,
  onExport,
  onOpenCreateModal,
}) => {
  return (
    <div className="w-full max-w-[1340px] mx-auto bg-white border border-slate-200 rounded-[5px] px-4 py-2.5 space-y-2.5">
      {/* Row 1: Search, Sort, Export & Create CTA */}
      <div className="flex items-center gap-3 flex-wrap">
        {/* Search Input Pill (max-w-[660px]) */}
        <div className="relative flex-1 min-w-[260px] max-w-[660px] h-[40px]">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search By Name, Number, ID, Keyword"
            className="w-full h-full rounded-full bg-[#F9FAFB] border border-slate-200 pl-4 pr-10 text-xs font-medium text-[#4D4D4D] placeholder-[#9CA3AF] focus:outline-none focus:ring-1 focus:ring-[#1877F2] hover:border-[#1877F2]/70 transition-colors focus-within:border-[#1877F2]"
          />
          <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-[#4D4D4D]">
            <Search className="w-4 h-4" />
          </div>
        </div>

        {/* Sort Dropdown Pill (w-[250px]) */}
        <div className="relative w-[230px] sm:w-[250px] h-[40px]">
          <select
            value={sortBy}
            onChange={(e) => onSortByChange(e.target.value as FaqSortOption)}
            className="w-full h-full rounded-full bg-[#F9FAFB] border border-slate-200 px-4 text-xs font-medium text-[#4D4D4D] appearance-none focus:outline-none focus:ring-1 focus:ring-[#1877F2] cursor-pointer hover:border-[#1877F2]/70 transition-colors focus-within:border-[#1877F2]"
          >
            {sortOptions.map((opt) => (
              <option key={opt.id} value={opt.id}>
                Sort By : {opt.label}
              </option>
            ))}
          </select>
          <div className="absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none text-[#4D4D4D]">
            <ChevronDown className="w-4 h-4" />
          </div>
        </div>

        {/* Export Pill (w-[110px]) */}
        <button
          type="button"
          onClick={onExport}
          className="w-[110px] h-[34px] rounded-full bg-[#F9FAFB] border border-slate-200 text-xs font-semibold text-[#4D4D4D] hover:bg-gray-100 flex items-center justify-center gap-1.5 transition-colors cursor-pointer hover:border-[#1877F2]/70 focus-within:border-[#1877F2]"
        >
          <Download className="w-4 h-4 text-[#9CA3AF]" />
          <span>Export</span>
        </button>

        {/* Create FAQ CTA Button */}
        <button
          type="button"
          onClick={onOpenCreateModal}
          className="h-[40px] rounded-full bg-[#1877F2] hover:bg-[#1565D8] text-white px-5 text-xs font-bold flex items-center gap-1.5 transition-colors shadow-sm ml-auto cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>+ Add Question &amp; Answer</span>
        </button>
      </div>

      {/* Row 2: Status Filter Bar (h-[70px]) */}
      <div className="w-full min-h-[70px] rounded-[5px] bg-[#F9FAFB] shadow-xs px-3 py-2 flex items-center gap-3 sm:gap-6 overflow-x-auto no-scrollbar">
        {statusTabs.map((tab) => {
          const isActive = statusFilter === tab.id;
          const count = statusCounts[tab.countKey] || 0;

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onStatusFilterChange(tab.id)}
              className={`w-[150px] h-[45px] shrink-0 rounded-full text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                isActive
                  ? 'bg-[#1877F2] text-white border border-slate-200 shadow-xs'
                  : 'bg-white text-[#4D4D4D] border border-slate-200 hover:border-[#1877F2]'
              }`}
            >
              <span>{tab.label}</span>
              <span
                className={`text-[11px] px-1.5 py-0.5 rounded-full ${
                  isActive ? 'bg-white/20 text-white' : 'bg-gray-100 text-[#4D4D4D]'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Row 3: Product & Volume Filters */}
      <div className="flex items-center gap-4 flex-wrap pt-1">
        {/* All Product Pill Dropdown (w-[220px]) */}
        <div className="relative w-[220px] h-[35px]">
          <select
            value={productId}
            onChange={(e) => onProductIdChange(e.target.value)}
            className="w-full h-full rounded-full bg-[#1877F2] text-white border border-slate-200 px-3.5 pr-8 text-xs font-semibold appearance-none focus:outline-none focus:ring-2 focus:ring-[#1877F2]/50 cursor-pointer"
          >
            <option value="" className="bg-white text-[#4D4D4D]">
              All Product ({products.length})
            </option>
            <option value="general" className="bg-white text-[#4D4D4D]">
              General Store FAQs
            </option>
            {products.map((p) => (
              <option key={p.id} value={p.id} className="bg-white text-[#4D4D4D]">
                {p.name.length > 28 ? `${p.name.substring(0, 28)}...` : p.name} ({p.totalQuestions || 0})
              </option>
            ))}
          </select>
          <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-white">
            <ChevronDown className="w-3.5 h-3.5" />
          </div>
        </div>

        {/* Max Question Pill (w-[180px]) */}
        <button
          type="button"
          onClick={() => {
            onQuestionVolumeChange(questionVolume === 'MAX' ? 'ALL' : 'MAX');
          }}
          className={`w-[180px] h-[35px] rounded-full text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
            questionVolume === 'MAX'
              ? 'bg-[#1877F2] text-white border border-[#1877F2] shadow-xs'
              : 'bg-[#F9FAFB] text-[#4D4D4D] border border-slate-200 hover:bg-gray-100'
          }`}
        >
          {questionVolume === 'MAX' && <Check className="w-3.5 h-3.5" />}
          <span>Max Question</span>
        </button>

        {/* Minimum Question Pill (w-[180px]) */}
        <button
          type="button"
          onClick={() => {
            onQuestionVolumeChange(questionVolume === 'MIN' ? 'ALL' : 'MIN');
          }}
          className={`w-[180px] h-[35px] rounded-full text-xs font-semibold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
            questionVolume === 'MIN'
              ? 'bg-[#1877F2] text-white border border-[#1877F2] shadow-xs'
              : 'bg-[#F9FAFB] text-[#4D4D4D] border border-slate-200 hover:bg-gray-100'
          }`}
        >
          {questionVolume === 'MIN' && <Check className="w-3.5 h-3.5" />}
          <span>Minimum Question</span>
        </button>

        {/* Active Filters Clear Shortcut */}
        {(searchQuery || statusFilter !== 'ALL' || productId || questionVolume !== 'ALL' || sortBy !== 'NEWEST') && (
          <button
            type="button"
            onClick={() => {
              onSearchChange('');
              onStatusFilterChange('ALL');
              onProductIdChange('');
              onQuestionVolumeChange('ALL');
              onSortByChange('NEWEST');
            }}
            className="text-xs text-[#1877F2] hover:underline font-semibold ml-2 cursor-pointer"
          >
            Reset Filters
          </button>
        )}
      </div>
    </div>
  );
};
