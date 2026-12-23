"use client";

import React from "react";
import Link from "next/link";
import { Star, User, Package } from "lucide-react";
import { LatestReviewItem } from "@/types/dashboard";
import { MOCK_LATEST_REVIEWS } from "@/data/mockActivityData";

interface LatestReviewCardProps {
  items?: LatestReviewItem[];
  isLoading?: boolean;
}

export const LatestReviewCard: React.FC<LatestReviewCardProps> = ({
  items = MOCK_LATEST_REVIEWS,
  isLoading = false,
}) => {
  return (
    <div className="w-full min-h-[525px] bg-white rounded-[5px] shadow-[0_2px_10px_rgba(0,0,0,0.06)] border border-[#E2E8F0] p-2.5 sm:p-3 flex flex-col justify-between">
      {/* Header */}
      <div>
        <div className="px-1 py-1 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Star className="w-4 h-4 text-[#1877F2] fill-[#1877F2]" />
            <h3 className="text-[#1877F2] font-bold text-base leading-tight">
              Latest Review
            </h3>
          </div>
          <Link
            href="/dashboard/reviews"
            className="w-[100px] h-[25px] rounded-full bg-[#F1F4F7] border border-[#E2EDF4] text-[#4D4D4D] text-xs font-medium flex items-center justify-center hover:bg-[#E2EDF4] transition-colors"
          >
            View All
          </Link>
        </div>

        {/* 5 Stacked Review Cards */}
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
            : items.slice(0, 5).map((review) => {
                const isApproved = review.status === "Approved";
                return (
                  <div
                    key={review.id}
                    className="h-[89px] rounded-[4.5px] border border-[#E2E8F0] bg-white p-2 sm:p-2.5 flex items-center justify-between gap-2.5 sm:gap-3 hover:border-[#1877F2]/40 shadow-2xs transition-all"
                  >
                    {/* Left: Thumbnail & SKU */}
                    <div className="flex flex-col items-center shrink-0 w-[44px]">
                      <div className="w-[39px] h-[39px] rounded-[4.5px] bg-[#F2F2F2] border border-slate-300 overflow-hidden flex items-center justify-center shrink-0 shadow-inner">
                        <Package className="w-5 h-5 text-[#777777]" />
                      </div>
                      <span className="text-[10px] text-[#585858] mt-1 font-medium truncate w-full text-center">
                        {review.sku}
                      </span>
                    </div>

                    {/* Middle: Title, 5-Star Rating, Snippet */}
                    <div className="flex-1 min-w-0 pr-1">
                      <p className="text-xs text-[#BFBFBF] truncate font-medium">
                        {review.productTitle}
                      </p>

                      {/* 5 Star Rating */}
                      <div className="flex items-center gap-0.5 my-0.5">
                        {Array.from({ length: 5 }).map((_, starIdx) => {
                          const isFilled = starIdx < review.rating;
                          return (
                            <Star
                              key={starIdx}
                              className={`w-3.5 h-3.5 ${
                                isFilled
                                  ? "text-[#28A8E7] fill-[#28A8E7]"
                                  : "text-[#28A8E7] stroke-[1.5]"
                              }`}
                            />
                          );
                        })}
                      </div>

                      {/* Snippet */}
                      <p className="text-xs text-[#4D4D4D] line-clamp-2 leading-tight">
                        {review.comment}
                      </p>
                    </div>

                    {/* Right: User + Time & Status Pill */}
                    <div className="flex flex-col items-end justify-between h-full shrink-0">
                      <div className="flex items-center gap-1 text-right">
                        <User className="w-3 h-3 text-[#28A8E7]" />
                        <span className="text-xs font-medium text-[#4D4D4D] truncate max-w-[85px]">
                          {review.customerName}
                        </span>
                        <span className="text-[10px] text-[#666666] hidden sm:inline">
                          | {review.createdAt.split(",")[0]}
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
                        {review.status}
                      </div>
                    </div>
                  </div>
                );
              })}
        </div>
      </div>

      {/* Card Bottom Footer */}
      <div className="px-2 pt-2 text-[11px] text-[#808080] flex items-center justify-between border-t border-[#F1F4F7]">
        <span>Moderation status synced with catalog reviews</span>
        <span className="font-semibold text-[#1877F2]">5 Pending Action</span>
      </div>
    </div>
  );
};
