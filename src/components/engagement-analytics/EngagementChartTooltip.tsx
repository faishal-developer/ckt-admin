"use client";

import React from "react";
import { EngagementSplinePoint } from "@/types/engagementAnalytics";

interface EngagementChartTooltipProps {
  point: EngagementSplinePoint | null;
  xPos: number;
  svgWidth: number;
}

export const EngagementChartTooltip: React.FC<EngagementChartTooltipProps> = ({
  point,
  xPos,
  svgWidth,
}) => {
  if (!point) return null;

  const leftPercent = Math.min(Math.max((xPos / svgWidth) * 100, 15), 85);

  return (
    <div
      className="absolute pointer-events-none bg-[#1A1F26]/95 border border-white/20 rounded-[8px] p-3 text-xs shadow-xl backdrop-blur-xs min-w-[175px] z-20"
      style={{
        left: `${leftPercent}%`,
        top: "24px",
        transform: "translateX(-50%)",
      }}
    >
      <div className="font-bold text-white pb-1.5 border-b border-white/10 mb-2">
        Timeline: {point.label}
      </div>
      <div className="space-y-1.5">
        <div className="flex items-center justify-between gap-3">
          <span className="text-[#8979FF] font-semibold flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#8979FF]" />
            Unique Visitor:
          </span>
          <span className="font-bold text-white">{point.uniqueVisitor}</span>
        </div>
        <div className="flex items-center justify-between gap-3">
          <span className="text-[#FF928A] font-semibold flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#FF928A]" />
            Total Order:
          </span>
          <span className="font-bold text-white">{point.totalOrder}</span>
        </div>
        <div className="flex items-center justify-between gap-3">
          <span className="text-[#3CC3DF] font-semibold flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#3CC3DF]" />
            Love Like Count:
          </span>
          <span className="font-bold text-white">{point.loveLikeCount}</span>
        </div>
      </div>
    </div>
  );
};
