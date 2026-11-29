"use client";

import React from "react";

interface ComboTableHeaderProps {
  isAllSelected: boolean;
  onToggleSelectAll: () => void;
  selectedCount: number;
  totalOnPage: number;
}

export const ComboTableHeader: React.FC<ComboTableHeaderProps> = ({
  isAllSelected,
  onToggleSelectAll,
  selectedCount,
  totalOnPage,
}) => {
  return (
    <div className="hidden lg:flex w-full h-[42px] bg-[#F9FAFB] border border-[#E2E8F0] rounded-[5px] px-3 items-center justify-between text-xs font-bold text-[#4D4D4D] select-none">
      {/* C.ID + Select All Checkbox */}
      <div className="w-[120px] flex items-center gap-2.5">
        <div className="w-5 h-5 rounded-[3px] bg-white border border-[#9CA3AF] flex items-center justify-center shrink-0">
          <input
            type="checkbox"
            checked={isAllSelected && totalOnPage > 0}
            onChange={onToggleSelectAll}
            className="w-3.5 h-3.5 rounded border-[#9CA3AF] text-[#1877F2] focus:ring-[#1877F2] cursor-pointer"
            aria-label="Select all combos on current page"
          />
        </div>
        <span>C.ID</span>
        {selectedCount > 0 && (
          <span className="text-[10px] px-1.5 py-0.2 bg-[#1877F2] text-white rounded-full font-semibold">
            {selectedCount}
          </span>
        )}
      </div>

      {/* Name, SKU & Category */}
      <div className="flex-1 px-4">
        <span>Name (SKU + Category)</span>
      </div>

      {/* Price & Stock */}
      <div className="w-[260px] text-left">
        <span>Price / Stock</span>
      </div>

      {/* Bundled Product Images */}
      <div className="w-[330px] text-left">
        <span>Img (Bundled Products)</span>
      </div>

      {/* Status Toggle & Actions */}
      <div className="w-[110px] text-right">
        <span>Status</span>
      </div>
    </div>
  );
};
