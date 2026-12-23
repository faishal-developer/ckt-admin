"use client";

import React from "react";
import Link from "next/link";
import { HelpCircle, User, Package } from "lucide-react";
import { LatestQuestionItem } from "@/types/dashboard";
import { MOCK_LATEST_QUESTIONS } from "@/data/mockActivityData";

interface LatestQuestionCardProps {
  items?: LatestQuestionItem[];
  isLoading?: boolean;
}

export const LatestQuestionCard: React.FC<LatestQuestionCardProps> = ({
  items = MOCK_LATEST_QUESTIONS,
  isLoading = false,
}) => {
  return (
    <div className="w-full min-h-[525px] bg-white rounded-[5px] shadow-[0_2px_10px_rgba(0,0,0,0.06)] border border-[#E2E8F0] p-2.5 sm:p-3 flex flex-col justify-between">
      {/* Header */}
      <div>
        <div className="px-1 py-1 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <HelpCircle className="w-4 h-4 text-[#1877F2]" />
            <h3 className="text-[#1877F2] font-bold text-base leading-tight">
              Latest Question
            </h3>
          </div>
          <Link
            href="/dashboard/questions"
            className="w-[100px] h-[25px] rounded-full bg-[#F1F4F7] border border-[#E2EDF4] text-[#4D4D4D] text-xs font-medium flex items-center justify-center hover:bg-[#E2EDF4] transition-colors"
          >
            View All
          </Link>
        </div>

        {/* 5 Stacked Question Cards */}
        <div className="space-y-1.5 mt-2.5">
          {isLoading
            ? Array.from({ length: 5 }).map((_, idx) => (
                <div
                  key={idx}
                  className="h-[89px] rounded-[4.5px] border border-[#E2E8F0] bg-white p-2.5 flex items-center justify-between gap-3 animate-pulse"
                >
                  <div className="w-[39px] h-[39px] rounded-[4.5px] bg-gray-200 shrink-0" />
                  <div className="flex-1 space-y-2">
                    <div className="h-3 w-32 bg-gray-200 rounded" />
                    <div className="h-3 w-48 bg-gray-200 rounded" />
                  </div>
                  <div className="w-[79px] h-[29px] rounded-full bg-gray-200 shrink-0" />
                </div>
              ))
            : items.slice(0, 5).map((q) => {
                const isApproved = q.status === "Approved";
                return (
                  <div
                    key={q.id}
                    className="h-[89px] rounded-[4.5px] border border-[#E2E8F0] bg-white p-2 sm:p-2.5 flex items-center justify-between gap-2.5 sm:gap-3 hover:border-[#1877F2]/40 shadow-2xs transition-all"
                  >
                    {/* Left: Thumbnail & SKU */}
                    <div className="flex flex-col items-center shrink-0 w-[44px]">
                      <div className="w-[39px] h-[39px] rounded-[4.5px] bg-[#F2F2F2] border border-slate-300 overflow-hidden flex items-center justify-center shrink-0 shadow-inner">
                        <Package className="w-5 h-5 text-[#777777]" />
                      </div>
                      <span className="text-[10px] text-[#585858] mt-1 font-medium truncate w-full text-center">
                        {q.sku}
                      </span>
                    </div>

                    {/* Middle: Title, Bold Cyan Q? Indicator & Question */}
                    <div className="flex-1 min-w-0 pr-1">
                      <p className="text-xs text-[#BFBFBF] truncate font-medium">
                        {q.productTitle}
                      </p>

                      <div className="flex items-start gap-1.5 mt-1">
                        <span className="text-[#28A8E7] font-bold text-sm leading-tight shrink-0">
                          Q ?
                        </span>
                        <p className="text-xs text-[#4D4D4D] line-clamp-2 leading-tight">
                          {q.question}
                        </p>
                      </div>
                    </div>

                    {/* Right: Asker + Time & Status Pill */}
                    <div className="flex flex-col items-end justify-between h-full shrink-0">
                      <div className="flex items-center gap-1 text-right">
                        <User className="w-3 h-3 text-[#28A8E7]" />
                        <span className="text-xs font-medium text-[#4D4D4D] truncate max-w-[85px]">
                          {q.customerName}
                        </span>
                        <span className="text-[10px] text-[#666666] hidden sm:inline">
                          | {q.createdAt.split(",")[0]}
                        </span>
                      </div>

                      {/* Status Pill */}
                      <div
                        className={`w-[79px] h-[27px] sm:h-[29px] rounded-full border text-xs font-semibold flex items-center justify-center transition-colors ${
                          isApproved
                            ? "border-[#22B573] text-[#22B573] bg-[#22B573]/5"
                            : "border-[#FF00FF] text-[#FF00FF] bg-[#FF00FF]/5"
                        }`}
                      >
                        {q.status}
                      </div>
                    </div>
                  </div>
                );
              })}
        </div>
      </div>

      {/* Card Bottom Footer */}
      <div className="px-2 pt-2 text-[11px] text-[#808080] flex items-center justify-between border-t border-[#F1F4F7]">
        <span>Customer technical inquiries requiring staff answer</span>
        <span className="font-semibold text-[#1877F2]">3 Needs Reply</span>
      </div>
    </div>
  );
};
