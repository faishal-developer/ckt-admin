"use client";

import React, { useState } from "react";
import { Sparkles, Tag, TrendingUp, DollarSign } from "lucide-react";
import { CouponBarItem } from "@/types/couponAnalytics";

interface CouponBarGraphProps {
  bars: CouponBarItem[];
}

export const CouponBarGraph: React.FC<CouponBarGraphProps> = ({ bars }) => {
  const [hoveredBarId, setHoveredBarId] = useState<string | null>(null);

  // Take the first 5 bars to match the 5-column specification
  const displayBars = bars.slice(0, 5);

  return (
    <div className="w-full max-w-[1080px] mx-auto mt-[69px]">
      <div
        className="w-full h-[367px] rounded-[4px] bg-[#F8FAFC] shadow-[0px_1px_1px_rgba(0,0,0,0.25)] p-[4px] relative flex items-end justify-between overflow-visible"
        role="region"
        aria-label="Coupon Usage Vertical Bar Chart"
      >
        {displayBars.map((bar) => {
          const isPeak = bar.isPeak;
          const isHovered = hoveredBarId === bar.id;
          const barColor = isPeak ? "#22C55E" : "#BBF7D0";

          // Calculate height: if peak, 359px; otherwise proportional or explicit heightPx
          const computedHeight = isPeak
            ? 359
            : Math.max(30, Math.min(359, bar.heightPx || Math.round((bar.uses / 910) * 359)));

          return (
            <div
              key={bar.id}
              className="relative flex flex-col justify-end items-center group cursor-pointer"
              style={{
                width: "211.2px",
                height: "359px",
              }}
              onMouseEnter={() => setHoveredBarId(bar.id)}
              onMouseLeave={() => setHoveredBarId(null)}
            >
              {/* Interactive Tooltip on Hover */}
              {isHovered && (
                <div
                  className="absolute bottom-[calc(100%+8px)] z-40 bg-[#1A1F26] text-white rounded-[6px] shadow-xl p-3 w-[220px] pointer-events-none text-left animate-in fade-in zoom-in-95 duration-150 border border-white/10"
                  style={{
                    left: "50%",
                    transform: "translateX(-50%)",
                  }}
                >
                  <div className="flex items-center justify-between pb-1.5 border-b border-white/10 mb-2">
                    <span className="font-bold text-xs text-[#22C55E] flex items-center gap-1">
                      <Tag size={12} />
                      {bar.code}
                    </span>
                    {isPeak && (
                      <span className="bg-[#22C55E]/20 text-[#22C55E] text-[10px] font-bold px-1.5 py-0.5 rounded">
                        Peak
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-gray-300 font-medium line-clamp-1 mb-2">
                    {bar.name}
                  </p>

                  <div className="space-y-1 text-[11px]">
                    <div className="flex justify-between items-center text-gray-300">
                      <span>Redemptions:</span>
                      <span className="font-bold text-white">{bar.uses.toLocaleString()} uses</span>
                    </div>
                    <div className="flex justify-between items-center text-gray-300">
                      <span>Discount Given:</span>
                      <span className="font-bold text-[#FF928A]">৳{bar.discountGiven.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between items-center text-gray-300">
                      <span>Order Revenue:</span>
                      <span className="font-bold text-[#3CC3DF]">৳{bar.revenueGenerated.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Peak Bar Top Callout Badge */}
              {isPeak && (
                <div className="absolute top-2 z-20 flex flex-col items-center pointer-events-none">
                  <div className="bg-white/95 backdrop-blur-xs text-[#15803D] px-2.5 py-1 rounded-full shadow-md flex items-center gap-1.5 border border-[#22C55E]/30 animate-pulse">
                    <Sparkles size={12} className="text-[#22C55E]" />
                    <span className="text-[11px] font-extrabold tracking-wide uppercase">
                      Highest Used
                    </span>
                  </div>
                  <span className="text-[10px] font-bold text-white mt-1 drop-shadow-sm">
                    {bar.code} • {bar.uses} Redemptions
                  </span>
                </div>
              )}

              {/* Usage Count Label above bar (for standard bars) or top inside */}
              {!isPeak && (
                <div
                  className="mb-1.5 text-center font-bold text-[13px] text-[#4D4D4D] transition-transform group-hover:scale-110"
                >
                  {bar.uses}
                </div>
              )}

              {/* The Vertical Bar */}
              <div
                className="w-full rounded-t-[2px] transition-all duration-300 flex flex-col justify-between items-center relative overflow-hidden group-hover:brightness-95"
                style={{
                  height: `${computedHeight}px`,
                  backgroundColor: barColor,
                }}
              >
                {/* Subtle top gloss line */}
                <div className="w-full h-[2px] bg-white/40" />

                {/* Inside count for peak bar */}
                {isPeak && (
                  <div className="mt-14 font-extrabold text-[28px] text-white tracking-tight drop-shadow-md">
                    {bar.uses}
                  </div>
                )}

                {/* Base Coupon Code Badge */}
                <div className="mb-2 w-[calc(100%-16px)] py-1 px-2 rounded-[3px] bg-white/80 backdrop-blur-xs text-center border border-black/5 shadow-2xs group-hover:bg-white transition-colors">
                  <span className="font-bold text-[12px] text-[#4D4D4D] tracking-wider block truncate">
                    {bar.code}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Chart Footer Legend & Quick Summary */}
      <div className="mt-3 flex flex-wrap items-center justify-between text-xs text-[#808080] px-1">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 rounded-[2px] bg-[#22C55E] inline-block shadow-2xs" />
            <span className="font-medium text-[#4D4D4D]">Highest Used Peak Code</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-3.5 h-3.5 rounded-[2px] bg-[#BBF7D0] inline-block shadow-2xs" />
            <span className="font-medium text-[#4D4D4D]">Standard Usage Vouchers</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1">
            <TrendingUp size={13} className="text-[#25D366]" />
            Peak volume: <strong className="text-[#4D4D4D]">910 uses (MEGA2026)</strong>
          </span>
          <span className="hidden sm:inline text-gray-300">•</span>
          <span className="flex items-center gap-1">
            <DollarSign size={13} className="text-[#1877F2]" />
            Aggregate revenue: <strong className="text-[#4D4D4D]">৳2,279,000</strong>
          </span>
        </div>
      </div>
    </div>
  );
};
