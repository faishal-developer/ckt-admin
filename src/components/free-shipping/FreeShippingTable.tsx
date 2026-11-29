"use client";

import React, { useState, useMemo } from "react";
import { Eye, Check, X, ChevronLeft, ChevronRight } from "lucide-react";
import { FreeShippingOrderRow, FreeShippingSummaryMetrics } from "@/types/freeShipping";

interface FreeShippingTableProps {
  rows: FreeShippingOrderRow[];
  selectedRowIds: Set<string>;
  onToggleRow: (id: string) => void;
  onToggleAll: () => void;
  summaryMetrics: FreeShippingSummaryMetrics;
}

const GRID_TEMPLATE =
  "grid-cols-[44px_36px_96px_80px_minmax(220px,1.2fr)_130px_80px_90px_125px_55px]";

export const FreeShippingTable: React.FC<FreeShippingTableProps> = ({
  rows,
  selectedRowIds,
  onToggleRow,
  onToggleAll,
  summaryMetrics,
}) => {
  const [activeModalRow, setActiveModalRow] = useState<FreeShippingOrderRow | null>(null);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(12);

  const totalPages = Math.max(1, Math.ceil(rows.length / pageSize));

  // Paginated slice
  const paginatedRows = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return rows.slice(start, start + pageSize);
  }, [rows, currentPage, pageSize]);

  const isAllSelected =
    paginatedRows.length > 0 && paginatedRows.every((r) => selectedRowIds.has(r.id));
  const isSomeSelected =
    paginatedRows.some((r) => selectedRowIds.has(r.id)) && !isAllSelected;

  return (
    <div className="w-full space-y-4">
      {/* Table Container with Horizontal Scroll fallback */}
      <div className="w-full overflow-x-auto">
        <div className="min-w-[980px]">
          {/* Table Header Row */}
          <div
            className={`bg-[#F9FAFB] border border-[#9CA3AF] rounded-[3px] h-[42px] px-5 grid ${GRID_TEMPLATE} items-center text-xs font-semibold text-[#4D4D4D]`}
          >
            {/* Col 1: Master Checkbox */}
            <div className="flex items-center">
              <button
                type="button"
                onClick={onToggleAll}
                className="w-6 h-6 rounded-[5px] border border-[#4D4D4D] bg-white flex items-center justify-center cursor-pointer transition-colors"
                aria-label="Select all orders"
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

            {/* Col 5: Offer */}
            <div>Offer</div>

            {/* Col 6: Location */}
            <div>Location</div>

            {/* Col 7: Discount */}
            <div>Discount</div>

            {/* Col 8: Order Value */}
            <div>Order Value</div>

            {/* Col 9: Order Status */}
            <div className="text-center">Order Status</div>

            {/* Col 10: Action */}
            <div className="text-center">Action</div>
          </div>

          {/* Table Rows */}
          <div className="space-y-1.5 mt-2.5">
            {paginatedRows.length === 0 ? (
              <div className="min-h-[100px] bg-white border border-[#E2E8F0] rounded-[5px] flex items-center justify-center text-xs text-[#4D4D4D]">
                No free shipping orders found matching the selected criteria.
              </div>
            ) : (
              paginatedRows.map((row) => {
                const isSelected = selectedRowIds.has(row.id);

                return (
                  <div
                    key={row.id}
                    className={`bg-white border border-[#E2E8F0] rounded-[5px] min-h-[69px] px-5 py-3 grid ${GRID_TEMPLATE} items-center hover:border-[#9CA3AF] transition-colors ${
                      isSelected ? "bg-[#1877F2]/5" : ""
                    }`}
                  >
                    {/* Col 1: Checkbox */}
                    <div className="flex items-center">
                      <button
                        type="button"
                        onClick={() => onToggleRow(row.id)}
                        className={`w-6 h-6 rounded-[5px] border border-[#4D4D4D] bg-white flex items-center justify-center cursor-pointer transition-colors ${
                          isSelected ? "border-[#1877F2] bg-[#1877F2]/10" : ""
                        }`}
                        aria-label={`Select order ${row.orderId}`}
                      >
                        {isSelected && <Check size={14} className="text-[#1877F2] stroke-[3]" />}
                      </button>
                    </div>

                    {/* Col 2: SN */}
                    <div className="text-xs font-semibold text-[#4D4D4D]">{row.sn}</div>

                    {/* Col 3: Time (Two-line) */}
                    <div className="flex flex-col text-xs text-[#4D4D4D] leading-tight">
                      <span className="font-medium">{row.time}</span>
                      <span className="text-[#898989]">{row.date}</span>
                    </div>

                    {/* Col 4: Order ID */}
                    <div>
                      <button
                        type="button"
                        onClick={() => setActiveModalRow(row)}
                        className="text-xs font-semibold text-[#28A8E7] hover:underline cursor-pointer"
                      >
                        {row.orderId}
                      </button>
                    </div>

                    {/* Col 5: Offer (Customer + Free Shipping Pill) */}
                    <div className="flex items-center justify-between gap-2 pr-3">
                      <div className="flex flex-col min-w-0">
                        <span className="text-xs font-medium text-[#4D4D4D] truncate">
                          {row.customerName}
                        </span>
                        <a
                          href={`tel:${row.customerPhone}`}
                          className="text-xs font-medium text-[#28A8E7] hover:underline truncate"
                        >
                          {row.customerPhone}
                        </a>
                      </div>
                      <div className="bg-[#DBE5FF] text-[#0059FF] rounded-full px-3.5 py-1 text-[11px] font-semibold shrink-0">
                        {row.offerBadge}
                      </div>
                    </div>

                    {/* Col 6: Location (Two-line) */}
                    <div className="flex flex-col text-xs text-[#4D4D4D] leading-tight pr-2">
                      <span className="font-medium truncate">{row.area}</span>
                      <span className="text-[#898989] truncate">{row.district}</span>
                    </div>

                    {/* Col 7: Discount */}
                    <div>
                      <div className="bg-[#DBE5FF] text-[#0059FF] rounded-full px-3 py-1 text-xs font-semibold inline-block">
                        {row.discountAmount} ৳
                      </div>
                    </div>

                    {/* Col 8: Order Value */}
                    <div className="text-xs font-semibold text-[#4D4D4D]">
                      {row.orderValue.toLocaleString()}
                    </div>

                    {/* Col 9: Order Status */}
                    <div className="flex justify-center">
                      <div
                        className={`rounded-full px-4 py-1 text-xs font-medium w-[115px] text-center ${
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

                    {/* Col 10: Action */}
                    <div className="flex justify-center">
                      <button
                        type="button"
                        onClick={() => setActiveModalRow(row)}
                        className="bg-[#E8FFEA] text-[#25D366] w-[40px] h-[30px] rounded-full flex items-center justify-center hover:brightness-95 cursor-pointer transition-all shadow-xs"
                        aria-label={`View order ${row.orderId}`}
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

      {/* Table Summary & Pagination Footer */}
      <div className="bg-[#F9FAFB] rounded-[5px] shadow-xs p-4 mt-6 border border-[#E2EDF4]">
        {/* Top Aggregated Metrics Row */}
        <div className="flex flex-wrap items-center justify-between text-xs font-semibold text-[#4D4D4D] pb-3 border-b border-[#4D4D4D] gap-2">
          <div>Total Order: {summaryMetrics.totalOrders}</div>
          <div>Total Discount: {summaryMetrics.totalDiscount.toLocaleString()} ৳</div>
          <div>Total Customer: {summaryMetrics.totalCustomers}</div>
          <div>Unique Customer: {summaryMetrics.uniqueCustomers}</div>
        </div>

        {/* Bottom Pagination Controls */}
        <div className="pt-3 flex flex-wrap items-center justify-between gap-3">
          {/* Left: Rows-per-page selector */}
          <div className="flex items-center gap-2">
            <span className="text-xs text-[#808080]">Rows:</span>
            <select
              value={pageSize}
              onChange={(e) => {
                setPageSize(Number(e.target.value));
                setCurrentPage(1);
              }}
              className="bg-white rounded-[5px] h-[34px] px-3 text-sm font-bold text-[#4D4D4D] border border-[#9CA3AF] outline-none cursor-pointer shadow-2xs"
            >
              <option value={12}>12</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
            </select>
          </div>

          {/* Center & Right: Page navigation buttons */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="bg-white rounded-[5px] w-[34px] h-[34px] border border-[#9CA3AF] flex items-center justify-center text-[#4D4D4D] disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-50 cursor-pointer"
            >
              <ChevronLeft size={16} />
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((pg) => {
              const isActive = currentPage === pg;

              return (
                <button
                  key={pg}
                  type="button"
                  onClick={() => setCurrentPage(pg)}
                  className={`rounded-[5px] min-w-[34px] h-[34px] px-2 text-sm font-bold flex items-center justify-center cursor-pointer transition-colors ${
                    isActive
                      ? "bg-[#1877F2] text-white shadow-xs"
                      : "bg-white text-[#4D4D4D] border border-[#9CA3AF] hover:border-[#1877F2]"
                  }`}
                >
                  {pg}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="bg-white rounded-[5px] w-[34px] h-[34px] border border-[#9CA3AF] flex items-center justify-center text-[#4D4D4D] disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-50 cursor-pointer"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Order Quick-View Modal */}
      {activeModalRow && (
        <div
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150"
          onClick={() => setActiveModalRow(null)}
        >
          <div
            className="w-full max-w-[480px] bg-white rounded-[10px] p-6 shadow-xl border border-[#9CA3AF] animate-in zoom-in-95 duration-150"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0]">
              <div className="flex items-center gap-2">
                <span className="text-base font-bold text-[#4D4D4D]">
                  Free Shipping Order
                </span>
                <span className="text-sm font-bold text-[#28A8E7]">
                  {activeModalRow.orderId}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setActiveModalRow(null)}
                className="w-7 h-7 rounded-full bg-[#F1F4F7] text-[#4D4D4D] flex items-center justify-center hover:bg-gray-200 cursor-pointer"
              >
                <X size={15} />
              </button>
            </div>

            <div className="py-4 space-y-2.5 text-xs">
              <div className="flex justify-between items-center py-1 border-b border-[#F1F4F7]">
                <span className="text-[#898989]">Customer</span>
                <span className="font-semibold text-[#4D4D4D]">{activeModalRow.customerName}</span>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-[#F1F4F7]">
                <span className="text-[#898989]">Phone</span>
                <span className="font-semibold text-[#28A8E7]">{activeModalRow.customerPhone}</span>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-[#F1F4F7]">
                <span className="text-[#898989]">Delivery Zone</span>
                <span className="font-semibold text-[#4D4D4D]">
                  {activeModalRow.area}, {activeModalRow.district} ({activeModalRow.isDhaka ? "Dhaka 1250 BDT+" : "Outside Dhaka 2500 BDT+"})
                </span>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-[#F1F4F7]">
                <span className="text-[#898989]">Shipping Waiver</span>
                <span className="font-bold text-[#0059FF] bg-[#DBE5FF] px-2.5 py-0.5 rounded-full">
                  {activeModalRow.discountAmount} ৳ Discount
                </span>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-[#F1F4F7]">
                <span className="text-[#898989]">Order Value</span>
                <span className="font-bold text-[#4D4D4D]">
                  ৳ {activeModalRow.orderValue.toLocaleString()}
                </span>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-[#F1F4F7]">
                <span className="text-[#898989]">Order Status</span>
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
                <span className="text-[#898989]">Timestamp</span>
                <span className="text-[#4D4D4D] font-medium">
                  {activeModalRow.time} • {activeModalRow.date}
                </span>
              </div>
            </div>

            <div className="pt-3 border-t border-[#E2E8F0] flex justify-end">
              <button
                type="button"
                onClick={() => setActiveModalRow(null)}
                className="px-4 py-1.5 bg-[#1877F2] text-white text-xs font-semibold rounded-[5px] hover:bg-[#1877F2]/90 cursor-pointer"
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
