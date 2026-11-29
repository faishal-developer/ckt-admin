"use client";

import React from "react";
import { CustomerSummaryTotals } from "@/types/customer-analytics";

interface CustomerSummaryFooterCardProps {
  totals: CustomerSummaryTotals;
}

export const CustomerSummaryFooterCard: React.FC<CustomerSummaryFooterCardProps> = ({
  totals,
}) => {
  const fields = [
    { label: "View / Full View", value: totals.viewFullView },
    { label: "Add to Wish", value: totals.addWish },
    { label: "Visitor / Avg Eng Time", value: totals.visitorAvgEng },
    { label: "Total Cart", value: totals.totalCart },
    { label: "Order Value", value: totals.orderValue },
    { label: "Total Order", value: totals.totalOrder },
    { label: "Total Cancel", value: totals.totalCancel },
  ];

  return (
    <div className="w-full bg-[#F9FAFB] border border-[#9CA3AF] rounded-[10px] p-4 text-center">
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4 pb-2.5 text-xs font-semibold text-[#808080] border-b border-[#9CA3AF]">
        {fields.map((f, i) => (
          <div key={i}>{f.label}</div>
        ))}
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4 pt-2.5">
        {fields.map((f, i) => (
          <div
            key={i}
            className="h-[34px] bg-white rounded-[5px] flex items-center justify-center text-[15px] font-bold text-[#4D4D4D] shadow-2xs"
          >
            {f.value}
          </div>
        ))}
      </div>
    </div>
  );
};
