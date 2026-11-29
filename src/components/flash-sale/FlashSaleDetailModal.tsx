"use client";

import React from "react";
import { X, Calendar, Package } from "lucide-react";
import { FlashSaleCampaign } from "./types";

interface FlashSaleDetailModalProps {
  campaign: FlashSaleCampaign | null;
  onClose: () => void;
  onToggleStatus?: (id: string) => void;
}

export const FlashSaleDetailModal: React.FC<FlashSaleDetailModalProps> = ({
  campaign,
  onClose,
  onToggleStatus,
}) => {
  if (!campaign) return null;

  const stockPercentage = Math.round(
    ((campaign.totalStock - campaign.remainingStock) / Math.max(campaign.totalStock, 1)) * 100
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-[10px] w-full max-w-[540px] shadow-2xl border border-[#E2E8F0] overflow-hidden">
        {/* Header with gradient strip */}
        <div className="bg-gradient-to-r from-[#1877F2] to-[#822DFF] p-5 text-white flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase tracking-wider font-bold bg-white/20 px-2 py-0.5 rounded">
                {campaign.code}
              </span>
              <span className="text-xs text-[#CCFFFF] font-medium">SN: {campaign.sn}</span>
            </div>
            <h2 className="text-xl font-bold mt-1">
              {campaign.name} {campaign.nameLine2 || ""}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-5 text-sm">
          {/* Status & Discount Pill row */}
          <div className="flex items-center justify-between bg-[#F9FAFB] p-3.5 rounded-[6px] border border-[#E2E8F0]">
            <div>
              <span className="text-xs text-[#808080] block font-medium">Current Status</span>
              <span
                className={`inline-block mt-1 px-3 py-1 rounded-full text-xs font-bold ${
                  campaign.status === "Running"
                    ? "bg-[#E8FFEA] text-[#25D366]"
                    : campaign.status === "Scheduled"
                    ? "bg-[#DBE5FF] text-[#0059FF]"
                    : campaign.status === "Expired"
                    ? "bg-[#FFEAE8] text-[#FF3300]"
                    : "bg-[#F1F4F7] text-[#4D4D4D]"
                }`}
              >
                {campaign.status}
              </span>
            </div>

            <div className="text-right">
              <span className="text-xs text-[#808080] block font-medium">Discount Scheme</span>
              <div className="flex items-center gap-1.5 mt-1">
                <span
                  className={`px-2.5 py-0.5 rounded-full text-white text-xs font-bold ${
                    campaign.discountVariant === "flat-purple"
                      ? "bg-[#9A3BF9]"
                      : campaign.discountVariant === "pct-blue"
                      ? "bg-[#1877F2]"
                      : "bg-[#4D4D4D]"
                  }`}
                >
                  {campaign.discountLabel}
                </span>
                <span className="text-xs font-medium text-[#4D4D4D]">{campaign.discountScope}</span>
              </div>
            </div>
          </div>

          {/* Schedule Timestamps */}
          <div className="space-y-2">
            <span className="text-xs font-bold text-[#4D4D4D] flex items-center gap-1.5 uppercase tracking-wide">
              <Calendar className="w-4 h-4 text-[#1877F2]" /> Campaign Schedule
            </span>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-[#F9FAFB] p-3 rounded-[6px] border border-[#E2E8F0]">
                <span className="text-[11px] text-[#808080] block">Start Time & Date</span>
                <span className="font-bold text-[#4D4D4D] text-xs block mt-0.5">{campaign.startTime}</span>
                <span className="text-xs text-[#585858] block">{campaign.startDate}</span>
              </div>
              <div className="bg-[#F9FAFB] p-3 rounded-[6px] border border-[#E2E8F0]">
                <span className="text-[11px] text-[#808080] block">End Time & Date</span>
                <span className="font-bold text-[#4D4D4D] text-xs block mt-0.5">{campaign.endTime}</span>
                <span className="text-xs text-[#585858] block">{campaign.endDate}</span>
              </div>
            </div>
          </div>

          {/* Stock Depletion & Orders */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-[#4D4D4D] flex items-center gap-1.5">
                <Package className="w-4 h-4 text-[#1877F2]" /> Stock Fulfillment Ratio
              </span>
              <span className="font-bold text-[#1877F2]">{stockPercentage}% Claimed</span>
            </div>
            <div className="w-full bg-[#E2E8F0] h-2.5 rounded-full overflow-hidden">
              <div
                className="bg-gradient-to-r from-[#1877F2] to-[#822DFF] h-full transition-all duration-500"
                style={{ width: `${Math.min(stockPercentage, 100)}%` }}
              />
            </div>
            <div className="flex justify-between text-xs text-[#808080]">
              <span>Remaining: <strong className="text-[#4D4D4D]">{campaign.remainingStock}</strong> units</span>
              <span>Total Quota: <strong className="text-[#4D4D4D]">{campaign.totalStock}</strong> units</span>
            </div>
          </div>

          {/* Commercial Performance Matrix */}
          <div className="grid grid-cols-3 gap-3 pt-2">
            <div className="bg-[#F9FAFB] p-3 rounded-[6px] text-center border border-[#E2E8F0]">
              <span className="text-[11px] text-[#808080] block">Orders</span>
              <span className="text-base font-bold text-[#4D4D4D] mt-0.5 block">{campaign.orderCount}</span>
            </div>
            <div className="bg-[#F9FAFB] p-3 rounded-[6px] text-center border border-[#E2E8F0]">
              <span className="text-[11px] text-[#808080] block">Total Discount</span>
              <span className="text-base font-bold text-[#FF3300] mt-0.5 block">
                {campaign.totalDiscount} <span className="text-xs font-normal text-[#9CA3AF]">৳</span>
              </span>
            </div>
            <div className="bg-[#F9FAFB] p-3 rounded-[6px] text-center border border-[#E2E8F0]">
              <span className="text-[11px] text-[#808080] block">Product Value</span>
              <span className="text-base font-bold text-[#1877F2] mt-0.5 block">
                {campaign.productValue} <span className="text-xs font-normal text-[#9CA3AF]">৳</span>
              </span>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="bg-[#F9FAFB] px-6 py-4 border-t border-[#E2E8F0] flex items-center justify-between">
          {onToggleStatus ? (
            <button
              type="button"
              onClick={() => onToggleStatus(campaign.id)}
              className="text-xs font-bold text-[#1877F2] hover:underline"
            >
              Toggle Campaign Status
            </button>
          ) : (
            <span className="text-xs text-[#808080]">ID: {campaign.id}</span>
          )}
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-full bg-[#1877F2] text-white font-semibold text-xs hover:bg-[#1877F2]/90 transition-colors shadow-sm"
          >
            Close Details
          </button>
        </div>
      </div>
    </div>
  );
};
