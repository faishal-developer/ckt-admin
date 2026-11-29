'use client';

import React from 'react';
import { LoyaltySummaryTotals } from './types';
import { formatBDT } from './loyaltyEngine';

interface LoyaltySummaryFooterProps {
  totals: LoyaltySummaryTotals;
}

export const LoyaltySummaryFooter: React.FC<LoyaltySummaryFooterProps> = ({
  totals,
}) => {
  return (
    <div className="w-full bg-[#F9FAFB] rounded-[8px] p-4 border border-[#E2E8F0] shadow-xs space-y-3">
      {/* Header / Summary Label */}
      <div className="flex items-center justify-between text-[13px] font-semibold text-[#4D4D4D]">
        <span>Loyalty Summary &amp; Impact Totals</span>
        <span className="text-[11px] font-normal text-[#808080]">
          Aggregated across all registered tiers
        </span>
      </div>

      <div className="h-[1px] w-full bg-[#E2E8F0]" />

      {/* 4 Summary Value Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {/* Total Loyal Customers */}
        <div className="bg-white rounded-[6px] p-2.5 border border-[#E2E8F0] shadow-2xs">
          <div className="text-[11px] text-[#777777] font-medium">
            Active Loyal Customers
          </div>
          <div className="text-[18px] font-bold text-[#4D4D4D] mt-0.5">
            {totals.activeLoyalCustomers}
          </div>
        </div>

        {/* Total Loyalty Orders */}
        <div className="bg-white rounded-[6px] p-2.5 border border-[#E2E8F0] shadow-2xs">
          <div className="text-[11px] text-[#777777] font-medium">
            Loyalty Orders Placed
          </div>
          <div className="text-[18px] font-bold text-[#4D4D4D] mt-0.5">
            {formatBDT(totals.totalOrders)}
          </div>
        </div>

        {/* Total Loyalty Discount (BDT) */}
        <div className="bg-white rounded-[6px] p-2.5 border border-[#E2E8F0] shadow-2xs">
          <div className="text-[11px] text-[#777777] font-medium">
            Total Discount Granted
          </div>
          <div className="text-[18px] font-bold text-[#25D366] mt-0.5">
            ৳ {formatBDT(totals.totalDiscountBDT)}
          </div>
        </div>

        {/* Total Loyal Order Value (BDT) */}
        <div className="bg-white rounded-[6px] p-2.5 border border-[#E2E8F0] shadow-2xs">
          <div className="text-[11px] text-[#777777] font-medium">
            Total Loyal Order Value
          </div>
          <div className="text-[18px] font-bold text-[#1877F2] mt-0.5">
            ৳ {formatBDT(totals.totalOrderValueBDT)}
          </div>
        </div>
      </div>
    </div>
  );
};
