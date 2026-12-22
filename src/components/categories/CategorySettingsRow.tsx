'use client';

import React from 'react';
import { Sparkles } from 'lucide-react';

interface CategorySettingsRowProps {
  sortOrder: number;
  isActive: boolean;
  isFeatured: boolean;
  onSortOrderChange: (val: number) => void;
  onToggleActive: () => void;
  onToggleFeatured: () => void;
}

export const CategorySettingsRow: React.FC<CategorySettingsRowProps> = ({
  sortOrder,
  isActive,
  isFeatured,
  onSortOrderChange,
  onToggleActive,
  onToggleFeatured,
}) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-gray-200">
      {/* Numeric Sort Order */}
      <div className="space-y-1.5">
        <label className="block text-xs font-bold text-[#4D4D4D]">
          Display Order (sortOrder)
        </label>
        <input
          type="number"
          value={sortOrder}
          onChange={(e) => onSortOrderChange(parseInt(e.target.value, 10) || 0)}
          className="w-full h-[40px] px-3 rounded-[4px] border border-slate-300 bg-[#F9FAFB] text-xs sm:text-sm text-[#4D4D4D] focus:outline-none focus:bg-white focus:border-[#1877F2]"
        />
      </div>

      {/* Active Status Toggle */}
      <div className="space-y-1.5">
        <span className="block text-xs font-bold text-[#4D4D4D]">Active Status</span>
        <button
          type="button"
          onClick={onToggleActive}
          className={`w-full h-[40px] px-3 rounded-[4px] border flex items-center justify-between text-xs font-bold transition-colors cursor-pointer ${
            isActive
              ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
              : 'bg-gray-100 border-slate-200 text-gray-500'
          }`}
        >
          <span>{isActive ? 'Active on Storefront' : 'Hidden / Inactive'}</span>
          <span
            className={`w-2.5 h-2.5 rounded-full ${
              isActive ? 'bg-[#25D366]' : 'bg-gray-400'
            }`}
          />
        </button>
      </div>

      {/* Featured Category Toggle */}
      <div className="space-y-1.5">
        <span className="block text-xs font-bold text-[#4D4D4D]">Featured Category</span>
        <button
          type="button"
          onClick={onToggleFeatured}
          className={`w-full h-[40px] px-3 rounded-[4px] border flex items-center justify-between text-xs font-bold transition-colors cursor-pointer ${
            isFeatured
              ? 'bg-blue-50 border-blue-300 text-[#1877F2]'
              : 'bg-gray-100 border-slate-200 text-gray-500'
          }`}
        >
          <span className="flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{isFeatured ? 'Featured (Homepage)' : 'Standard'}</span>
          </span>
          <span
            className={`w-2.5 h-2.5 rounded-full ${
              isFeatured ? 'bg-[#1877F2]' : 'bg-gray-400'
            }`}
          />
        </button>
      </div>
    </div>
  );
};
