"use client";

import React from "react";
import { CustomerTimeGraphPoint } from "@/types/customer-analytics";

interface CustomerChartTooltipProps {
  point: CustomerTimeGraphPoint | null;
  xPos: number;
  svgWidth: number;
}

export const CustomerChartTooltip: React.FC<CustomerChartTooltipProps> = ({
  point,
  xPos,
  svgWidth,
}) => {
  if (!point) return null;

  const leftPercent = Math.min(Math.max((xPos / svgWidth) * 100, 15), 85);

  return (
    <div
      className="absolute pointer-events-none bg-[#20252D]/95 border border-white/20 rounded-[8px] p-3 text-xs shadow-xl backdrop-blur-xs min-w-[170px]"
      style={{
        left: `${leftPercent}%`,
        top: "20px",
        transform: "translateX(-50%)",
      }}
    >
      <div className="font-bold text-white pb-1.5 border-b border-white/10 mb-2">
        Timeline: {point.timestamp}
      </div>
      <div className="space-y-1.5">
        <div className="flex items-center justify-between gap-3">
          <span className="text-[#3CC3DF] font-semibold">Total View:</span>
          <span className="font-bold text-white">{point.totalView.toLocaleString()}</span>
        </div>
        <div className="flex items-center justify-between gap-3">
          <span className="text-[#FF928A] font-semibold">Total Order:</span>
          <span className="font-bold text-white">{point.totalOrder.toLocaleString()}</span>
        </div>
        <div className="flex items-center justify-between gap-3">
          <span className="text-[#8979FF] font-semibold">Order Value:</span>
          <span className="font-bold text-white">৳{point.totalOrderValue.toLocaleString()}</span>
        </div>
      </div>
    </div>
  );
};
