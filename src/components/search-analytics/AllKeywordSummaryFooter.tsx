"use client";

import React from "react";
import { KeywordTableSummary } from "@/types/searchAnalytics";
import { MOCK_ALL_KEYWORD_SUMMARY } from "@/data/mockKeywordLogData";

interface AllKeywordSummaryFooterProps {
  summary?: KeywordTableSummary;
}

export const AllKeywordSummaryFooter: React.FC<AllKeywordSummaryFooterProps> = ({
  summary = MOCK_ALL_KEYWORD_SUMMARY,
}) => {
  const items = [
    { label: "Total Keyword", value: summary.totalKeyword },
    { label: "Total User", value: summary.totalUser },
    { label: "Unique User", value: summary.uniqueUser },
    { label: "Total Match", value: summary.totalMatch },
    { label: "Total Not Match", value: summary.totalNotMatch },
    { label: "Result Count", value: summary.resultCount },
  ];

  return (
    <div className="w-full min-h-[90px] rounded-[5px] bg-[#F9FAFB] shadow-[0_0_1px_rgba(0,0,0,0.2)] px-4 sm:px-5 py-3 select-none">
      {/* 1. Top Column Labels Row */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 items-center text-center text-xs font-medium text-[#4D4D4D]">
        {items.map((item) => (
          <span key={item.label} className="truncate">
            {item.label}
          </span>
        ))}
      </div>

      {/* 2. Horizontal Divider */}
      <div className="my-2 border-t border-slate-300/60" />

      {/* 3. Bottom White Metric Pills Row */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 items-center justify-items-center">
        {items.map((item) => (
          <div
            key={item.label}
            className="w-[101px] h-[34px] rounded-[5px] bg-white flex items-center justify-center text-sm font-bold text-[#4D4D4D] shadow-2xs border border-slate-200/30"
          >
            {item.value.toLocaleString()}
          </div>
        ))}
      </div>
    </div>
  );
};
