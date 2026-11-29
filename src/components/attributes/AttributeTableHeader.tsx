'use client';

import React from 'react';
import { Check } from 'lucide-react';

interface AttributeTableHeaderProps {
  isAllSelected: boolean;
  onToggleSelectAll: () => void;
}

export const AttributeTableHeader: React.FC<AttributeTableHeaderProps> = ({
  isAllSelected,
  onToggleSelectAll,
}) => {
  return (
    <div className="w-full h-[42px] bg-[#F9FAFB] border border-[#9CA3AF] rounded-[2px] px-4 flex items-center gap-4 text-xs font-bold text-[#4D4D4D] select-none">
      {/* Checkbox (24.5px × 25.7px) */}
      <div className="w-[30px] shrink-0 flex items-center">
        <button
          type="button"
          onClick={onToggleSelectAll}
          className={`w-[24.5px] h-[25.7px] rounded-[5px] border-[0.5px] border-[#4D4D4D] flex items-center justify-center transition-colors cursor-pointer ${
            isAllSelected ? 'bg-[#1877F2] text-white border-[#1877F2]' : 'bg-white'
          }`}
          aria-label="Select all attributes"
        >
          {isAllSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
        </button>
      </div>

      {/* SN */}
      <div className="w-[50px] shrink-0 text-center">
        <span>SN</span>
      </div>

      {/* Attribute Set */}
      <div className="w-[200px] shrink-0">
        <span>Attribute Set</span>
      </div>

      {/* Attribute Name */}
      <div className="w-[160px] shrink-0">
        <span>Attribute Name</span>
      </div>

      {/* Value */}
      <div className="flex-1 min-w-[240px]">
        <span>Value</span>
      </div>

      {/* Status */}
      <div className="w-[120px] shrink-0 text-center">
        <span>Status</span>
      </div>

      {/* Action */}
      <div className="w-[130px] shrink-0 text-center">
        <span>Action</span>
      </div>
    </div>
  );
};
