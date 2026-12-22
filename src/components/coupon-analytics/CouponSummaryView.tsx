"use client";

import React from "react";
import {
  TrendingUp,
  Percent,
  Users,
  Award,
  CircleDollarSign,
  ArrowUpRight,
} from "lucide-react";
import { CouponSummaryMetrics } from "@/types/couponAnalytics";

interface CouponSummaryViewProps {
  summary: CouponSummaryMetrics;
}

export const CouponSummaryView: React.FC<CouponSummaryViewProps> = ({ summary }) => {
  return (
    <div className="w-full max-w-[1080px] mx-auto mt-[40px] space-y-6">
      {/* Top 4 Summary Metric Highlights */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Metric 1 */}
        <div className="bg-white border border-slate-200 rounded-[5px] p-4 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#808080]">Campaign ROI</span>
            <div className="w-7 h-7 rounded-full bg-[#25D366]/10 flex items-center justify-center text-[#25D366]">
              <TrendingUp size={15} />
            </div>
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-extrabold text-[#4D4D4D]">
              {summary.roiPercentage}%
            </span>
            <span className="text-xs font-bold text-[#25D366] flex items-center">
              <ArrowUpRight size={12} />
              +42.8%
            </span>
          </div>
          <p className="text-[11px] text-[#808080] mt-1">
            Generated ৳8.15 revenue per ৳1 discount given
          </p>
        </div>

        {/* Metric 2 */}
        <div className="bg-white border border-slate-200 rounded-[5px] p-4 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#808080]">Conversion Rate</span>
            <div className="w-7 h-7 rounded-full bg-[#1877F2]/10 flex items-center justify-center text-[#1877F2]">
              <Percent size={15} />
            </div>
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-extrabold text-[#1877F2]">
              {summary.couponConversionRate}%
            </span>
            <span className="text-xs font-bold text-[#25D366] flex items-center">
              <ArrowUpRight size={12} />
              +3.2%
            </span>
          </div>
          <p className="text-[11px] text-[#808080] mt-1">
            Shoppers completing checkout with promo code
          </p>
        </div>

        {/* Metric 3 */}
        <div className="bg-white border border-slate-200 rounded-[5px] p-4 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#808080]">Avg Order Value</span>
            <div className="w-7 h-7 rounded-full bg-[#822DFF]/10 flex items-center justify-center text-[#822DFF]">
              <CircleDollarSign size={15} />
            </div>
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-extrabold text-[#4D4D4D]">
              ৳{summary.avgOrderValueWithCoupon.toLocaleString()}
            </span>
            <span className="text-xs font-bold text-[#25D366] flex items-center">
              <ArrowUpRight size={12} />
              +18.5%
            </span>
          </div>
          <p className="text-[11px] text-[#808080] mt-1">
            Avg basket value when coupon applied
          </p>
        </div>

        {/* Metric 4 */}
        <div className="bg-white border border-slate-200 rounded-[5px] p-4 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#808080]">Total Revenue</span>
            <div className="w-7 h-7 rounded-full bg-[#25D366]/10 flex items-center justify-center text-[#25D366]">
              <Award size={15} />
            </div>
          </div>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="text-2xl font-extrabold text-[#25D366]">
              ৳{summary.totalRevenueGenerated.toLocaleString()}
            </span>
          </div>
          <p className="text-[11px] text-[#808080] mt-1">
            Gross checkout volume driven by promo campaigns
          </p>
        </div>
      </div>

      {/* Customer Segment Breakdown & Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white border border-slate-200 rounded-[5px] p-5 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0]">
            <h4 className="font-bold text-sm text-[#4D4D4D] flex items-center gap-2">
              <Users size={16} className="text-[#1877F2]" />
              Redemption by Customer Cohort
            </h4>
            <span className="text-xs text-[#808080]">Top 4 Segments</span>
          </div>

          <div className="space-y-3">
            {summary.topSegments.map((seg, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="font-medium text-[#4D4D4D]">{seg.name}</span>
                  <span className="font-bold text-[#1877F2]">
                    {seg.percentage}% ({seg.count} orders)
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-[#F1F4F7] overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${seg.percentage}%`,
                      backgroundColor:
                        idx === 0
                          ? "#22C55E"
                          : idx === 1
                          ? "#1877F2"
                          : idx === 2
                          ? "#822DFF"
                          : "#BBF7D0",
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Campaign Effectiveness Insights */}
        <div className="bg-white border border-slate-200 rounded-[5px] p-5 shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0]">
            <h4 className="font-bold text-sm text-[#4D4D4D] flex items-center gap-2">
              <Award size={16} className="text-[#25D366]" />
              Strategic Promo Takeaways
            </h4>
            <span className="text-xs text-[#25D366] font-semibold bg-[#E8FFEA] px-2 py-0.5 rounded">
              High Efficiency
            </span>
          </div>

          <div className="space-y-2 text-xs text-[#585858]">
            <div className="p-3 bg-[#F8FAFC] rounded-[4px] border border-[#E2E8F0]">
              <strong className="text-[#4D4D4D] block mb-1">
                Peak Code MEGA2026 Dominance
              </strong>
              The Circuit Point Mega 2026 festival code accounted for 37.1% of all
              discount redemptions and drove ৳1.45M in hardware kit orders with a healthy
              gross margin.
            </div>

            <div className="p-3 bg-[#F8FAFC] rounded-[4px] border border-[#E2E8F0]">
              <strong className="text-[#4D4D4D] block mb-1">
                Student Discount Retention Velocity
              </strong>
              University & STEM engineering students showed an 84% repeat purchase rate
              within 60 days of redeeming the STUDENT20 voucher.
            </div>

            <div className="p-3 bg-[#F8FAFC] rounded-[4px] border border-[#E2E8F0]">
              <strong className="text-[#4D4D4D] block mb-1">
                Free Shipping Basket Uplift
              </strong>
              Orders qualifying under FREESHIP had an average basket value 38% higher
              than baseline standard orders.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
