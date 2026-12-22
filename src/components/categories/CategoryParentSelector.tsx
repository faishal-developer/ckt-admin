'use client';

import React from 'react';
import { CategoryItem } from './types';

interface CategoryParentSelectorProps {
  parentId: string | null;
  validParentOptions: CategoryItem[];
  onChange: (newParentId: string | null) => void;
}

export const CategoryParentSelector: React.FC<CategoryParentSelectorProps> = ({
  parentId,
  validParentOptions,
  onChange,
}) => {
  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-bold text-[#4D4D4D]">
        Parent Category
      </label>
      <select
        value={parentId || ''}
        onChange={(e) => onChange(e.target.value || null)}
        className="w-full h-[42px] px-3 rounded-[4px] border border-slate-300 bg-[#F9FAFB] text-xs sm:text-sm text-[#4D4D4D] focus:outline-none focus:bg-white focus:border-[#1877F2]"
      >
        <option value="">None (Root Category)</option>
        {validParentOptions.map((parent) => (
          <option key={parent.id} value={parent.id}>
            {parent.level === 0 ? '📁 ' : '   └── '}
            {parent.name} ({parent.code})
          </option>
        ))}
      </select>
      <p className="text-[11px] text-gray-400">
        Leave as None to create a top-level Root Category. Max hierarchy depth is 3.
      </p>
    </div>
  );
};
