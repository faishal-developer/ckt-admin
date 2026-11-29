"use client";

import React from "react";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import { FlashSaleKpiCard } from "./types";

interface FlashSaleInsightsBannerProps {
  kpis: FlashSaleKpiCard[];
}

export const FlashSaleInsightsBanner: React.FC<FlashSaleInsightsBannerProps> = ({ kpis }) => {
  return (
    <section className="w-full rounded-[10px] bg-gradient-to-br from-[#1877F2] to-[#822DFF] px-6 sm:px-8 py-6 shadow-md">
      {/* Header (Centered) */}
      <div className="text-center">
        <h1 className="text-white font-bold text-2xl sm:text-[26px] tracking-tight">
          Flash Sale Insights
        </h1>
        <p className="text-[#CCFFFF] text-sm font-medium mt-1">
          Real-time campaign performance and analytics
        </p>
      </div>

      {/* 8-Card KPI Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mt-6">
        {kpis.map((kpi) => {
          const isNegative = kpi.trendPositive === false;
          const arrowColor = kpi.arrowColor || (isNegative ? "#FF3300" : "#25D366");
          const textColor = kpi.trendColor || (isNegative ? "#FF3300" : "#25D366");

          return (
            <div
              key={kpi.id}
              className="bg-white rounded-[5px] p-4 min-h-[75px] flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow"
            >
              {/* Top-left label */}
              <span className="text-sm font-medium text-[#585858]">
                {kpi.label}
              </span>

              {/* Bottom row: Primary metric & trend comparison */}
              <div className="flex items-baseline justify-between mt-2">
                <span className="text-2xl font-bold text-[#1877F2] tracking-tight">
                  {kpi.value}
                </span>

                {kpi.trendText && (
                  <div className="flex items-center gap-0.5">
                    {kpi.hasArrow && (
                      isNegative ? (
                        <ArrowDownRight
                          className="w-4 h-4"
                          style={{ color: arrowColor }}
                          strokeWidth={2.5}
                        />
                      ) : (
                        <ArrowUpRight
                          className="w-4 h-4"
                          style={{ color: arrowColor }}
                          strokeWidth={2.5}
                        />
                      )
                    )}
                    <span
                      className="text-xs sm:text-sm font-bold"
                      style={{ color: textColor }}
                    >
                      {kpi.trendText}
                    </span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
