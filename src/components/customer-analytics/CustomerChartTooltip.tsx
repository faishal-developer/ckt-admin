"use client";

import React from "react";
import { CustomerTimeGraphPoint } from "@/types/customer-analytics";

interface CustomerChartTooltipProps {
  point: CustomerTimeGraphPoint | null;
  xPos: number;
  svgWidth: number;
}

const TOOLTIP_SERIES: Array<{
  key: keyof Omit<CustomerTimeGraphPoint, "timestamp">;
  label: string;
  color: string;
}> = [
  { key: "totalView", label: "Total View", color: "#3CC3DF" },
  { key: "comparisonView", label: "Comparison View", color: "#8979FF" },
  { key: "wishList", label: "Wish List", color: "#F59E0B" },
  { key: "addToCart", label: "Add to Cart", color: "#38BDF8" },
  { key: "checkoutStarted", label: "Checkout Started", color: "#A78BFA" },
  { key: "order", label: "Order", color: "#25D366" },
  { key: "cancelled", label: "Cancelled", color: "#FF5C5C" },
];

export const CustomerChartTooltip: React.FC<CustomerChartTooltipProps> = ({
  point,
  xPos,
  svgWidth,
}) => {
  if (!point) return null;

  const leftPercent = Math.min(Math.max((xPos / svgWidth) * 100, 15), 85);

  return (
    <div
      className="absolute pointer-events-none bg-[#20252D]/95 border border-white/20 rounded-[8px] p-3 text-xs shadow-xl backdrop-blur-xs min-w-[195px]"
      style={{
        left: `${leftPercent}%`,
        top: "20px",
        transform: "translateX(-50%)",
      }}
    >
      <div className="font-bold text-white pb-1.5 border-b border-white/10 mb-2">
        Timeline: {point.timestamp}
      </div>
      <div className="space-y-1">
        {TOOLTIP_SERIES.map((item) => (
          <div
            key={item.key}
            className="flex items-center justify-between gap-3"
          >
            <span className="font-semibold" style={{ color: item.color }}>
              {item.label}:
            </span>
            <span className="font-bold text-white">
              {point[item.key].toLocaleString()}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
