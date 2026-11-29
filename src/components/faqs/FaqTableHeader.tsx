// admin/src/components/faqs/FaqTableHeader.tsx
'use client';

import React from 'react';

interface FaqTableHeaderProps {
  isAllSelected: boolean;
  onToggleSelectAll: () => void;
}

export const FaqTableHeader: React.FC<FaqTableHeaderProps> = ({
  isAllSelected,
  onToggleSelectAll,
}) => {
  return (
    <div className="w-full min-w-[1080px] h-[42px] bg-[#F9FAFB] border border-[#9CA3AF] rounded-[2px] px-3.5 flex items-center text-xs font-bold text-[#4D4D4D]">
      {/* Col 1: Selection & Serial & Img (~190px) */}
      <div className="w-[190px] shrink-0 flex items-center gap-3">
        <input
          type="checkbox"
          checked={isAllSelected}
          onChange={onToggleSelectAll}
          aria-label="Select all questions"
          className="w-[24.5px] h-[25.7px] rounded-[5px] border-[0.5px] border-[#4D4D4D] accent-[#1877F2] cursor-pointer bg-white"
        />
        <span className="w-5 text-center">SN</span>
        <span className="pl-4">Img</span>
      </div>

      {/* Col 2: Name (Category + SKU + Price + Stock) (~300px) */}
      <div className="w-[300px] shrink-0 px-2">
        <span>Name (Category + SKU + Price + Stock)</span>
      </div>

      {/* Col 3: Question & Answer Thread (flex-1) */}
      <div className="flex-1 px-2">
        <span>Customer Question &amp; Admin Answer</span>
      </div>

      {/* Col 4: Status (110px) */}
      <div className="w-[110px] shrink-0 text-center">
        <span>Status</span>
      </div>

      {/* Col 5: Action (120px) */}
      <div className="w-[120px] shrink-0 text-right pr-2">
        <span>Action</span>
      </div>
    </div>
  );
};
