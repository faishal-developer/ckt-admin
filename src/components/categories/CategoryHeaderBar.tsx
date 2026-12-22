'use client';

import React from 'react';
import { Plus, Edit2 } from 'lucide-react';

interface CategoryHeaderBarProps {
  isEditMode: boolean;
  categoryCode: string;
}

export const CategoryHeaderBar: React.FC<CategoryHeaderBarProps> = ({
  isEditMode,
  categoryCode,
}) => {
  return (
    <div className="relative pt-2 pb-4">
      {/* Top-Left ID Pill */}
      <div className="flex sm:absolute sm:left-0 sm:top-2 mb-3 sm:mb-0 justify-start">
        <div className="inline-flex items-center h-[30px] px-4 rounded-full bg-white border border-slate-200 text-xs font-medium text-[#6B7280] shadow-sm">
          Generated ID: <span className="font-semibold text-[#1877F2] ml-1">{categoryCode || '#CAT-001'}</span>
        </div>
      </div>

      {/* Centered Primary Pill Header */}
      <div className="flex flex-col items-center justify-center space-y-2">
        <div className="w-full max-w-[366px] h-[50px] rounded-full bg-[#1877F2] text-white font-bold text-lg flex items-center justify-center gap-2 shadow-md hover:bg-[#166fe5] transition-colors">
          {isEditMode ? (
            <>
              <Edit2 className="w-5 h-5 text-white" />
              <span>Edit Category</span>
            </>
          ) : (
            <>
              <Plus className="w-5 h-5 text-white" />
              <span>+ Add New Category</span>
            </>
          )}
        </div>

        {/* Centered Subtitle */}
        <p className="text-sm text-[#9CA3AF] text-center font-normal">
          Manage and Update All Category
        </p>
      </div>
    </div>
  );
};
