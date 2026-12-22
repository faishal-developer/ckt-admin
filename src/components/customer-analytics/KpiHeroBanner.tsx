"use client";

import React from "react";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import { CUSTOMER_KPIS } from "@/data/mock-customer-analytics";

export const KpiHeroBanner: React.FC = () => {
  return (
    <div className="w-full rounded-[10px] px-4 sm:px-6 py-3.5 bg-gradient-to-br from-[#1877F2] to-[#822DFF] shadow-sm">
      {/* Centered Header */}
      <div className="text-center">
        <h1 className="text-[24px] font-bold text-white tracking-tight">
          Customer Analytics
        </h1>
        <p className="text-[12px] text-[#CCFFFF] mt-1 font-medium">
          Deep dive into user behavior, retention, and conversion metrics
        </p>
      </div>

      {/* KPI Cards Grid */}
      <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3">
        {CUSTOMER_KPIS.map((kpi) => (
          <div
            key={kpi.id}
            className="bg-white rounded-[5px] px-3.5 py-1.5 h-[56px] flex flex-col justify-between shadow-2xs hover:shadow-xs transition-shadow"
          >
            {/* Top Row: Label & Delta */}
            <div className="flex items-center justify-between">
              <span className="text-[13px] font-medium text-[#585858] truncate">
                {kpi.label}
              </span>
              <div
                className={`flex items-center text-[12px] font-semibold gap-0.5 ${
                  kpi.isPositive ? "text-[#25D366]" : "text-[#FF3300]"
                }`}
              >
                <span>{kpi.change}</span>
                {kpi.isPositive ? (
                  <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
                ) : (
                  <ArrowDownRight className="w-3.5 h-3.5 stroke-[2.5]" />
                )}
              </div>
            </div>

            {/* Bottom Row: Value & Previous Comparison */}
            <div className="flex items-baseline justify-between">
              <span className="text-[22px] font-bold text-[#1877F2] leading-none">
                {kpi.value}
              </span>
              <span className="text-[12px] text-[#808080] font-medium">
                {kpi.previousValue}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
