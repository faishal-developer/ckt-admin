"use client";

import React from "react";
import { Check, Minus } from "lucide-react";

interface StockTableHeaderProps {
  isAllSelected: boolean;
  isPartiallySelected: boolean;
  onToggleSelectAll: () => void;
}

export const StockTableHeader: React.FC<StockTableHeaderProps> = ({
  isAllSelected,
  isPartiallySelected,
  onToggleSelectAll,
}) => {
  return (
    <div className="w-full max-w-[1080px] mx-auto h-[40px] rounded-[2px] bg-[#F9FAFB] border border-[#9CA3AF] px-4 flex items-center text-[13px] font-semibold text-[#585858]">
      <div className="w-full grid grid-cols-[34px_34px_65px_55px_minmax(280px,1fr)_110px_75px_95px_65px_70px_45px] items-center gap-3">
        {/* Col 1: Master square checkbox (24.5px x 25.7px, rounded-[5px], bg-white, border-[0.5px] border-[#585858]) */}
        <div className="flex items-center">
          <button
            type="button"
            onClick={onToggleSelectAll}
            className={`w-[24.5px] h-[25.7px] rounded-[5px] bg-white border-[0.5px] border-[#585858] flex items-center justify-center transition-colors cursor-pointer ${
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

        {/* Col 2: SN */}
        <div className="text-center">SN</div>

        {/* Col 3: P.ID */}
        <div className="text-center">P.ID</div>

        {/* Col 4: Image */}
        <div className="text-center">Image</div>

        {/* Col 5: Product Name */}
        <div className="text-left pl-2">Product Name</div>

        {/* Col 6: Price */}
        <div className="text-center">Price</div>

        {/* Col 7: Stock */}
        <div className="text-center">Stock</div>

        {/* Col 8: Status */}
        <div className="text-center">Status</div>

        {/* Col 9: T-Sold */}
        <div className="text-center">T-Sold</div>

        {/* Col 10: Action */}
        <div className="text-center">Action</div>

        {/* Col 11: Edit */}
        <div className="text-center">Edit</div>
      </div>
    </div>
  );
};
