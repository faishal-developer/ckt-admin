"use client";

import React from "react";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import {
  ACTIVE_PRODUCT_COUNT,
  MOCK_PRODUCT_VIEW_KPIS,
} from "@/data/mockProductViewAnalyticsData";

export const ProductViewHeroBanner: React.FC = () => {
  return (
    <div className="w-full min-h-[270px] rounded-[10px] bg-gradient-to-br from-[#1877F2] to-[#822DFF] px-6 sm:px-[30px] pt-[18px] pb-[20px] shadow-sm select-none relative">
      {/* Top Header Row with absolute/flex badge alignment */}
      <div className="relative w-full flex flex-col items-center">
        {/* Context Badge on Left */}
        <div className="sm:absolute left-0 top-0 mb-2 sm:mb-0">
          <span className="text-sm font-bold text-white tracking-wide">
            Active Product : {ACTIVE_PRODUCT_COUNT.toLocaleString()}
          </span>
        </div>

        {/* Centered Main Title & Subtitle */}
        <h1 className="text-2xl font-bold text-white tracking-tight text-center">
          Product View Analytics
        </h1>
        <p className="text-xs font-medium text-[#CCFFFF] text-center mt-1.5">
          Real-time customer behavior, engagement, and conversion metrics
        </p>
      </div>

      {/* 8 KPI Metric Cards Grid: 2 rows x 4 cols */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-[20px] gap-y-[21px] mt-5">
        {MOCK_PRODUCT_VIEW_KPIS.map((kpi) => {
          const isUp = kpi.trend === "up";
          return (
            <div
              key={kpi.id}
              className="h-[75px] rounded-[5px] bg-white px-4 py-3 flex flex-col justify-between transition hover:shadow-md cursor-default"
            >
              {/* Top Label */}
              <div className="text-xs font-semibold text-[#585858] text-center truncate">
                {kpi.label}
              </div>

              {/* Bottom Row: Trend Arrow + Metric Value */}
              <div className="flex items-center justify-between px-1">
                {isUp ? (
                  <ArrowUpRight className="size-4 text-[#25D366] stroke-[2.5] shrink-0" />
                ) : (
                  <ArrowDownRight className="size-4 text-[#FF3300] stroke-[2.5] shrink-0" />
                )}
                <span className="text-[22px] leading-none font-bold text-[#1877F2]">
                  {kpi.value}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
