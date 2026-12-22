// admin/src/components/reviews/ReviewTableHeader.tsx
'use client';

import React from 'react';

interface ReviewTableHeaderProps {
  allSelected?: boolean;
  onSelectAll?: () => void;
  hasItems?: boolean;
}

export const ReviewTableHeader: React.FC<ReviewTableHeaderProps> = ({
  allSelected = false,
  onSelectAll,
  hasItems = true,
}) => {
  return (
    <div className="w-full min-w-[1080px] h-[45px] bg-[#F9FAFB] border border-[#E2E8F0] rounded-md px-4 flex items-center text-xs sm:text-sm font-semibold text-[#4D4D4D]">
      {/* Column 1: SN & Thumbnail (~190px) */}
      <div className="w-[190px] shrink-0 flex items-center gap-3">
        {onSelectAll && (
          <input
            type="checkbox"
            checked={allSelected}
            onChange={onSelectAll}
            disabled={!hasItems}
            className="w-4 h-4 rounded border-slate-200 text-[#1877F2] focus:ring-[#1877F2] cursor-pointer"
          />
        )}
        <span>SN | Img</span>
      </div>

      {/* Column 2: Name (Category + SKU + Price + Stock) (~490px) */}
      <div className="w-[490px] shrink-0 px-2">
        <span>Name (Category + SKU + Price + Stock)</span>
      </div>

      {/* Column 3: Rating / Review (~400px) */}
      <div className="w-[400px] shrink-0 px-2">
        <span>Rating / Review</span>
      </div>

      {/* Column 4: Status (~260px) */}
      <div className="w-[260px] shrink-0 px-2 text-right sm:text-left">
        <span>Status</span>
      </div>
    </div>
  );
};
