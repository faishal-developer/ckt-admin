"use client";

import React from "react";
import { FlashSaleSummaryTotals } from "./types";

interface FlashSaleSummaryFooterProps {
  totals: FlashSaleSummaryTotals;
  isSelectionActive?: boolean;
  selectedCount?: number;
}

export const FlashSaleSummaryFooter: React.FC<FlashSaleSummaryFooterProps> = ({
  totals,
  isSelectionActive = false,
  selectedCount = 0,
}) => {
  return (
    <footer className="mt-8 bg-[#F9FAFB] rounded-[5px] shadow-[0_0_2px_rgba(0,0,0,0.2)] px-6 py-4 border border-[#E2E8F0]/60">
      {isSelectionActive && (
        <div className="text-xs text-[#1877F2] font-semibold mb-2">
          Calculated for {selectedCount} selected campaign{selectedCount > 1 ? "s" : ""}:
        </div>
      )}

      {/* Top Label Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4 items-center text-xs font-bold text-[#4D4D4D]">
        {/* 1. Total Campaign */}
        <div className="text-center md:text-left">
          <span>Total Campaign</span>
        </div>

        {/* 2. Total Product */}
        <div className="text-center md:text-left">
          <span>Total Product</span>
        </div>

        {/* 3. Total Order */}
        <div className="text-center md:text-left">
          <span>Total Order</span>
        </div>

        {/* 4. Total Discount / Product Value */}
        <div className="flex items-center justify-center md:justify-start gap-1">
          <span>Total Discount</span>
          <span className="text-[#9CA3AF]">/</span>
          <span>Product Value</span>
        </div>

        {/* 5. Current Stock / Flash Stock */}
        <div className="flex items-center justify-center md:justify-start gap-1">
          <span>Current Stock</span>
          <span className="text-[#9CA3AF]">/</span>
          <span>Flash Stock</span>
        </div>
      </div>

      {/* 1px Horizontal Divider */}
      <div className="border-t border-[#4D4D4D]/40 my-2.5" />

      {/* Bottom Metric Boxes Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4 items-center">
        {/* 1. Total Campaign */}
        <div className="flex justify-center md:justify-start">
          <div className="bg-white rounded-[5px] h-[34px] w-[101px] flex items-center justify-center text-base font-bold text-[#4D4D4D] shadow-xs border border-[#E2E8F0]/50">
            {totals.totalCampaign}
          </div>
        </div>

        {/* 2. Total Product */}
        <div className="flex justify-center md:justify-start">
          <div className="bg-white rounded-[5px] h-[34px] w-[101px] flex items-center justify-center text-base font-bold text-[#4D4D4D] shadow-xs border border-[#E2E8F0]/50">
            {totals.totalProduct}
          </div>
        </div>

        {/* 3. Total Order */}
        <div className="flex justify-center md:justify-start">
          <div className="bg-white rounded-[5px] h-[34px] w-[101px] flex items-center justify-center text-base font-bold text-[#4D4D4D] shadow-xs border border-[#E2E8F0]/50">
            {totals.totalOrder}
          </div>
        </div>

        {/* 4. Total Discount / Product Value */}
        <div className="flex items-center justify-center md:justify-start gap-2">
          <div className="bg-white rounded-[5px] h-[34px] w-[101px] flex items-center justify-center text-base font-bold text-[#4D4D4D] shadow-xs border border-[#E2E8F0]/50">
            {totals.totalDiscount}
          </div>
          <div className="bg-white rounded-[5px] h-[34px] w-[101px] flex items-center justify-center text-base font-bold text-[#4D4D4D] shadow-xs border border-[#E2E8F0]/50">
            {totals.productValue}
          </div>
        </div>

        {/* 5. Current Stock / Flash Stock */}
        <div className="flex items-center justify-center md:justify-start gap-2">
          <div className="bg-white rounded-[5px] h-[34px] w-[101px] flex items-center justify-center text-base font-bold text-[#4D4D4D] shadow-xs border border-[#E2E8F0]/50">
            {totals.currentStock}
          </div>
          <div className="bg-white rounded-[5px] h-[34px] w-[101px] flex items-center justify-center text-base font-bold text-[#4D4D4D] shadow-xs border border-[#E2E8F0]/50">
            {totals.flashStock}
          </div>
        </div>
      </div>
    </footer>
  );
};
