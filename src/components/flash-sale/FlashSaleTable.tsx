"use client";

import React from "react";
import { Check, Eye, Minus } from "lucide-react";
import { FlashSaleCampaign, ViewMode } from "./types";

interface FlashSaleTableProps {
  campaigns: FlashSaleCampaign[];
  selectedIds: Set<string>;
  onToggleSelect: (id: string) => void;
  onToggleSelectAll: () => void;
  viewMode: ViewMode;
  onInspectCampaign: (campaign: FlashSaleCampaign) => void;
}

export const FlashSaleTable: React.FC<FlashSaleTableProps> = ({
  campaigns,
  selectedIds,
  onToggleSelect,
  onToggleSelectAll,
  viewMode,
  onInspectCampaign,
}) => {
  const allSelected = campaigns.length > 0 && campaigns.every((c) => selectedIds.has(c.id));
  const someSelected = campaigns.some((c) => selectedIds.has(c.id)) && !allSelected;

  return (
    <div className="w-full overflow-x-auto mt-3">
      <div className="min-w-[1040px]">
        {/* Table Header Bar */}
        <div className="bg-[#F9FAFB] border border-slate-200 rounded-[2px] h-[42px] px-5 grid grid-cols-[40px_45px_160px_200px_120px_95px_75px_105px_115px_110px_60px] items-center text-xs font-bold text-[#4D4D4D]">
          {/* 1. Master Checkbox */}
          <div className="flex items-center">
            <button
              type="button"
              onClick={onToggleSelectAll}
              className="w-[24px] h-[25px] rounded-[5px] bg-white border border-slate-300 flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Select all campaigns"
            >
              {allSelected ? (
                <Check className="w-4 h-4 text-[#1877F2]" strokeWidth={3} />
              ) : someSelected ? (
                <Minus className="w-4 h-4 text-[#1877F2]" strokeWidth={3} />
              ) : null}
            </button>
          </div>

          {/* 2. SN */}
          <div className="text-center font-bold">SN</div>

          {/* 3. Campaign Name */}
          <div className="pl-2">Campaign Name</div>

          {/* 4. C - Time */}
          <div className="text-center">C - Time</div>

          {/* 5. Discount Type */}
          <div className="text-center">Discount Type</div>

          {/* 6. Stock Count */}
          <div className="text-center">Stock Count</div>

          {/* 7. Order */}
          <div className="text-center">Order</div>

          {/* 8. T - Discount */}
          <div className="text-center">T - Discount</div>

          {/* 9. Product Value */}
          <div className="text-center">Product Value</div>

          {/* 10. C - Status */}
          <div className="text-center">C - Status</div>

          {/* 11. Action */}
          <div className="text-center">Action</div>
        </div>

        {/* Table Rows */}
        {campaigns.length === 0 ? (
          <div className="mt-3 bg-white border-2 border-dashed border-[#E2E8F0] rounded-[5px] p-12 text-center text-sm text-[#808080]">
            No flash sale campaigns found matching the search criteria.
          </div>
        ) : (
          campaigns.map((cmp) => {
            const isSelected = selectedIds.has(cmp.id);

            // Discount pill styles
            const isPurple = cmp.discountVariant === "flat-purple";
            const isBlue = cmp.discountVariant === "pct-blue";
            const pillBg = isPurple
              ? "bg-[#9A3BF9]"
              : isBlue
              ? "bg-[#1877F2]"
              : "bg-[#4D4D4D]";

            // Status pill styles
            const isRunning = cmp.status === "Running";
            const isScheduled = cmp.status === "Scheduled";
            const isExpired = cmp.status === "Expired";
            const statusPillStyle = isRunning
              ? "bg-[#E8FFEA] text-[#25D366]"
              : isScheduled
              ? "bg-[#DBE5FF] text-[#0059FF]"
              : isExpired
              ? "bg-[#FFEAE8] text-[#FF3300]"
              : "bg-[#F1F4F7] text-[#4D4D4D]";

            return (
              <div
                key={cmp.id}
                className={`mt-2 bg-white border-2 rounded-[5px] min-h-[70px] px-5 py-2.5 grid grid-cols-[40px_45px_160px_200px_120px_95px_75px_105px_115px_110px_60px] items-center transition-colors ${
                  isSelected
                    ? "border-[#1877F2] bg-[#F4F8FB]/30"
                    : "border-[#E2E8F0] hover:border-[#1877F2]/50"
                }`}
              >
                {/* 1. Checkbox */}
                <div className="flex items-center">
                  <button
                    type="button"
                    onClick={() => onToggleSelect(cmp.id)}
                    className="w-[24px] h-[25px] rounded-[5px] bg-white border border-slate-300 flex items-center justify-center transition-colors cursor-pointer"
                    aria-label={`Select campaign ${cmp.name}`}
                  >
                    {isSelected && (
                      <Check className="w-4 h-4 text-[#1877F2]" strokeWidth={3} />
                    )}
                  </button>
                </div>

                {/* 2. SN Badge */}
                <div className="flex justify-center">
                  <div className="w-[25px] h-[26px] rounded-[5px] bg-[#F1F4F7] text-[#4D4D4D] font-bold text-sm flex items-center justify-center">
                    {cmp.sn}
                  </div>
                </div>

                {/* 3. Campaign Name */}
                <div className="pl-2">
                  <div className="text-sm font-bold text-[#4D4D4D] leading-tight">
                    <div>{cmp.name}</div>
                    {cmp.nameLine2 && <div>{cmp.nameLine2}</div>}
                  </div>
                  {viewMode === "details" && (
                    <div className="text-[11px] text-[#1877F2] font-semibold mt-0.5">
                      {cmp.code} • {cmp.productCount} SKUs
                    </div>
                  )}
                </div>

                {/* 4. C - Time (Side-by-side Start & End) */}
                <div className="flex items-center justify-center gap-3 text-center">
                  <div>
                    <div className="text-xs font-medium text-[#4D4D4D] leading-none">
                      {cmp.startTime}
                    </div>
                    <div className="text-xs font-medium text-[#4D4D4D] mt-1 leading-none">
                      {cmp.startDate}
                    </div>
                  </div>
                  <div className="text-[#9CA3AF] text-xs">→</div>
                  <div>
                    <div className="text-xs font-medium text-[#4D4D4D] leading-none">
                      {cmp.endTime}
                    </div>
                    <div className="text-xs font-medium text-[#4D4D4D] mt-1 leading-none">
                      {cmp.endDate}
                    </div>
                  </div>
                </div>

                {/* 5. Discount Type */}
                <div className="flex flex-col items-center justify-center">
                  <div
                    className={`w-[75px] h-[30px] rounded-full text-white text-xs font-bold flex items-center justify-center shadow-xs ${pillBg}`}
                  >
                    {cmp.discountLabel}
                  </div>
                  <span className="text-[11px] text-[#4D4D4D] mt-1 font-medium">
                    {cmp.discountScope}
                  </span>
                </div>

                {/* 6. Stock Count */}
                <div className="text-center text-sm font-bold">
                  <span className="text-[#4D4D4D]">{cmp.remainingStock}</span>{" "}
                  <span className="text-[#9CA3AF]">/ {cmp.totalStock}</span>
                </div>

                {/* 7. Order */}
                <div className="text-center text-sm font-bold text-[#4D4D4D]">
                  {cmp.orderCount}
                </div>

                {/* 8. T - Discount */}
                <div className="text-center text-sm font-bold text-[#4D4D4D]">
                  {cmp.totalDiscount === 0 ? "00" : cmp.totalDiscount}{" "}
                  <span className="text-[#9CA3AF] font-normal">৳</span>
                </div>

                {/* 9. Product Value */}
                <div className="text-center text-sm font-bold text-[#4D4D4D]">
                  {cmp.productValue === 0 ? "00" : cmp.productValue}{" "}
                  <span className="text-[#9CA3AF] font-normal">৳</span>
                </div>

                {/* 10. C - Status */}
                <div className="flex justify-center">
                  <div
                    className={`w-[100px] h-[30px] rounded-full text-xs font-bold flex items-center justify-center shadow-xs ${statusPillStyle}`}
                  >
                    {cmp.status}
                  </div>
                </div>

                {/* 11. Action Button */}
                <div className="flex justify-center">
                  <button
                    type="button"
                    onClick={() => onInspectCampaign(cmp)}
                    className="w-[40px] h-[30px] rounded-full bg-[#E8FFEA] text-[#25D366] flex items-center justify-center hover:brightness-95 transition-all shadow-xs cursor-pointer"
                    title="View Campaign Details"
                  >
                    <Eye className="w-4 h-4 text-[#25D366]" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
