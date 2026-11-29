"use client";

import React from "react";
import { ProductBaseSummaryTotals } from "@/types/productBaseEngagement";
import { MOCK_PRODUCT_BASE_SUMMARY } from "@/data/mockProductBaseEngagement";

interface ProductBaseSummaryStripProps {
  summary?: ProductBaseSummaryTotals;
}

export const ProductBaseSummaryStrip: React.FC<ProductBaseSummaryStripProps> = ({
  summary = MOCK_PRODUCT_BASE_SUMMARY,
}) => {
  return (
    <div className="w-full max-w-[1080px] mx-auto min-h-[90px] rounded-[5px] bg-[#F9FAFB] shadow-[0px_0px_1px_rgba(0,0,0,0.2)] p-3.5 flex flex-col justify-between space-y-2.5">
      {/* Top Row: Metric Labels (text-[13px] font-medium text-[#4D4D4D]) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 px-2 text-[13px] font-medium text-[#4D4D4D] text-center">
        <div className="truncate">Total View / Full View</div>
        <div className="truncate">Visitor / Avg. Engage</div>
        <div className="truncate">Add to wish</div>
        <div className="truncate">Add to Cart</div>
        <div className="truncate">Order Value</div>
        <div className="truncate">Order Value</div>
        <div className="truncate">Order Value</div>
      </div>

      {/* Horizontal Divider Line (1px solid #4D4D4D) */}
      <div className="w-full h-[1px] bg-[#4D4D4D]/60" />

      {/* Bottom Row: White Value Boxes (w-[101px], h-[34px], rounded-[5px], bg-white, text-[18px] font-bold text-[#4D4D4D]) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 px-2 items-center justify-items-center">
        <div className="w-[101px] h-[34px] rounded-[5px] bg-white flex items-center justify-center text-[18px] font-bold text-[#4D4D4D] shadow-xs border border-[#E2E8F0]">
          {summary.totalViewFullView}
        </div>
        <div className="w-[101px] h-[34px] rounded-[5px] bg-white flex items-center justify-center text-[18px] font-bold text-[#4D4D4D] shadow-xs border border-[#E2E8F0]">
          {summary.visitorAvgEngage}
        </div>
        <div className="w-[101px] h-[34px] rounded-[5px] bg-white flex items-center justify-center text-[18px] font-bold text-[#4D4D4D] shadow-xs border border-[#E2E8F0]">
          {summary.addToWish}
        </div>
        <div className="w-[101px] h-[34px] rounded-[5px] bg-white flex items-center justify-center text-[18px] font-bold text-[#4D4D4D] shadow-xs border border-[#E2E8F0]">
          {summary.addToCart}
        </div>
        <div className="w-[101px] h-[34px] rounded-[5px] bg-white flex items-center justify-center text-[18px] font-bold text-[#4D4D4D] shadow-xs border border-[#E2E8F0]">
          {summary.orderValue}
        </div>
        <div className="w-[101px] h-[34px] rounded-[5px] bg-white flex items-center justify-center text-[18px] font-bold text-[#4D4D4D] shadow-xs border border-[#E2E8F0]">
          {summary.metric6}
        </div>
        <div className="w-[101px] h-[34px] rounded-[5px] bg-white flex items-center justify-center text-[18px] font-bold text-[#4D4D4D] shadow-xs border border-[#E2E8F0]">
          {summary.metric7}
        </div>
      </div>
    </div>
  );
};
