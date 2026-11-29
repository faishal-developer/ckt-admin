'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Search, ChevronDown, Download, Plus } from 'lucide-react';
import { BrandStatusFilter, BrandSortOption } from './types';
import { INITIAL_MOCK_CATEGORIES } from '../categories/mockCategories';
import { CategoryItem } from '../categories/types';

interface BrandFilterBarProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  selectedCategoryId: string;
  onCategoryChange: (catId: string) => void;
  sortBy: BrandSortOption;
  onSortChange: (sort: BrandSortOption) => void;
  statusFilter: BrandStatusFilter;
  onStatusFilterChange: (status: BrandStatusFilter) => void;
  onOpenAddModal: () => void;
  onExport: () => void;
}

const SORT_OPTIONS: Array<{ value: BrandSortOption; label: string }> = [
  { value: 'newest', label: 'Newest First' },
  { value: 'oldest', label: 'Oldest First' },
  { value: 'name_asc', label: 'Name (A–Z)' },
  { value: 'name_desc', label: 'Name (Z–A)' },
  { value: 'products_desc', label: 'Most Products' },
];

export const BrandFilterBar: React.FC<BrandFilterBarProps> = ({
  searchQuery,
  onSearchChange,
  selectedCategoryId,
  onCategoryChange,
  sortBy,
  onSortChange,
  statusFilter,
  onStatusFilterChange,
  onOpenAddModal,
  onExport,
}) => {
  const [categories, setCategories] = useState<CategoryItem[]>(INITIAL_MOCK_CATEGORIES);
  const [isSortOpen, setIsSortOpen] = useState(false);
  const sortRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (sortRef.current && !sortRef.current.contains(e.target as Node)) {
        setIsSortOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    let mounted = true;
    async function loadCategories() {
      try {
        const res = await fetch('/api/admin/categories');
        if (res.ok) {
          const data = await res.json();
          if (mounted && data.categories?.length > 0) {
            setCategories(data.categories);
          }
        }
      } catch {
        // Fallback to INITIAL_MOCK_CATEGORIES
      }
    }
    loadCategories();
    return () => { mounted = false; };
  }, []);

  const currentSortLabel =
    SORT_OPTIONS.find((s) => s.value === sortBy)?.label || 'Short By';

  return (
    <div className="space-y-4">
      {/* Top Filter & Status Card (max-w-[1080px]) */}
      <div className="w-full max-w-[1080px] min-h-[155px] bg-white border border-[#9CA3AF] rounded-[5px] p-[10px] shadow-xs space-y-4">
        {/* Row 1 — Search, Dropdowns & Export */}
        <div className="flex flex-col lg:flex-row items-center gap-[15px]">
          {/* 1. Search Input */}
          <div className="w-full lg:w-[515px] h-[40px] rounded-full bg-[#F9FAFB] border border-[#9CA3AF] px-4 flex items-center justify-between focus-within:border-[#1877F2] transition-colors">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search By Name, Number, ID, Keyword"
              className="w-full bg-transparent text-xs sm:text-sm text-[#4D4D4D] placeholder:text-[#9CA3AF] focus:outline-none pr-2 font-medium"
            />
            <Search className="w-4 h-4 text-[#4D4D4D] shrink-0" />
          </div>

          {/* 2. Category Filter Select */}
          <div className="w-full sm:w-[200px] h-[40px] rounded-full bg-[#F9FAFB] border border-[#9CA3AF] px-3 flex items-center justify-between relative cursor-pointer">
            <select
              value={selectedCategoryId}
              onChange={(e) => onCategoryChange(e.target.value)}
              className="w-full h-full bg-transparent text-xs text-[#4D4D4D] focus:outline-none appearance-none cursor-pointer pr-4 font-medium"
            >
              <option value="">Select Category</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
            <ChevronDown className="w-4 h-4 text-[#4D4D4D] absolute right-3 pointer-events-none" />
          </div>

          {/* 3. Sort Dropdown */}
          <div className="relative w-full sm:w-[200px]" ref={sortRef}>
            <button
              type="button"
              onClick={() => setIsSortOpen((prev) => !prev)}
              className="w-full h-[40px] rounded-full bg-[#F9FAFB] border border-[#9CA3AF] px-4 flex items-center justify-between cursor-pointer hover:border-[#1877F2] transition-colors text-xs text-[#4D4D4D] font-medium"
            >
              <span className="truncate">{currentSortLabel}</span>
              <ChevronDown className={`w-4 h-4 text-[#4D4D4D] transition-transform ${isSortOpen ? 'rotate-180' : ''}`} />
            </button>

            {isSortOpen && (
              <div className="absolute right-0 top-11 z-30 w-full bg-white border border-[#9CA3AF] rounded-[8px] shadow-lg py-1 animate-in fade-in zoom-in-95 duration-150">
                {SORT_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => {
                      onSortChange(opt.value);
                      setIsSortOpen(false);
                    }}
                    className={`w-full text-left px-4 py-2 text-xs transition-colors cursor-pointer ${
                      sortBy === opt.value ? 'bg-[#1877F2]/10 text-[#1877F2] font-bold' : 'text-[#4D4D4D] hover:bg-[#F9FAFB]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* 4. Export Button */}
          <button
            type="button"
            onClick={onExport}
            className="w-full sm:w-[100px] h-[40px] rounded-full bg-[#F9FAFB] border border-[#9CA3AF] hover:border-[#1877F2] flex items-center justify-center gap-1.5 cursor-pointer text-xs font-semibold text-[#9CA3AF] hover:text-[#1877F2] transition-colors"
          >
            <Download className="w-4 h-4 text-[#4D4D4D]" />
            <span>Export</span>
          </button>
        </div>

        {/* Row 2 — Status Tab Pill Bar */}
        <div className="w-full min-h-[65px] rounded-[32.5px] bg-[#F9FAFB] px-[10px] py-2 flex flex-wrap items-center gap-4 sm:gap-[60px] lg:gap-[100px]">
          {/* Tab 1: All Brand */}
          <button
            type="button"
            onClick={() => onStatusFilterChange('all')}
            className={`w-[150px] h-[45px] rounded-full flex items-center justify-center font-bold text-sm transition-all cursor-pointer ${
              statusFilter === 'all'
                ? 'bg-[#1877F2] text-white border-[0.5px] border-[#9CA3AF] shadow-xs'
                : 'bg-white text-[#4D4D4D] border border-[#9CA3AF] hover:border-[#1877F2]'
            }`}
          >
            All Brand
          </button>

          {/* Tab 2: Active */}
          <button
            type="button"
            onClick={() => onStatusFilterChange('active')}
            className={`w-[150px] h-[45px] rounded-full flex items-center justify-center font-bold text-sm transition-all cursor-pointer ${
              statusFilter === 'active'
                ? 'bg-[#1877F2] text-white border-[0.5px] border-[#9CA3AF] shadow-xs'
                : 'bg-white text-[#4D4D4D] border border-[#9CA3AF] hover:border-[#1877F2]'
            }`}
          >
            Active
          </button>

          {/* Tab 3: In-Active */}
          <button
            type="button"
            onClick={() => onStatusFilterChange('inactive')}
            className={`w-[150px] h-[45px] rounded-full flex items-center justify-center font-bold text-sm transition-all cursor-pointer ${
              statusFilter === 'inactive'
                ? 'bg-[#1877F2] text-white border-[0.5px] border-[#9CA3AF] shadow-xs'
                : 'bg-white text-[#4D4D4D] border border-[#9CA3AF] hover:border-[#1877F2]'
            }`}
          >
            In-Active
          </button>
        </div>
      </div>

      {/* Primary Action Button: + Add New Brand */}
      <div className="w-full max-w-[1080px] flex justify-end">
        <button
          type="button"
          onClick={onOpenAddModal}
          className="w-full sm:w-[350px] h-[50px] rounded-full bg-[#1877F2] hover:bg-[#166fe5] text-white font-bold text-base flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
        >
          <Plus className="w-5 h-5 text-white" />
          <span>+ Add New Brand</span>
        </button>
      </div>
    </div>
  );
};
