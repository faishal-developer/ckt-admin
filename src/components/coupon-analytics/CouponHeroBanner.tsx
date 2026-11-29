"use client";

import React from "react";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import { CouponKpiCardItem } from "@/types/couponAnalytics";

interface CouponHeroBannerProps {
  cards: CouponKpiCardItem[];
}

export const CouponHeroBanner: React.FC<CouponHeroBannerProps> = ({ cards }) => {
  return (
    <div
      className="w-full max-w-[1080px] mx-auto min-h-[270px] rounded-[10px] px-[30px] pt-[20px] pb-[20px] text-white shadow-md relative overflow-hidden"
      style={{
        background: "linear-gradient(112deg, #1877F2 0%, #822DFF 100%)",
      }}
    >
      {/* Top Header Row inside Banner */}
      <div className="relative flex items-center justify-between">
        {/* Top-Left Metadata Pill */}
        <div className="w-[175px] h-[20px] rounded-[9px] bg-white/20 flex items-center justify-center shrink-0">
          <span className="text-[11px] font-medium text-white tracking-wide">
            Active Product: 1250
          </span>
        </div>

        {/* Center Title Block */}
        <div className="absolute left-1/2 -translate-x-1/2 text-center pointer-events-none">
          <h1 className="text-[24px] font-bold text-white tracking-tight leading-none">
            Coupon Analytics
          </h1>
          <p className="text-[12px] text-[#CCFFFF] mt-0.5 font-normal">
            Track individual orders and coupon usage
          </p>
        </div>

        {/* Right spacing anchor */}
        <div className="w-[175px] hidden sm:block" />
      </div>

      {/* 8 KPI Cards Grid */}
      <div className="mt-[20px] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-[20px] gap-y-[21px]">
        {cards.map((card) => {
          const isUp = card.trendDirection === "up";
          const arrowColor = isUp ? "#25D366" : "#FF3300";

          return (
            <div
              key={card.id}
              className={`w-full max-w-[240px] h-[75px] rounded-[5px] ${
                card.bgClass || "bg-white"
              } px-[20px] py-[12px] flex items-center justify-between shadow-xs transition-transform hover:-translate-y-0.5`}
            >
              {/* Left Metric Stack */}
              <div className="flex flex-col justify-between h-full">
                <span className="text-[14px] font-semibold text-[#585858] leading-none">
                  {card.title}
                </span>
                <span className="text-[22px] font-extrabold text-[#1877F2] leading-none mt-1 tracking-tight">
                  {card.value}
                </span>
              </div>

              {/* Right Trend Stack */}
              <div className="flex flex-col items-end justify-between h-full">
                <div className="flex items-center gap-0.5">
                  {isUp ? (
                    <ArrowUpRight
                      size={12}
                      className="shrink-0"
                      style={{ color: arrowColor }}
                    />
                  ) : (
                    <ArrowDownRight
                      size={12}
                      className="shrink-0"
                      style={{ color: arrowColor }}
                    />
                  )}
                </div>
                <span
                  className="text-[11px] font-bold leading-none"
                  style={{ color: card.trendColor }}
                >
                  {card.trendPercentage}
                </span>
                <span className="text-[11px] font-medium text-[#808080] leading-none">
                  {card.comparisonCount}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
