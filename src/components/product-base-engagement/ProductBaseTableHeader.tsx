"use client";

import React from "react";
import { Check, Minus } from "lucide-react";

interface ProductBaseTableHeaderProps {
  isAllSelected: boolean;
  isPartiallySelected: boolean;
  onToggleSelectAll: () => void;
}

export const ProductBaseTableHeader: React.FC<ProductBaseTableHeaderProps> = ({
  isAllSelected,
  isPartiallySelected,
  onToggleSelectAll,
}) => {
  return (
    <div className="w-full h-[42px] rounded-[3px] bg-[#F9FAFB] border border-[#9CA3AF] px-5 flex items-center text-[13px] font-medium text-[#4D4D4D]">
      <div className="w-full grid grid-cols-[36px_36px_minmax(340px,1fr)_120px_85px_85px_75px_105px_105px] items-center gap-3">
        {/* Col 1: Checkbox (24px x 24px, rounded-[5px], bg-white, border-[0.5px] border-[#4D4D4D]) */}
        <div className="flex items-center">
          <button
            type="button"
            onClick={onToggleSelectAll}
            className={`w-[24px] h-[24px] rounded-[5px] bg-white border-[0.5px] border-[#4D4D4D] flex items-center justify-center transition-colors cursor-pointer ${
              isAllSelected ? "bg-[#1877F2] border-[#1877F2]" : ""
            }`}
            aria-label="Select all products"
          >
            {isAllSelected && <Check className="w-3.5 h-3.5 text-white stroke-[3]" />}
            {!isAllSelected && isPartiallySelected && (
              <Minus className="w-3.5 h-3.5 text-[#1877F2] stroke-[3]" />
            )}
          </button>
        </div>

        {/* Col 2: Serial */}
        <div className="text-center font-medium">SN</div>

        {/* Col 3: Product Info */}
        <div className="flex items-center gap-4">
          <span className="w-[69px] text-center font-medium">Img</span>
          <span className="font-medium truncate">
            Name (Category + SKU + Price + Stock)
          </span>
        </div>

        {/* Col 4: Metrics */}
        <div className="text-center font-medium">View / Full View</div>

        {/* Col 5: Analytics */}
        <div className="text-center font-medium">Rating</div>

        {/* Col 6: Feedback */}
        <div className="text-center font-medium">Review</div>

        {/* Col 7: Social */}
        <div className="text-center font-medium">Share</div>

        {/* Col 8: Inquiries */}
        <div className="text-center font-medium">Message/Call</div>

        {/* Col 9: Controls */}
        <div className="text-center font-medium">Action</div>
      </div>
    </div>
  );
};
