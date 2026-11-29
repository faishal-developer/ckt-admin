"use client";

import React from "react";

interface ProductTableHeaderProps {
  isAllSelected: boolean;
  isIndeterminate: boolean;
  onToggleSelectAll: () => void;
}

export const ProductTableHeader: React.FC<ProductTableHeaderProps> = ({
  isAllSelected,
  isIndeterminate,
  onToggleSelectAll,
}) => {
  const checkboxRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    if (checkboxRef.current) {
      checkboxRef.current.indeterminate = isIndeterminate;
    }
  }, [isIndeterminate]);

  return (
    <div className="w-full min-w-[1340px] h-[42px] bg-[#F9FAFB] border border-[#9CA3AF] rounded-[2px] px-[9px] flex items-center select-none">
      <div className="w-full grid grid-cols-[48px_75px_95px_minmax(300px,1fr)_250px_80px_80px_100px_110px_80px_120px] gap-2 items-center text-[12px] font-bold text-[#4D4D4D]">
        {/* 1. Checkbox */}
        <div className="flex items-center justify-center">
          <input
            ref={checkboxRef}
            type="checkbox"
            checked={isAllSelected}
            onChange={onToggleSelectAll}
            className="w-4 h-4 rounded border-[#9CA3AF] text-[#1877F2] focus:ring-[#1877F2] cursor-pointer"
            aria-label="Select all products"
          />
        </div>

        {/* 2. P.ID */}
        <div className="pl-1">P.ID</div>

        {/* 3. Img */}
        <div>Img</div>

        {/* 4. Name */}
        <div>Name (SKU + Category)</div>

        {/* 5. Price */}
        <div className="pl-2">Price</div>

        {/* 6. Stock */}
        <div className="text-center">Stock</div>

        {/* 7. T-Sold */}
        <div className="text-center">T-Sold</div>

        {/* 8. Status */}
        <div className="text-center">Status</div>

        {/* 9. Marketing */}
        <div className="text-center">Marketing</div>

        {/* 10. Trend */}
        <div className="text-center">Trend</div>

        {/* 11. Action */}
        <div className="text-center">Action</div>
      </div>
    </div>
  );
};
