"use client";

import React from "react";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import { SearchKpiCard } from "@/types/searchAnalytics";
import { MOCK_SEARCH_KPIS } from "@/data/mockSearchAnalyticsData";

export const SearchAnalyticsHero: React.FC = () => {
  return (
    <div
      className="w-full rounded-[10px] py-3.5 px-4 sm:px-8 shadow-md flex flex-col justify-between"
      style={{
        background: "linear-gradient(135deg, #1877F2 0%, #822DFF 100%)",
      }}
    >
      {/* Centered Header Block */}
      <div className="text-center">
        <h1 className="text-white font-bold text-2xl tracking-tight">
          Search Analytics & Insights
        </h1>
        <p className="text-[#CCFFFF] text-xs mt-1 font-medium">
          Track and optimize how customers find products.
        </p>
      </div>

      {/* 4 × 2 Grid of White KPI Sub-Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 px-2 sm:px-6 mt-3">
        {MOCK_SEARCH_KPIS.map((kpi: SearchKpiCard) => {
          const isUp = kpi.trend === "up";
          const TrendIcon = isUp ? ArrowUpRight : ArrowDownRight;

          return (
            <div
              key={kpi.id}
              className="w-full h-[56px] rounded-[5px] bg-white px-4 py-1.5 flex flex-col justify-between shadow-xs hover:shadow-md transition-shadow"
            >
              {/* Top Row: Label */}
              <div className="text-right">
                <span className="text-xs font-medium text-[#4D4D4D] truncate block leading-tight">
                  {kpi.label}
                </span>
              </div>

              {/* Bottom Row: Trend Arrow (left) + Value (right) */}
              <div className="flex items-center justify-between">
                <div
                  className="w-5 h-5 rounded-full flex items-center justify-center shrink-0"
                  style={{
                    backgroundColor: isUp ? "#25D3661A" : "#FF3B301A",
                    color: kpi.trendColor,
                  }}
                  title={isUp ? "Trending Up" : "Trending Down"}
                >
                  <TrendIcon className="size-3.5" />
                </div>

                <span className="text-xl font-bold text-[#1877F2] tracking-tight leading-tight">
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
