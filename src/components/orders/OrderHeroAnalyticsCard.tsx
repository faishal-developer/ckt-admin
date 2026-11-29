"use client";

import React, { useState } from "react";
import { ShoppingCart, ArrowUp } from "lucide-react";
import { OrderTrendPoint } from "./types";

interface OrderHeroAnalyticsCardProps {
  totalOrders: number;
  revenueTk: number;
  growthPercentage: number;
  trendPoints: OrderTrendPoint[];
}

export function OrderHeroAnalyticsCard({
  totalOrders,
  revenueTk,
  growthPercentage,
  trendPoints,
}: OrderHeroAnalyticsCardProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  // SVG dimensions for trend sparkline
  const width = 500;
  const height = 70;
  const paddingY = 10;
  const maxVal = 105;
  const minVal = 15;

  // Generate SVG path points
  const points = trendPoints.map((pt, idx) => {
    const x = (idx / (trendPoints.length - 1)) * (width - 40) + 20;
    const y = height - paddingY - ((pt.orders - minVal) / (maxVal - minVal)) * (height - 2 * paddingY);
    return { x, y, pt };
  });

  const pathD = points.reduce((acc, curr, idx) => {
    return idx === 0 ? `M ${curr.x} ${curr.y}` : `${acc} L ${curr.x} ${curr.y}`;
  }, "");

  return (
    <div className="mt-5 bg-[#1877F2] rounded-[10px] p-2.5 lg:p-3 flex flex-col lg:flex-row items-stretch justify-between gap-3 min-h-[150px] shadow-sm">
      {/* 1. Left KPI Summary Panel */}
      <div className="lg:w-[265px] px-4 py-2 flex flex-col justify-between shrink-0">
        {/* Top Header */}
        <div className="flex items-center">
          <div className="w-[35px] h-[35px] rounded-full bg-[#F1F4F7] shadow-[0_0_2px_rgba(0,0,0,0.25)] flex items-center justify-center shrink-0">
            <ShoppingCart className="w-4 h-4 text-[#4D4D4D]" />
          </div>
          <span className="text-[#F1F4F7] text-xl font-bold leading-none border-b border-[#F1F4F7] pb-1 ml-3">
            Order
          </span>
        </div>

        {/* Bottom Metric Cluster */}
        <div className="mt-4 flex items-end justify-between">
          <div className="flex flex-col space-y-1">
            <span className="text-[#F1F4F7] text-xs font-bold leading-tight">
              {revenueTk.toLocaleString()} Tk
            </span>
            <div className="flex items-center gap-1">
              <span className="text-[#F1F4F7] text-xs font-bold leading-tight">
                {growthPercentage}%
              </span>
              <ArrowUp className="w-4 h-4 text-[#22B573] stroke-[3]" />
            </div>
          </div>

          <div className="w-[75px] h-[35px] rounded-[5px] bg-[#22B573] flex items-center justify-center text-[#F2F2F2] text-xl font-bold shadow-xs">
            {totalOrders}
          </div>
        </div>
      </div>

      {/* 2. Right Trend Line Chart Panel */}
      <div className="flex-1 bg-[#F1F4F7] rounded-[5px] px-4 py-2.5 min-h-[130px] flex flex-col justify-between relative overflow-hidden">
        {/* Chart Header / Hover Tooltip Indicator */}
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold text-[#4D4D4D] uppercase tracking-wider">
            Intraday Order Velocity
          </span>
          {hoveredIndex !== null && trendPoints[hoveredIndex] ? (
            <div className="bg-white/90 backdrop-blur-xs px-2 py-0.5 rounded text-[11px] font-bold text-[#0C3B79] border border-[#CBD5E1] shadow-2xs">
              {trendPoints[hoveredIndex].label}:{" "}
              <span className="text-[#1877F2]">
                {trendPoints[hoveredIndex].orders} orders
              </span>{" "}
              ({trendPoints[hoveredIndex].revenueTk.toLocaleString()} Tk)
            </div>
          ) : (
            <span className="text-[10px] text-[#64748B]">Real-time trend</span>
          )}
        </div>

        {/* Chart Plot Area with Y-Axis */}
        <div className="flex items-center gap-2 my-1">
          {/* Y-Axis Ticks */}
          <div className="flex flex-col justify-between h-[65px] text-[10px] font-bold text-[#4D4D4D] select-none py-0.5 shrink-0">
            <span>100</span>
            <span>50</span>
            <span>25</span>
          </div>

          {/* SVG Line / Sparkline Canvas */}
          <div className="flex-1 h-[65px] relative">
            <svg
              viewBox={`0 0 ${width} ${height}`}
              className="w-full h-full overflow-visible"
              preserveAspectRatio="none"
            >
              {/* Subtle Horizontal Reference Grid Lines */}
              <line x1="10" y1="12" x2={width - 10} y2="12" stroke="#E2E8F0" strokeWidth="0.75" strokeDasharray="3 3" />
              <line x1="10" y1="35" x2={width - 10} y2="35" stroke="#E2E8F0" strokeWidth="0.75" strokeDasharray="3 3" />
              <line x1="10" y1="58" x2={width - 10} y2="58" stroke="#E2E8F0" strokeWidth="0.75" strokeDasharray="3 3" />

              {/* Main Trend Line */}
              <path
                d={pathD}
                fill="none"
                stroke="#0071BC"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Interactive Data Dots */}
              {points.map((p, idx) => (
                <circle
                  key={idx}
                  cx={p.x}
                  cy={p.y}
                  r={hoveredIndex === idx ? 4.5 : 2.5}
                  fill={hoveredIndex === idx ? "#0071BC" : "#FFFFFF"}
                  stroke="#0071BC"
                  strokeWidth="1.5"
                  className="cursor-pointer transition-all"
                  onMouseEnter={() => setHoveredIndex(idx)}
                  onMouseLeave={() => setHoveredIndex(null)}
                />
              ))}
            </svg>
          </div>
        </div>

        {/* X-Axis Ticks (Bottom) */}
        <div className="flex items-center justify-between pl-8 pr-3 text-[10px] font-bold text-[#4D4D4D]">
          {trendPoints.map((pt, idx) => (
            <span
              key={idx}
              className={`cursor-pointer transition-colors ${
                hoveredIndex === idx ? "text-[#0071BC] font-black" : ""
              }`}
              onMouseEnter={() => setHoveredIndex(idx)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {pt.label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
