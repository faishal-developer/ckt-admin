"use client";

import React from "react";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import { PackageDiscountKpiCard } from "./types";

interface PackageDiscountHeroProps {
  kpis: PackageDiscountKpiCard[];
}

export const PackageDiscountHero: React.FC<PackageDiscountHeroProps> = ({ kpis }) => {
  return (
    <section className="w-full max-w-[1080px] mx-auto min-h-[270px] rounded-[10px] bg-gradient-to-br from-[#1877F2] to-[#822DFF] px-[30px] pt-[18px] pb-[20px] shadow-md flex flex-col justify-between">
      {/* Top Header Row inside Banner */}
      <div className="relative flex items-center justify-center w-full">
        {/* Top-Left Metadata Pill */}
        <div className="hidden sm:flex absolute left-0 w-[200px] h-[20px] rounded-[9px] bg-white/20 items-center justify-center">
          <span className="text-[11px] font-medium text-white tracking-wide">
            Total Package Number: 1250
          </span>
        </div>

        {/* Center Title Block */}
        <div className="text-center">
          <h1 className="text-[24px] font-bold text-white tracking-tight leading-tight">
            Package Discount Insights
          </h1>
          <p className="text-[12px] text-[#CCFFFF] font-medium mt-0.5">
            Real-time analytics and performance tracking
          </p>
        </div>
      </div>

      {/* 8 KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-[20px] gap-y-[21px] mt-[20px]">
        {kpis.map((kpi) => {
          const isNegative = !kpi.trendPositive;
          return (
            <div
              key={kpi.id}
              className="w-full sm:w-[240px] h-[75px] rounded-[5px] bg-white px-[20px] py-[12px] flex items-center justify-between shadow-xs hover:shadow-md transition-shadow"
            >
              {/* Left Stack */}
              <div className="flex flex-col justify-center">
                <span className="text-[14px] font-semibold text-[#585858] leading-none">
                  {kpi.title}
                </span>
                <span className="text-[22px] font-extrabold text-[#1877F2] mt-1 leading-none tracking-tight">
                  {kpi.value}
                </span>
              </div>

              {/* Right Trend Stack */}
              <div className="flex flex-col items-end justify-between h-full">
                {/* Diagonal Arrow */}
                {isNegative ? (
                  <ArrowDownRight
                    className="w-[12px] h-[12px]"
                    style={{ color: kpi.arrowColor }}
                    strokeWidth={2.75}
                  />
                ) : (
                  <ArrowUpRight
                    className="w-[12px] h-[12px]"
                    style={{ color: kpi.arrowColor }}
                    strokeWidth={2.75}
                  />
                )}

                {/* Percentage Delta */}
                <span
                  className="text-[11px] font-bold leading-none"
                  style={{ color: kpi.deltaColor }}
                >
                  {kpi.trendPercentage}
                </span>

                {/* Comparison Count */}
                <span className="text-[11px] font-medium text-[#808080] leading-none">
                  {kpi.comparisonCount}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
