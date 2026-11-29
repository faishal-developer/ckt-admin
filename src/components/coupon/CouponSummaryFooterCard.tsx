"use client";

import React from "react";
import { CouponAggregateMetrics } from "./types";

interface CouponSummaryFooterCardProps {
  metrics: CouponAggregateMetrics;
  className?: string;
}

export const CouponSummaryFooterCard: React.FC<CouponSummaryFooterCardProps> = ({
  metrics,
  className = "",
}) => {
  return (
    <div
      className={`w-full max-w-[1080px] mx-auto h-[90px] bg-[#F9FAFB] rounded-[5px] shadow-[0_0_1px_rgba(0,0,0,0.25)] px-6 py-2.5 flex flex-col justify-between ${className}`}
    >
      {/* Top Labels Row */}
      <div className="grid grid-cols-[150px_150px_240px_280px] justify-between items-center text-[13px] font-medium text-[#4D4D4D] px-3">
        <div>Total Coupons</div>
        <div>Total Usage</div>
        <div>Total Discount / Order Value</div>
        <div>Total Customer / Unique Customer</div>
      </div>

      {/* Horizontal Divider */}
      <div className="w-full h-[1px] bg-[#4D4D4D]" />

      {/* Bottom White Value Boxes Row */}
      <div className="grid grid-cols-[150px_150px_240px_280px] justify-between items-center px-3">
        {/* Total Coupons Value */}
        <div>
          <div className="w-[101px] h-[34px] bg-white rounded-[5px] flex items-center justify-center text-[16px] font-bold text-[#4D4D4D] shadow-xs">
            {metrics.totalCoupons.toLocaleString()}
          </div>
        </div>

        {/* Total Usage Value */}
        <div>
          <div className="w-[101px] h-[34px] bg-white rounded-[5px] flex items-center justify-center text-[16px] font-bold text-[#4D4D4D] shadow-xs">
            {metrics.totalUsage.toLocaleString()}
          </div>
        </div>

        {/* Total Discount / Order Value */}
        <div className="flex items-center gap-[11px]">
          <div className="w-[101px] h-[34px] bg-white rounded-[5px] flex items-center justify-center text-[16px] font-bold text-[#4D4D4D] shadow-xs">
            {metrics.totalDiscount.toLocaleString()}
          </div>
          <div className="w-[101px] h-[34px] bg-white rounded-[5px] flex items-center justify-center text-[16px] font-bold text-[#4D4D4D] shadow-xs">
            {metrics.orderValue.toLocaleString()}
          </div>
        </div>

        {/* Total Customer / Unique Customer */}
        <div className="flex items-center gap-[11px]">
          <div className="w-[101px] h-[34px] bg-white rounded-[5px] flex items-center justify-center text-[16px] font-bold text-[#4D4D4D] shadow-xs">
            {metrics.totalCustomers.toLocaleString()}
          </div>
          <div className="w-[101px] h-[34px] bg-white rounded-[5px] flex items-center justify-center text-[16px] font-bold text-[#4D4D4D] shadow-xs">
            {metrics.uniqueCustomers.toLocaleString()}
          </div>
        </div>
      </div>
    </div>
  );
};
