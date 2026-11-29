'use client';

import React from 'react';
import { Plus, Tag } from 'lucide-react';
import { CategoryItem } from './types';

interface CategoryTopActionHeaderProps {
  selectedCategory: CategoryItem | null;
  parentForSubcategory: CategoryItem | null;
  isCreateMode: boolean;
  onResetToCreate: () => void;
}

export const CategoryTopActionHeader: React.FC<CategoryTopActionHeaderProps> = ({
  selectedCategory,
  parentForSubcategory,
  isCreateMode,
  onResetToCreate,
}) => {
  // Determine mode context indicator text
  let modeTitle = 'Creating Root Category';
  let badgeColor = 'bg-blue-100 text-[#1877F2]';

  if (parentForSubcategory) {
    modeTitle = `Adding Subcategory under "${parentForSubcategory.name}"`;
    badgeColor = 'bg-purple-100 text-purple-700';
  } else if (!isCreateMode && selectedCategory) {
    modeTitle = `Editing: "${selectedCategory.name}"`;
    badgeColor = 'bg-emerald-100 text-emerald-700';
  }

  return (
    <div className="w-full h-[100px] bg-white border border-[#9CA3AF] rounded-[5px] px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xs">
      {/* Primary CTA Pill Button */}
      <button
        type="button"
        onClick={onResetToCreate}
        className="w-full sm:w-[250px] h-[50px] rounded-full bg-[#1877F2] hover:bg-[#166FE5] text-white font-semibold text-base flex items-center justify-center gap-2 transition-colors shadow-sm cursor-pointer shrink-0"
      >
        <Plus className="w-5 h-5 text-white stroke-[2.5]" />
        <span>Add New Category</span>
      </button>

      {/* Right-Side Mode Indicator */}
      <div className="flex items-center gap-2 self-end sm:self-auto">
        <span className="text-xs text-gray-400 font-medium hidden md:inline">Mode:</span>
        <div
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border border-current/20 ${badgeColor} transition-all`}
        >
          <Tag className="w-3.5 h-3.5 shrink-0" />
          <span className="truncate max-w-[260px] sm:max-w-[340px]">{modeTitle}</span>
        </div>
      </div>
    </div>
  );
};
