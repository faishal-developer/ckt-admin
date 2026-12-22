"use client";

import React from "react";
import { EngagementSummaryMetrics } from "./types";

interface EngagementSummaryBarProps {
  metrics: EngagementSummaryMetrics;
}

export const EngagementSummaryBar: React.FC<EngagementSummaryBarProps> = ({ metrics }) => {
  return (
    <div className="w-full max-w-[1080px] mt-[50px] h-[90px] bg-[#F9FAFB] rounded-[5px] shadow-[0_0_1px_rgba(0,0,0,0.2)] px-5 py-2.5 flex flex-col justify-between">
      {/* Top Labels Row */}
      <div className="grid grid-cols-5 items-center text-[12px] text-[#4D4D4D] px-4">
        <div className="text-left font-medium">Total View / Full View</div>
        <div className="text-left font-medium">Visitor / Avg Engage</div>
        <div className="text-center font-medium">Add to Wish</div>
        <div className="text-center font-medium">Add to Cart</div>
        <div className="text-center font-medium">Order Value</div>
      </div>

      {/* Divider */}
      <div className="w-full border-t border-slate-300" />

      {/* Bottom White Value Boxes Row */}
      <div className="grid grid-cols-5 items-center px-4">
        {/* Under Total View / Full View: Two side-by-side boxes */}
        <div className="flex items-center gap-[11px]">
          <div className="w-[101px] h-[34px] bg-white rounded-[5px] flex items-center justify-center text-[16px] font-bold text-[#4D4D4D] shadow-2xs">
            {metrics.totalView}
          </div>
          <div className="w-[101px] h-[34px] bg-white rounded-[5px] flex items-center justify-center text-[16px] font-bold text-[#4D4D4D] shadow-2xs">
            {metrics.fullView}
          </div>
        </div>

        {/* Under Visitor / Avg Engage: Two side-by-side boxes */}
        <div className="flex items-center gap-[11px]">
          <div className="w-[101px] h-[34px] bg-white rounded-[5px] flex items-center justify-center text-[16px] font-bold text-[#4D4D4D] shadow-2xs">
            {metrics.visitor}
          </div>
          <div className="w-[101px] h-[34px] bg-white rounded-[5px] flex items-center justify-center text-[16px] font-bold text-[#4D4D4D] shadow-2xs">
            {metrics.avgEngage}
          </div>
        </div>

        {/* Under Add to Wish: Single centered box */}
        <div className="flex items-center justify-center">
          <div className="w-[101px] h-[34px] bg-white rounded-[5px] flex items-center justify-center text-[16px] font-bold text-[#4D4D4D] shadow-2xs">
            {metrics.addToWish}
          </div>
        </div>

        {/* Under Add to Cart: Single centered box */}
        <div className="flex items-center justify-center">
          <div className="w-[101px] h-[34px] bg-white rounded-[5px] flex items-center justify-center text-[16px] font-bold text-[#4D4D4D] shadow-2xs">
            {metrics.addToCart}
          </div>
        </div>

        {/* Under Order Value: Single centered box */}
        <div className="flex items-center justify-center">
          <div className="w-[101px] h-[34px] bg-white rounded-[5px] flex items-center justify-center text-[16px] font-bold text-[#4D4D4D] shadow-2xs">
            {metrics.orderValue}
          </div>
        </div>
      </div>
    </div>
  );
};
