"use client";

import React from "react";
import { PackageSummaryTotals } from "./types";

interface PackageDiscountSummaryFooterProps {
  totals: PackageSummaryTotals;
  isSelectionActive?: boolean;
  selectedCount?: number;
}

export const PackageDiscountSummaryFooter: React.FC<PackageDiscountSummaryFooterProps> = ({
  totals,
  isSelectionActive = false,
  selectedCount = 0,
}) => {
  return (
    <footer className="w-full max-w-[1080px] mx-auto min-h-[90px] rounded-[5px] bg-[#F9FAFB] shadow-[0_0_1px_rgba(0,0,0,0.2)] px-[20px] py-[14px] mt-[32px] border border-[#E2E8F0]/50 flex flex-col justify-between">
      {isSelectionActive && (
        <div className="text-[11px] text-[#1877F2] font-semibold mb-1 text-center">
          Calculated for {selectedCount} selected package{selectedCount > 1 ? "s" : ""}:
        </div>
      )}

      {/* Top Header Labels Row */}
      <div className="flex items-center justify-between px-4 sm:px-[100px] text-[13px] font-semibold text-[#4D4D4D]">
        {/* Label 1 */}
        <div className="w-[209px] text-center">
          Total Package / Total Product
        </div>

        {/* Label 2 */}
        <div className="w-[101px] text-center">
          Total Order
        </div>

        {/* Label 3 */}
        <div className="w-[213px] text-center">
          Total Discount / Total Product Value
        </div>
      </div>

      {/* Full-width Horizontal Divider */}
      <div className="my-[6px] border-t border-slate-300 w-full" />

      {/* Bottom White Metric Value Boxes */}
      <div className="flex items-center justify-between px-4 sm:px-[116px]">
        {/* Group 1: Total Package & Total Product (gap-[7px]) */}
        <div className="flex items-center gap-[7px]">
          <div className="w-[101px] h-[34px] rounded-[5px] bg-white flex items-center justify-center text-[18px] font-extrabold text-[#4D4D4D] shadow-xs border border-[#E2E8F0]/60">
            {totals.totalPackages}
          </div>
          <div className="w-[101px] h-[34px] rounded-[5px] bg-white flex items-center justify-center text-[18px] font-extrabold text-[#4D4D4D] shadow-xs border border-[#E2E8F0]/60">
            {totals.totalBundledProducts}
          </div>
        </div>

        {/* Group 2: Total Order */}
        <div className="flex items-center justify-center">
          <div className="w-[101px] h-[34px] rounded-[5px] bg-white flex items-center justify-center text-[18px] font-extrabold text-[#4D4D4D] shadow-xs border border-[#E2E8F0]/60">
            {totals.totalOrder}
          </div>
        </div>

        {/* Group 3: Total Discount & Total Product Value (gap-[11px]) */}
        <div className="flex items-center gap-[11px]">
          <div className="w-[101px] h-[34px] rounded-[5px] bg-white flex items-center justify-center text-[18px] font-extrabold text-[#4D4D4D] shadow-xs border border-[#E2E8F0]/60">
            {totals.totalDiscount}
          </div>
          <div className="w-[101px] h-[34px] rounded-[5px] bg-white flex items-center justify-center text-[18px] font-extrabold text-[#4D4D4D] shadow-xs border border-[#E2E8F0]/60">
            {totals.totalProductValue}
          </div>
        </div>
      </div>
    </footer>
  );
};
