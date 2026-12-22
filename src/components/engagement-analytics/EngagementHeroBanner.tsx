"use client";

import React from "react";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import { ENGAGEMENT_KPIS } from "@/services/engagementAnalyticsService";

export const EngagementHeroBanner: React.FC = () => {
  return (
    <div className="w-full rounded-[10px] px-4 sm:px-6 py-3.5 text-white shadow-md bg-gradient-to-br from-[#1877F2] to-[#822DFF]">
      {/* Top Header Row with Left Badge and Centered Title/Subtitle */}
      <div className="relative flex flex-col md:flex-row items-center justify-between pb-3 border-b border-white/15 gap-2.5">
        {/* Left Badge */}
        <div className="md:absolute md:left-0 top-0 flex items-center">
          <span className="px-3.5 py-1 rounded-[9px] bg-white/10 text-xs font-semibold text-white tracking-wide border border-white/15 shadow-xs">
            Active Product: 1250
          </span>
        </div>

        {/* Center Title & Subtitle */}
        <div className="text-center w-full">
          <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
            Customer Engagement Analytics
          </h1>
          <p className="text-xs sm:text-[13px] font-normal text-[#CCFFFF] mt-1">
            Deep dive into user behavior and conversions
          </p>
        </div>
      </div>

      {/* KPI Metric Grid (2 Rows x 4 Columns = 8 White Cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 mt-3">
        {ENGAGEMENT_KPIS.map((metric) => (
          <div
            key={metric.id}
            className="h-[56px] bg-white rounded-[5px] px-3.5 py-1.5 flex items-center justify-between shadow-xs transition-transform hover:-translate-y-0.5 duration-150"
          >
            {/* Left: Label & Main Value */}
            <div className="flex flex-col justify-center">
              <span className="text-[12px] font-medium text-[#4D4D4D]">
                {metric.label}
              </span>
              <span className="text-[20px] font-bold text-[#1877F2] leading-tight">
                {metric.value}
              </span>
            </div>

            {/* Right: Trend Arrow & Sub-trend Value */}
            <div className="flex flex-col items-end justify-center text-right">
              <div
                className={`flex items-center text-[11px] font-bold ${
                  metric.isPositive ? "text-[#25D366]" : "text-[#FF3300]"
                }`}
              >
                <span>{metric.change}</span>
                {metric.isPositive ? (
                  <ArrowUpRight className="w-3.5 h-3.5 ml-0.5 stroke-[2.5]" />
                ) : (
                  <ArrowDownRight className="w-3.5 h-3.5 ml-0.5 stroke-[2.5]" />
                )}
              </div>
              <span className="text-[11px] font-medium text-[#808080] mt-0.5">
                {metric.subTrendValue}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
