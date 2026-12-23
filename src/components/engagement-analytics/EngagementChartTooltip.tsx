"use client";

import React from "react";
import { EngagementSplinePoint } from "@/types/engagementAnalytics";

interface EngagementChartTooltipProps {
  point: EngagementSplinePoint | null;
  xPos: number;
  svgWidth: number;
}

const TOOLTIP_SERIES: Array<{
  key: keyof Omit<EngagementSplinePoint, "label">;
  label: string;
  color: string;
}> = [
  { key: "uniqueVisitor", label: "Unique Visitor", color: "#8979FF" },
  { key: "totalOrder", label: "Total Order", color: "#25D366" },
  { key: "loveLikeCount", label: "Love / Like", color: "#FF928A" },
  { key: "questionCount", label: "Question", color: "#3CC3DF" },
  { key: "ratingCount", label: "Rating / Star", color: "#F59E0B" },
  { key: "reviewCount", label: "Review", color: "#A78BFA" },
  { key: "shareCallCount", label: "Share / Call", color: "#38BDF8" },
  { key: "messageCount", label: "Message", color: "#FB7185" },
];

export const EngagementChartTooltip: React.FC<EngagementChartTooltipProps> = ({
  point,
  xPos,
  svgWidth,
}) => {
  if (!point) return null;

  const leftPercent = Math.min(Math.max((xPos / svgWidth) * 100, 15), 85);

  return (
    <div
      className="absolute pointer-events-none bg-[#1A1F26]/95 border border-white/20 rounded-[8px] p-3 text-xs shadow-xl backdrop-blur-xs min-w-[190px] z-20"
      style={{
        left: `${leftPercent}%`,
        top: "24px",
        transform: "translateX(-50%)",
      }}
    >
      <div className="font-bold text-white pb-1.5 border-b border-white/10 mb-2">
        Timeline: {point.label}
      </div>
      <div className="space-y-1">
        {TOOLTIP_SERIES.map((item) => (
          <div
            key={item.key}
            className="flex items-center justify-between gap-3"
          >
            <span
              className="font-semibold flex items-center gap-1.5"
              style={{ color: item.color }}
            >
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ backgroundColor: item.color }}
              />
              {item.label}:
            </span>
            <span className="font-bold text-white">{point[item.key]}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
