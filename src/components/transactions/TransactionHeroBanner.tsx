"use client";

import React from "react";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import { ChannelTabId, VerificationStatus } from "./types";

interface KpiMetric {
  id: string;
  label: string;
  amount: number | string;
  trend: string;
  trendDirection: "up" | "down" | "neutral";
  count: number;
  channelFilter?: ChannelTabId;
  statusFilter?: VerificationStatus;
}

interface TransactionHeroBannerProps {
  onSelectFilter?: (channel?: ChannelTabId, status?: VerificationStatus) => void;
  activeChannel?: ChannelTabId;
  activeStatus?: VerificationStatus | "all";
}

export const TransactionHeroBanner: React.FC<TransactionHeroBannerProps> = ({
  onSelectFilter,
  activeChannel,
  activeStatus,
}) => {
  const kpiMetrics: KpiMetric[] = [
    // Row 1: Operational Status
    {
      id: "pending",
      label: "Pending Verification",
      amount: "2450",
      trend: "+12.66%",
      trendDirection: "up",
      count: 563,
      statusFilter: "unverified",
    },
    {
      id: "total_trx",
      label: "Transaction Num",
      amount: "3650",
      trend: "-6.50%",
      trendDirection: "down",
      count: 563,
      channelFilter: "all",
    },
    {
      id: "collection",
      label: "Collection Amount",
      amount: "3650",
      trend: "+6.50%",
      trendDirection: "up",
      count: 563,
      statusFilter: "verified",
    },
    {
      id: "failed",
      label: "Failed Transaction",
      amount: "2150",
      trend: "+6.50%",
      trendDirection: "up",
      count: 563,
      statusFilter: "false",
    },
    // Row 2: Channel Breakdown
    {
      id: "bkash",
      label: "bKash",
      amount: "2450",
      trend: "+6.50%",
      trendDirection: "up",
      count: 563,
      channelFilter: "bkash",
    },
    {
      id: "nagad",
      label: "Nagad",
      amount: "3650",
      trend: "+6.50%",
      trendDirection: "up",
      count: 563,
      channelFilter: "Nagad",
    },
    {
      id: "other",
      label: "Other",
      amount: "3650",
      trend: "+6.50%",
      trendDirection: "up",
      count: 563,
      channelFilter: "Other",
    },
    {
      id: "bank",
      label: "Bank",
      amount: "2150",
      trend: "-6.50%",
      trendDirection: "down",
      count: 563,
      channelFilter: "Bank",
    },
  ];

  return (
    <div
      className="w-full rounded-[10px] px-4 py-3 sm:px-5 sm:py-3.5 text-white shadow-md relative overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #1877F2 0%, #822DFF 100%)",
      }}
    >
      {/* Compact Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-0.5 mb-2.5">
        <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#FFFFFF]">
          Transaction Summary
        </h1>
        <p className="text-xs sm:text-[13px] font-normal text-[#CCFFFF]">
          Transaction History and Verification
        </p>
      </div>

      {/* 8 KPI Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
        {kpiMetrics.map((kpi) => {
          const isSelected =
            (kpi.channelFilter && activeChannel === kpi.channelFilter) ||
            (kpi.statusFilter && activeStatus === kpi.statusFilter);

          return (
            <div
              key={kpi.id}
              onClick={() => onSelectFilter?.(kpi.channelFilter, kpi.statusFilter)}
              className={`bg-white/95 rounded-[6px] px-3 py-2 text-left transition-all duration-150 cursor-pointer shadow-xs hover:bg-white hover:shadow-md hover:-translate-y-0.5 ${
                isSelected ? "ring-2 ring-white ring-offset-1 ring-offset-[#1877F2]" : ""
              }`}
            >
              <div className="flex items-center justify-between gap-1.5">
                <span className="text-xs font-semibold text-[#4D4D4D] truncate">
                  {kpi.label}
                </span>

                {/* Trend Badge */}
                <div
                  className={`flex items-center shrink-0 text-[11px] font-bold ${
                    kpi.trendDirection === "up"
                      ? "text-[#16A34A]"
                      : kpi.trendDirection === "down"
                      ? "text-[#FF3300]"
                      : "text-[#1877F2]"
                  }`}
                >
                  <span>{kpi.trend}</span>
                  {kpi.trendDirection === "up" ? (
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0 stroke-[2.5]" />
                  ) : (
                    <ArrowDownRight className="w-3.5 h-3.5 shrink-0 stroke-[2.5]" />
                  )}
                </div>
              </div>

              <div className="flex items-baseline justify-between mt-1">
                <span className="text-xl font-bold text-[#1877F2] tracking-tight leading-tight">
                  {kpi.amount}
                </span>
                <span className="text-xs font-medium text-[#64748B]">
                  {kpi.count}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
