"use client";

import React from "react";
import { Check, Eye, Minus, Pencil } from "lucide-react";
import { FlashSaleCampaign, ViewMode } from "./types";

interface FlashSaleTableProps {
  campaigns: FlashSaleCampaign[];
  selectedIds: Set<string>;
  onToggleSelect: (id: string) => void;
  onToggleSelectAll: () => void;
  viewMode: ViewMode;
  onInspectCampaign: (campaign: FlashSaleCampaign) => void;
  onEditCampaign: (campaign: FlashSaleCampaign) => void;
}

const GRID_CLASS =
  "grid grid-cols-[44px_44px_minmax(130px,1.2fr)_minmax(175px,1.3fr)_104px_86px_60px_92px_96px_96px_92px] items-center";

export const FlashSaleTable: React.FC<FlashSaleTableProps> = ({
  campaigns,
  selectedIds,
  onToggleSelect,
  onToggleSelectAll,
  viewMode,
  onInspectCampaign,
  onEditCampaign,
}) => {
  const allSelected = campaigns.length > 0 && campaigns.every((c) => selectedIds.has(c.id));
  const someSelected = campaigns.some((c) => selectedIds.has(c.id)) && !allSelected;

  return (
    <div className="w-full overflow-x-auto mt-3">
      <div className="w-full min-w-[1040px] border border-slate-200 rounded-[5px] bg-white overflow-hidden">
        {/* Table Header Bar */}
        <div
          className={`${GRID_CLASS} bg-[#F9FAFB] border-b border-slate-200 h-[42px] text-xs font-bold text-[#4D4D4D]`}
        >
          {/* 1. Master Checkbox */}
          <div className="flex items-center justify-center">
            <button
              type="button"
              onClick={onToggleSelectAll}
              className="w-[22px] h-[22px] rounded-[5px] bg-white border border-slate-300 flex items-center justify-center transition-colors cursor-pointer hover:border-[#1877F2]"
              aria-label="Select all campaigns"
            >
              {allSelected ? (
                <Check className="w-3.5 h-3.5 text-[#1877F2]" strokeWidth={3} />
              ) : someSelected ? (
                <Minus className="w-3.5 h-3.5 text-[#1877F2]" strokeWidth={3} />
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
          <div className="h-full bg-[#F1F5F9] border-l border-slate-200 flex items-center justify-center">
            Action
          </div>
        </div>

        {/* Table Rows */}
        {campaigns.length === 0 ? (
          <div className="bg-white p-12 text-center text-sm text-[#808080]">
            No flash sale campaigns found matching the search criteria.
          </div>
        ) : (
          <div className="divide-y divide-slate-200">
            {campaigns.map((cmp) => {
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
                  className={`${GRID_CLASS} group min-h-[68px] transition-colors ${
                    isSelected
                      ? "bg-[#F0F7FF]"
                      : "bg-white hover:bg-slate-50/70"
                  }`}
                >
                  {/* 1. Checkbox */}
                  <div className="flex items-center justify-center py-2.5">
                    <button
                      type="button"
                      onClick={() => onToggleSelect(cmp.id)}
                      className="w-[22px] h-[22px] rounded-[5px] bg-white border border-slate-300 flex items-center justify-center transition-colors cursor-pointer hover:border-[#1877F2]"
                      aria-label={`Select campaign ${cmp.name}`}
                    >
                      {isSelected && (
                        <Check className="w-3.5 h-3.5 text-[#1877F2]" strokeWidth={3} />
                      )}
                    </button>
                  </div>

                  {/* 2. SN Badge */}
                  <div className="flex justify-center py-2.5">
                    <div className="w-[25px] h-[26px] rounded-[5px] bg-[#F1F4F7] text-[#4D4D4D] font-bold text-xs flex items-center justify-center">
                      {cmp.sn}
                    </div>
                  </div>

                  {/* 3. Campaign Name */}
                  <div className="pl-2 py-2.5 min-w-0">
                    <div className="text-[13px] font-bold text-[#4D4D4D] leading-tight">
                      <div className="truncate">{cmp.name}</div>
                      {cmp.nameLine2 && <div className="truncate">{cmp.nameLine2}</div>}
                    </div>
                    {viewMode === "details" && (
                      <div className="text-[11px] text-[#1877F2] font-semibold mt-0.5">
                        {cmp.code} • {cmp.productCount} SKUs
                      </div>
                    )}
                  </div>

                  {/* 4. C - Time (Side-by-side Start & End) */}
                  <div className="flex items-center justify-center gap-2 text-center py-2.5 px-1">
                    <div>
                      <div className="text-[11px] font-medium text-[#4D4D4D] leading-none whitespace-nowrap">
                        {cmp.startTime}
                      </div>
                      <div className="text-[11px] font-medium text-[#9CA3AF] mt-1 leading-none whitespace-nowrap">
                        {cmp.startDate}
                      </div>
                    </div>
                    <div className="text-[#9CA3AF] text-xs">→</div>
                    <div>
                      <div className="text-[11px] font-medium text-[#4D4D4D] leading-none whitespace-nowrap">
                        {cmp.endTime}
                      </div>
                      <div className="text-[11px] font-medium text-[#9CA3AF] mt-1 leading-none whitespace-nowrap">
                        {cmp.endDate}
                      </div>
                    </div>
                  </div>

                  {/* 5. Discount Type */}
                  <div className="flex flex-col items-center justify-center py-2.5">
                    <div
                      className={`w-[72px] h-[26px] rounded-full text-white text-[11px] font-bold flex items-center justify-center shadow-xs ${pillBg}`}
                    >
                      {cmp.discountLabel}
                    </div>
                    <span className="text-[11px] text-[#4D4D4D] mt-1 font-medium">
                      {cmp.discountScope}
                    </span>
                  </div>

                  {/* 6. Stock Count */}
                  <div className="text-center text-[13px] font-bold py-2.5 whitespace-nowrap">
                    <span className="text-[#4D4D4D]">{cmp.remainingStock}</span>{" "}
                    <span className="text-[#9CA3AF]">/ {cmp.totalStock}</span>
                  </div>

                  {/* 7. Order */}
                  <div className="text-center text-[13px] font-bold text-[#4D4D4D] py-2.5">
                    {cmp.orderCount}
                  </div>

                  {/* 8. T - Discount */}
                  <div className="text-center text-[13px] font-bold text-[#4D4D4D] py-2.5 whitespace-nowrap">
                    {cmp.totalDiscount === 0 ? "00" : cmp.totalDiscount}{" "}
                    <span className="text-[#9CA3AF] font-normal">৳</span>
                  </div>

                  {/* 9. Product Value */}
                  <div className="text-center text-[13px] font-bold text-[#4D4D4D] py-2.5 whitespace-nowrap">
                    {cmp.productValue === 0 ? "00" : cmp.productValue}{" "}
                    <span className="text-[#9CA3AF] font-normal">৳</span>
                  </div>

                  {/* 10. C - Status */}
                  <div className="flex justify-center py-2.5">
                    <div
                      className={`min-w-[82px] px-2.5 h-[26px] rounded-full text-[11px] font-bold flex items-center justify-center shadow-xs ${statusPillStyle}`}
                    >
                      {cmp.status}
                    </div>
                  </div>

                  {/* 11. Action Buttons (subtle table-matched column background) */}
                  <div className="h-full min-h-[68px] bg-[#F9FAFB] group-hover:bg-[#F1F5F9] border-l border-slate-200/80 flex items-center justify-center gap-1.5 px-2 transition-colors">
                    <button
                      type="button"
                      onClick={() => onEditCampaign(cmp)}
                      className="w-[32px] h-[28px] rounded-full bg-[#DBE5FF] text-[#1877F2] flex items-center justify-center hover:bg-[#1877F2] hover:text-white transition-colors cursor-pointer"
                      title="Edit Flash Sale"
                      aria-label={`Edit campaign ${cmp.name}`}
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onInspectCampaign(cmp)}
                      className="w-[32px] h-[28px] rounded-full bg-[#E8FFEA] text-[#25D366] flex items-center justify-center hover:bg-[#25D366] hover:text-white transition-colors cursor-pointer"
                      title="View Campaign Details"
                      aria-label={`View campaign ${cmp.name}`}
                    >
                      <Eye className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
