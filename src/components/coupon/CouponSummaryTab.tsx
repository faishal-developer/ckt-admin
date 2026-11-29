"use client";

import React from "react";
import { Image as ImageIcon, ArrowUpRight, Check } from "lucide-react";
import { CouponCardSummary, CouponAggregateMetrics } from "./types";
import { CouponSummaryFooterCard } from "./CouponSummaryFooterCard";

interface CouponSummaryTabProps {
  rows: CouponCardSummary[];
  selectedRowIds: Set<string>;
  onToggleRow: (id: string) => void;
  onToggleAll: () => void;
  onDrillDown: (couponCode: string) => void;
  summaryMetrics: CouponAggregateMetrics;
}

const GRID_TEMPLATE =
  "grid-cols-[44px_48px_190px_95px_75px_110px_95px_105px_145px_85px]";

export const CouponSummaryTab: React.FC<CouponSummaryTabProps> = ({
  rows,
  selectedRowIds,
  onToggleRow,
  onToggleAll,
  onDrillDown,
  summaryMetrics,
}) => {
  const isAllSelected = rows.length > 0 && rows.every((r) => selectedRowIds.has(r.id));
  const isSomeSelected = rows.some((r) => selectedRowIds.has(r.id)) && !isAllSelected;

  return (
    <div className="w-full max-w-[1080px] mx-auto flex flex-col">
      <div className="overflow-x-auto">
        <div className="min-w-[1080px]">
          {/* Table Header */}
          <div
            className={`w-full h-[40px] bg-[#F9FAFB] border border-[#9CA3AF] rounded-[2px] text-[13px] font-semibold text-[#4D4D4D] grid ${GRID_TEMPLATE} px-[12px] items-center`}
          >
            {/* Col 1: Select-all checkbox */}
            <div className="flex items-center">
              <button
                type="button"
                onClick={onToggleAll}
                className="w-[24px] h-[25px] bg-white border border-[#4D4D4D] rounded-[5px] flex items-center justify-center cursor-pointer transition-colors"
                aria-label="Select all summary rows"
              >
                {isAllSelected && <Check size={14} className="text-[#1877F2] stroke-[3]" />}
                {isSomeSelected && <div className="w-2.5 h-1 bg-[#1877F2] rounded-xs" />}
              </button>
            </div>

            {/* Col 2: SN */}
            <div>SN</div>

            {/* Col 3: CODE */}
            <div>CODE</div>

            {/* Col 4: Type */}
            <div className="text-center">Type</div>

            {/* Col 5: Img */}
            <div>Img</div>

            {/* Col 6: Total Usage / Order */}
            <div className="text-center">Total Usage / Order</div>

            {/* Col 7: Total Discount */}
            <div>Total Discount</div>

            {/* Col 8: Order Value */}
            <div>Order Value</div>

            {/* Col 9: Customer / Unique Customer */}
            <div className="text-center">Customer / Unique Customer</div>

            {/* Col 10: Action */}
            <div className="text-center">Action</div>
          </div>

          {/* Table Body Rows */}
          <div className="flex flex-col gap-[1px] mt-[12px]">
            {rows.length === 0 ? (
              <div className="min-h-[100px] bg-white border border-[#E2E8F0] rounded-[5px] flex items-center justify-center text-[13px] text-[#4D4D4D]">
                No coupon summary records found.
              </div>
            ) : (
              rows.map((row, index) => {
                const isSelected = selectedRowIds.has(row.id);
                const sn = index + 1;

                return (
                  <div
                    key={row.id}
                    className={`min-h-[99px] bg-white border border-[#E2E8F0] rounded-[5px] hover:border-[#9CA3AF] transition-colors grid ${GRID_TEMPLATE} px-[12px] items-center ${
                      isSelected ? "bg-[#1877F2]/5" : ""
                    }`}
                  >
                    {/* Col 1 (Checkbox) */}
                    <div className="flex items-center">
                      <button
                        type="button"
                        onClick={() => onToggleRow(row.id)}
                        className={`w-[24px] h-[25px] bg-white border border-[#4D4D4D] rounded-[5px] flex items-center justify-center cursor-pointer transition-colors ${
                          isSelected ? "border-[#1877F2] bg-[#1877F2]/10" : ""
                        }`}
                        aria-label={`Select row ${sn}`}
                      >
                        {isSelected && <Check size={14} className="text-[#1877F2] stroke-[3]" />}
                      </button>
                    </div>

                    {/* Col 2 (SN Badge) */}
                    <div>
                      <div className="w-[25px] h-[26px] bg-[#F1F4F7] rounded-[5px] flex items-center justify-center text-[13px] font-bold text-[#4D4D4D]">
                        {sn}
                      </div>
                    </div>

                    {/* Col 3 (CODE + Descriptions) */}
                    <div className="flex flex-col justify-center pr-2">
                      <span className="text-[15px] font-extrabold text-[#4D4D4D] leading-tight truncate">
                        {row.code}
                      </span>
                      <span className="text-[12px] font-medium text-[#4D4D4D] mt-1 leading-tight truncate">
                        {row.title}
                      </span>
                      <span className="text-[12px] font-normal text-[#4D4D4D] leading-tight truncate">
                        {row.subtitle || row.title}
                      </span>
                    </div>

                    {/* Col 4 (Type Pill) */}
                    <div className="flex justify-center">
                      <div className="w-[75px] h-[30px] rounded-full bg-[#DBE5FF] text-[#0059FF] text-[13px] font-bold flex items-center justify-center truncate px-1">
                        {row.typeBadgeLabel}
                      </div>
                    </div>

                    {/* Col 5 (Img) */}
                    <div>
                      <div className="w-[49px] h-[49px] bg-[#F1F4F7] border border-[#4D4D4D] rounded-[5px] flex items-center justify-center overflow-hidden">
                        <ImageIcon size={20} className="text-[#4D4D4D]" />
                      </div>
                    </div>

                    {/* Col 6 (Total Usage / Order Pill) */}
                    <div className="flex justify-center">
                      <div className="w-[75px] h-[30px] rounded-full bg-[#F1F4F7] text-[#4D4D4D] text-[13px] font-bold flex items-center justify-center">
                        {row.totalUsage}
                      </div>
                    </div>

                    {/* Col 7 (Total Discount) */}
                    <div className="text-[14px] font-bold text-[#FF3300]">
                      {row.totalDiscount.toLocaleString()}
                    </div>

                    {/* Col 8 (Order Value) */}
                    <div className="text-[14px] font-bold text-[#4D4D4D]">
                      {row.orderValue.toLocaleString()}
                    </div>

                    {/* Col 9 (Customer / Unique Customer) */}
                    <div className="flex items-center justify-around text-[14px] font-bold text-[#4D4D4D] px-2">
                      <span>{row.totalCustomers}</span>
                      <span>{row.uniqueCustomers}</span>
                    </div>

                    {/* Col 10 (Action Drill-Down Pill) */}
                    <div className="flex justify-center">
                      <button
                        type="button"
                        onClick={() => onDrillDown(row.code)}
                        className="w-[68px] h-[30px] rounded-full bg-[#F1F4F7] flex items-center justify-center hover:bg-gray-200 cursor-pointer transition-colors shadow-2xs"
                        aria-label={`Drill down into orders for ${row.code}`}
                        title="View order usage breakdown in Details tab"
                      >
                        <ArrowUpRight
                          size={18}
                          className="text-[#25D366]"
                          strokeWidth={2.5}
                        />
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>

      {/* Bottom Summary Card */}
      <div className="mt-[40px]">
        <CouponSummaryFooterCard metrics={summaryMetrics} />
      </div>
    </div>
  );
};
