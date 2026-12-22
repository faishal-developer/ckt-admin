"use client";

import React, { useState } from "react";
import { Image as ImageIcon, Eye, X, Check } from "lucide-react";
import {
  CouponCardSummary,
  CouponUsageDetailRow,
  CouponAggregateMetrics,
} from "./types";
import { CouponSummaryFooterCard } from "./CouponSummaryFooterCard";

interface CouponDetailsTabProps {
  cards: CouponCardSummary[];
  rows: CouponUsageDetailRow[];
  selectedCouponCode: string | null;
  onSelectCouponCode: (code: string | null) => void;
  selectedRowIds: Set<string>;
  onToggleRow: (id: string) => void;
  onToggleAll: () => void;
  summaryMetrics: CouponAggregateMetrics;
}

const GRID_TEMPLATE =
  "grid-cols-[44px_38px_92px_76px_112px_88px_72px_124px_76px_84px_124px_54px]";

export const CouponDetailsTab: React.FC<CouponDetailsTabProps> = ({
  cards,
  rows,
  selectedCouponCode,
  onSelectCouponCode,
  selectedRowIds,
  onToggleRow,
  onToggleAll,
  summaryMetrics,
}) => {
  const [activeModalRow, setActiveModalRow] = useState<CouponUsageDetailRow | null>(null);

  const isAllSelected = rows.length > 0 && rows.every((r) => selectedRowIds.has(r.id));
  const isSomeSelected = rows.some((r) => selectedRowIds.has(r.id)) && !isAllSelected;

  return (
    <div className="w-full max-w-[1080px] mx-auto flex flex-col gap-[20px]">
      {/* Part A — Top Scrollable Coupon Cards Grid (h-[350px]) */}
      <div
        className="w-full h-[350px] bg-white rounded-[10px] p-[20px] overflow-y-auto relative shadow-xs"
        style={{
          scrollbarWidth: "thin",
          scrollbarColor: "#AAAAAA transparent",
        }}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-[10px]">
          {cards.map((card) => {
            const isSelected = selectedCouponCode === card.code;

            return (
              <button
                key={card.id}
                type="button"
                onClick={() => onSelectCouponCode(isSelected ? null : card.code)}
                className={`w-full h-[150px] rounded-[10px] p-[16px] flex flex-col justify-between cursor-pointer transition-all duration-150 hover:scale-[1.01] text-left select-none ${
                  isSelected
                    ? "bg-gradient-to-br from-[#28A8E7] to-[#B357FF] ring-2 ring-[#28A8E7]/40 shadow-md"
                    : "bg-[#55749C] hover:brightness-105"
                }`}
              >
                <div>
                  <div className="text-[18px] font-extrabold text-white leading-tight truncate">
                    {card.code}
                  </div>
                  <div className="text-[12px] font-medium text-[#CCFFFF] mt-1 truncate">
                    {card.title}
                  </div>
                </div>

                <div className="mt-auto space-y-1 text-[13px] text-white">
                  <div className="flex items-center justify-between">
                    <span className="font-normal opacity-90">User:</span>
                    <span className="font-bold">{card.totalUsage}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-normal opacity-90">Discount:</span>
                    <span className="font-bold">{card.totalDiscount.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-normal opacity-90">Order Value:</span>
                    <span className="font-bold">{card.orderValue.toLocaleString()}</span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Part B — Details Data Table */}
      <div className="w-full max-w-[1080px] overflow-x-auto">
        <div className="min-w-[1080px]">
          {/* Table Header */}
          <div
            className={`w-full h-[42px] bg-[#F9FAFB] border border-slate-200 rounded-[2px] text-[13px] font-semibold text-[#4D4D4D] grid ${GRID_TEMPLATE} px-[12px] items-center`}
          >
            {/* Col 1: Select-all checkbox */}
            <div className="flex items-center">
              <button
                type="button"
                onClick={onToggleAll}
                className="w-[24px] h-[25px] bg-white border border-slate-300 rounded-[5px] flex items-center justify-center cursor-pointer transition-colors"
                aria-label="Select all rows"
              >
                {isAllSelected && <Check size={14} className="text-[#1877F2] stroke-[3]" />}
                {isSomeSelected && <div className="w-2.5 h-1 bg-[#1877F2] rounded-xs" />}
              </button>
            </div>

            {/* Col 2: SN */}
            <div>SN</div>

            {/* Col 3: Time */}
            <div>Time</div>

            {/* Col 4: Order ID */}
            <div>Order ID</div>

            {/* Col 5: Customer */}
            <div>Customer</div>

            {/* Col 6: Coupon */}
            <div>Coupon</div>

            {/* Col 7: Img */}
            <div>Img</div>

            {/* Col 8: Type */}
            <div className="text-center">Type</div>

            {/* Col 9: Discount */}
            <div>Discount</div>

            {/* Col 10: Order Value */}
            <div>Order Value</div>

            {/* Col 11: Order Status */}
            <div className="text-center">Order Status</div>

            {/* Col 12: Action */}
            <div className="text-center">Action</div>
          </div>

          {/* Table Body Rows */}
          <div className="flex flex-col gap-[1px] mt-[10px]">
            {rows.length === 0 ? (
              <div className="min-h-[100px] bg-white border border-[#E2E8F0] rounded-[5px] flex items-center justify-center text-[13px] text-[#4D4D4D]">
                No coupon orders found matching the filter criteria.
              </div>
            ) : (
              rows.map((row) => {
                const isSelected = selectedRowIds.has(row.id);

                return (
                  <div
                    key={row.id}
                    className={`min-h-[69px] bg-white border border-[#E2E8F0] rounded-[5px] hover:border-slate-200 transition-colors grid ${GRID_TEMPLATE} px-[12px] items-center ${
                      isSelected ? "bg-[#1877F2]/5" : ""
                    }`}
                  >
                    {/* Col 1 (Checkbox) */}
                    <div className="flex items-center">
                      <button
                        type="button"
                        onClick={() => onToggleRow(row.id)}
                        className={`w-[24px] h-[25px] bg-white border border-slate-300 rounded-[5px] flex items-center justify-center cursor-pointer transition-colors ${
                          isSelected ? "border-[#1877F2] bg-[#1877F2]/10" : ""
                        }`}
                        aria-label={`Select row ${row.sn}`}
                      >
                        {isSelected && <Check size={14} className="text-[#1877F2] stroke-[3]" />}
                      </button>
                    </div>

                    {/* Col 2 (SN Badge) */}
                    <div>
                      <div className="w-[25px] h-[26px] bg-[#F1F4F7] rounded-[5px] flex items-center justify-center text-[13px] font-bold text-[#4D4D4D]">
                        {row.sn}
                      </div>
                    </div>

                    {/* Col 3 (Time) */}
                    <div className="flex flex-col justify-center">
                      <span className="text-[12px] font-medium text-[#4D4D4D] leading-tight">
                        {row.time}
                      </span>
                      <span className="text-[12px] font-medium text-[#4D4D4D] leading-tight">
                        {row.date}
                      </span>
                    </div>

                    {/* Col 4 (Order ID) */}
                    <div>
                      <button
                        type="button"
                        onClick={() => setActiveModalRow(row)}
                        className="text-[13px] font-bold text-[#28A8E7] hover:underline cursor-pointer"
                      >
                        {row.orderId}
                      </button>
                    </div>

                    {/* Col 5 (Customer) */}
                    <div className="flex flex-col justify-center max-w-[105px]">
                      <span className="text-[12px] font-medium text-[#4D4D4D] truncate leading-tight">
                        {row.customerName}
                      </span>
                      <a
                        href={`tel:${row.customerPhone}`}
                        className="text-[12px] font-medium text-[#28A8E7] hover:underline leading-tight"
                      >
                        {row.customerPhone}
                      </a>
                    </div>

                    {/* Col 6 (Coupon) */}
                    <div className="text-[13px] font-bold text-[#4D4D4D] truncate">
                      {row.couponCode}
                    </div>

                    {/* Col 7 (Img) */}
                    <div>
                      <div className="w-[49px] h-[49px] bg-[#F2F2F2] border border-slate-300 rounded-[5px] flex items-center justify-center overflow-hidden">
                        <ImageIcon size={20} className="text-[#4D4D4D]" />
                      </div>
                    </div>

                    {/* Col 8 (Type Pill) */}
                    <div className="flex justify-center">
                      <div className="w-[115px] h-[30px] rounded-full bg-[#DBE5FF] text-[#0059FF] text-[12px] font-bold flex items-center justify-center truncate px-2">
                        {row.typeLabel}
                      </div>
                    </div>

                    {/* Col 9 (Discount) */}
                    <div className="text-[13px] font-bold text-[#FF3300]">
                      {row.discountAmount.toLocaleString()}
                    </div>

                    {/* Col 10 (Order Value) */}
                    <div className="text-[13px] font-bold text-[#4D4D4D]">
                      {row.orderValue.toLocaleString()}
                    </div>

                    {/* Col 11 (Order Status Pill) */}
                    <div className="flex justify-center">
                      <div
                        className={`w-[115px] h-[30px] rounded-full text-[12px] font-bold flex items-center justify-center ${
                          row.orderStatus === "Delivered"
                            ? "bg-[#E8FFEA] text-[#25D366]"
                            : row.orderStatus === "Cancel"
                            ? "bg-[#FFEAE8] text-[#FF3300]"
                            : "bg-[#F1F4F7] text-[#4D4D4D]"
                        }`}
                      >
                        {row.orderStatus}
                      </div>
                    </div>

                    {/* Col 12 (Action Button) */}
                    <div className="flex justify-center">
                      <button
                        type="button"
                        onClick={() => setActiveModalRow(row)}
                        className="w-[40px] h-[30px] rounded-full bg-[#E8FFEA] text-[#25D366] flex items-center justify-center hover:brightness-95 cursor-pointer transition-all shadow-xs"
                        aria-label={`View details for ${row.orderId}`}
                      >
                        <Eye size={15} strokeWidth={2.2} />
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>

      {/* Part C — Bottom Summary Card */}
      <div className="mt-[60px]">
        <CouponSummaryFooterCard metrics={summaryMetrics} />
      </div>

      {/* Order Usage Detail Modal */}
      {activeModalRow && (
        <div
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150"
          onClick={() => setActiveModalRow(null)}
        >
          <div
            className="w-full max-w-[480px] bg-white rounded-[10px] p-6 shadow-xl border border-slate-200 animate-in zoom-in-95 duration-150"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 border-b border-[#E2E8F0]">
              <div className="flex items-center gap-2">
                <span className="text-[18px] font-extrabold text-[#4D4D4D]">
                  Order Usage Details
                </span>
                <span className="text-[14px] font-bold text-[#28A8E7]">
                  {activeModalRow.orderId}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setActiveModalRow(null)}
                className="w-8 h-8 rounded-full bg-[#F1F4F7] text-[#4D4D4D] flex items-center justify-center hover:bg-gray-200 cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            <div className="py-4 space-y-3 text-[13px]">
              <div className="flex justify-between items-center py-1 border-b border-[#F1F4F7]">
                <span className="text-[#9CA3AF]">Customer Name</span>
                <span className="font-semibold text-[#4D4D4D]">{activeModalRow.customerName}</span>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-[#F1F4F7]">
                <span className="text-[#9CA3AF]">Phone Number</span>
                <span className="font-semibold text-[#28A8E7]">{activeModalRow.customerPhone}</span>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-[#F1F4F7]">
                <span className="text-[#9CA3AF]">Coupon Code</span>
                <span className="font-bold text-[#4D4D4D] bg-[#F1F4F7] px-2 py-0.5 rounded-[4px]">
                  {activeModalRow.couponCode}
                </span>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-[#F1F4F7]">
                <span className="text-[#9CA3AF]">Coupon Type</span>
                <span className="font-bold text-[#0059FF] bg-[#DBE5FF] px-2 py-0.5 rounded-full">
                  {activeModalRow.typeLabel}
                </span>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-[#F1F4F7]">
                <span className="text-[#9CA3AF]">Discount Granted</span>
                <span className="font-bold text-[#FF3300]">
                  ৳ {activeModalRow.discountAmount.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-[#F1F4F7]">
                <span className="text-[#9CA3AF]">Total Order Value</span>
                <span className="font-bold text-[#4D4D4D]">
                  ৳ {activeModalRow.orderValue.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-[#F1F4F7]">
                <span className="text-[#9CA3AF]">Order Status</span>
                <span
                  className={`font-bold px-3 py-0.5 rounded-full ${
                    activeModalRow.orderStatus === "Delivered"
                      ? "bg-[#E8FFEA] text-[#25D366]"
                      : activeModalRow.orderStatus === "Cancel"
                      ? "bg-[#FFEAE8] text-[#FF3300]"
                      : "bg-[#F1F4F7] text-[#4D4D4D]"
                  }`}
                >
                  {activeModalRow.orderStatus}
                </span>
              </div>
              <div className="flex justify-between items-center py-1">
                <span className="text-[#9CA3AF]">Timestamp & Date</span>
                <span className="font-medium text-[#4D4D4D]">
                  {activeModalRow.time} • {activeModalRow.date}
                </span>
              </div>
            </div>

            <div className="pt-3 border-t border-[#E2E8F0] flex justify-end">
              <button
                type="button"
                onClick={() => setActiveModalRow(null)}
                className="px-5 py-2 bg-[#1877F2] text-white text-[13px] font-semibold rounded-[5px] hover:bg-[#1877F2]/90 cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
