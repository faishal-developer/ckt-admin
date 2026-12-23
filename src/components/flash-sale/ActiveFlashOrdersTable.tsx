"use client";

import React, { useMemo, useState } from "react";
import { Check, Package } from "lucide-react";
import { TablePaginationFooter } from "@/components/dashboard/TablePaginationFooter";

export type FlashOrderStatus = "Delivered" | "Pending" | "Cancel";

export interface ActiveFlashOrder {
  id: string;
  sn: string;
  time: string;
  date: string;
  flashSaleName: string;
  orderId: string;
  productName: string;
  type: "Flat" | "% Pct";
  discountLabel: string;
  currentPrice: number;
  regularPrice: number;
  soldQty: number;
  limitQty: number;
  status: FlashOrderStatus;
}

const MOCK_ACTIVE_FLASH_ORDERS: ActiveFlashOrder[] = [
  {
    id: "afo-1",
    sn: "01",
    time: "10:23:11 PM",
    date: "05/06/2026",
    flashSaleName: "Summer Flash Sale",
    orderId: "#3026",
    productName: "Wireless Headphone Pro",
    type: "Flat",
    discountLabel: "70৳",
    currentPrice: 250,
    regularPrice: 300,
    soldQty: 20,
    limitQty: 30,
    status: "Delivered",
  },
  {
    id: "afo-2",
    sn: "02",
    time: "10:18:45 PM",
    date: "05/06/2026",
    flashSaleName: "Summer Flash Sale",
    orderId: "#3025",
    productName: "ESP32 DevKit V1",
    type: "% Pct",
    discountLabel: "63৳",
    currentPrice: 250,
    regularPrice: 300,
    soldQty: 20,
    limitQty: 30,
    status: "Pending",
  },
  {
    id: "afo-3",
    sn: "03",
    time: "09:54:02 PM",
    date: "05/06/2026",
    flashSaleName: "Mega Weekend Deal",
    orderId: "#3024",
    productName: "Arduino Uno R3 Board",
    type: "Flat",
    discountLabel: "70৳",
    currentPrice: 430,
    regularPrice: 500,
    soldQty: 14,
    limitQty: 25,
    status: "Delivered",
  },
  {
    id: "afo-4",
    sn: "04",
    time: "09:41:28 PM",
    date: "05/06/2026",
    flashSaleName: "Midnight Tech Drop",
    orderId: "#3023",
    productName: "USB-C Fast Charger 65W",
    type: "% Pct",
    discountLabel: "180৳",
    currentPrice: 1020,
    regularPrice: 1200,
    soldQty: 9,
    limitQty: 20,
    status: "Cancel",
  },
  {
    id: "afo-5",
    sn: "05",
    time: "09:12:50 PM",
    date: "05/06/2026",
    flashSaleName: "Summer Flash Sale",
    orderId: "#3022",
    productName: "Soldering Iron Kit 60W",
    type: "Flat",
    discountLabel: "120৳",
    currentPrice: 680,
    regularPrice: 800,
    soldQty: 18,
    limitQty: 30,
    status: "Delivered",
  },
  {
    id: "afo-6",
    sn: "06",
    time: "08:47:19 PM",
    date: "05/06/2026",
    flashSaleName: "Robotics Hour Sale",
    orderId: "#3021",
    productName: "Li-Ion 18650 Battery Pack",
    type: "% Pct",
    discountLabel: "90৳",
    currentPrice: 510,
    regularPrice: 600,
    soldQty: 22,
    limitQty: 40,
    status: "Pending",
  },
  {
    id: "afo-7",
    sn: "07",
    time: "08:15:04 PM",
    date: "05/06/2026",
    flashSaleName: "Mega Weekend Deal",
    orderId: "#3020",
    productName: "Digital Multimeter DT830",
    type: "Flat",
    discountLabel: "60৳",
    currentPrice: 290,
    regularPrice: 350,
    soldQty: 11,
    limitQty: 20,
    status: "Delivered",
  },
  {
    id: "afo-8",
    sn: "08",
    time: "07:52:33 PM",
    date: "05/06/2026",
    flashSaleName: "Midnight Tech Drop",
    orderId: "#3019",
    productName: "Smart Relay Module 4Ch",
    type: "% Pct",
    discountLabel: "55৳",
    currentPrice: 225,
    regularPrice: 280,
    soldQty: 16,
    limitQty: 30,
    status: "Cancel",
  },
  {
    id: "afo-9",
    sn: "09",
    time: "07:20:41 PM",
    date: "05/06/2026",
    flashSaleName: "Summer Flash Sale",
    orderId: "#3018",
    productName: "Raspberry Pi 4 Case",
    type: "Flat",
    discountLabel: "85৳",
    currentPrice: 365,
    regularPrice: 450,
    soldQty: 13,
    limitQty: 25,
    status: "Delivered",
  },
  {
    id: "afo-10",
    sn: "10",
    time: "06:49:12 PM",
    date: "05/06/2026",
    flashSaleName: "Robotics Hour Sale",
    orderId: "#3017",
    productName: "Servo Motor SG90 Pack",
    type: "% Pct",
    discountLabel: "45৳",
    currentPrice: 205,
    regularPrice: 250,
    soldQty: 28,
    limitQty: 50,
    status: "Pending",
  },
];

const STATUS_BADGE_STYLES: Record<FlashOrderStatus, string> = {
  Delivered: "bg-[#E8FFEA] text-[#25D366]",
  Pending: "bg-[#FFF4E5] text-[#D97706]",
  Cancel: "bg-[#FFEAE8] text-[#FF3300]",
};

const GRID_CLASS =
  "grid grid-cols-[44px_48px_102px_minmax(150px,1.4fr)_86px_68px_72px_88px_118px_84px_104px] items-center px-4 gap-2";

interface ActiveFlashOrdersTableProps {
  searchQuery: string;
}

export const ActiveFlashOrdersTable: React.FC<ActiveFlashOrdersTableProps> = ({
  searchQuery,
}) => {
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const filteredOrders = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return MOCK_ACTIVE_FLASH_ORDERS;
    return MOCK_ACTIVE_FLASH_ORDERS.filter(
      (order) =>
        order.flashSaleName.toLowerCase().includes(q) ||
        order.orderId.toLowerCase().includes(q) ||
        order.productName.toLowerCase().includes(q) ||
        order.type.toLowerCase().includes(q) ||
        order.status.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  const totalRecords = filteredOrders.length;
  const totalPages = Math.max(1, Math.ceil(totalRecords / pageSize));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedOrders = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return filteredOrders.slice(start, start + pageSize);
  }, [filteredOrders, safePage, pageSize]);

  const allVisibleSelected =
    paginatedOrders.length > 0 &&
    paginatedOrders.every((order) => selectedIds.has(order.id));

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const toggleSelectAll = () => {
    if (allVisibleSelected) {
      setSelectedIds((prev) => {
        const next = new Set(prev);
        paginatedOrders.forEach((order) => next.delete(order.id));
        return next;
      });
    } else {
      setSelectedIds((prev) => {
        const next = new Set(prev);
        paginatedOrders.forEach((order) => next.add(order.id));
        return next;
      });
    }
  };

  const handleExportCsv = () => {
    const headers = [
      "SN",
      "Time",
      "Date",
      "Flash Sale",
      "Order ID",
      "Product",
      "Type",
      "Discount",
      "Current Price",
      "Regular Price",
      "Remark",
      "Status",
    ];
    const rows = filteredOrders.map((o) => [
      o.sn,
      o.time,
      o.date,
      `"${o.flashSaleName.replace(/"/g, '""')}"`,
      o.orderId,
      `"${o.productName.replace(/"/g, '""')}"`,
      o.type,
      o.discountLabel,
      o.currentPrice,
      o.regularPrice,
      `${o.soldQty}/${o.limitQty}`,
      o.status,
    ]);
    const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "active-flash-orders.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="w-full space-y-3">
      {selectedIds.size > 0 && (
        <div className="bg-[#DBE5FF]/40 border border-[#1877F2]/40 rounded-[5px] px-5 py-2.5 flex items-center justify-between text-xs text-[#1877F2] font-semibold">
          <span>
            {selectedIds.size} Flash Order{selectedIds.size > 1 ? "s" : ""} Selected
          </span>
          <button
            type="button"
            onClick={() => setSelectedIds(new Set())}
            className="text-xs text-[#FF3300] hover:underline font-bold cursor-pointer"
          >
            Clear Selection
          </button>
        </div>
      )}

      <div className="w-full overflow-x-auto">
        <div className="w-full min-w-[980px] border border-slate-200 rounded-[5px] bg-white overflow-hidden">
          {/* Header Strip */}
          <div
            className={`${GRID_CLASS} h-[42px] bg-[#F9FAFB] border-b border-slate-200 text-[13px] font-bold text-[#4D4D4D]`}
          >
            <div className="flex items-center justify-center">
              <button
                type="button"
                onClick={toggleSelectAll}
                aria-label="Select all active flash orders"
                className={`w-[22px] h-[22px] rounded-[5px] border flex items-center justify-center transition-colors cursor-pointer ${
                  allVisibleSelected
                    ? "bg-[#1877F2] border-[#1877F2] text-white"
                    : "bg-white border-slate-300 hover:border-[#1877F2]"
                }`}
              >
                {allVisibleSelected && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
              </button>
            </div>
            <div>SN</div>
            <div>Time</div>
            <div>Flash Sale</div>
            <div>Order ID</div>
            <div className="text-center">Image</div>
            <div>Type</div>
            <div>Discount</div>
            <div>Current Price</div>
            <div>Remark</div>
            <div className="text-center">Status</div>
          </div>

          {/* Data Rows */}
          {paginatedOrders.length === 0 ? (
            <div className="py-12 text-center text-sm text-[#6B7280]">
              No active flash orders found matching your search.
            </div>
          ) : (
            <div className="divide-y divide-slate-200">
              {paginatedOrders.map((order) => {
                const isSelected = selectedIds.has(order.id);
                return (
                  <div
                    key={order.id}
                    className={`${GRID_CLASS} min-h-[68px] py-2.5 text-[13px] text-[#4D4D4D] transition-colors ${
                      isSelected ? "bg-[#F0F7FF]" : "bg-white hover:bg-slate-50/70"
                    }`}
                  >
                    {/* Checkbox */}
                    <div className="flex items-center justify-center">
                      <button
                        type="button"
                        onClick={() => toggleSelect(order.id)}
                        aria-label={`Select order ${order.orderId}`}
                        className={`w-[22px] h-[22px] rounded-[5px] border flex items-center justify-center transition-colors cursor-pointer ${
                          isSelected
                            ? "bg-[#1877F2] border-[#1877F2] text-white"
                            : "bg-white border-slate-300 hover:border-[#1877F2]"
                        }`}
                      >
                        {isSelected && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
                      </button>
                    </div>

                    {/* SN */}
                    <div className="font-medium text-[#4D4D4D]">{order.sn}</div>

                    {/* Time (stacked) */}
                    <div className="leading-snug">
                      <div className="text-[12px] font-medium text-[#4D4D4D] whitespace-nowrap">
                        {order.time}
                      </div>
                      <div className="text-[11px] text-[#9CA3AF] whitespace-nowrap">
                        {order.date}
                      </div>
                    </div>

                    {/* Flash Sale */}
                    <div className="min-w-0">
                      <div className="font-medium text-[#374151] truncate">
                        {order.flashSaleName}
                      </div>
                      <div className="text-[11px] text-[#9CA3AF] truncate">
                        {order.productName}
                      </div>
                    </div>

                    {/* Order ID */}
                    <div className="font-bold text-[#28A8E7] whitespace-nowrap">
                      {order.orderId}
                    </div>

                    {/* Image Thumbnail */}
                    <div className="flex items-center justify-center">
                      <div
                        className="w-[46px] h-[46px] rounded-[4.5px] bg-[#F2F2F2] border border-slate-200/80 flex items-center justify-center text-[#9CA3AF]"
                        title={order.productName}
                      >
                        <Package className="w-5 h-5" />
                      </div>
                    </div>

                    {/* Type */}
                    <div className="font-medium text-[#4D4D4D] whitespace-nowrap">
                      {order.type}
                    </div>

                    {/* Discount Pill */}
                    <div>
                      <span className="inline-flex items-center justify-center min-w-[54px] h-[26px] px-2.5 rounded-full bg-[#DBE5FF] text-[#0059FF] text-[12px] font-semibold whitespace-nowrap">
                        {order.discountLabel}
                      </span>
                    </div>

                    {/* Current Price */}
                    <div className="whitespace-nowrap font-medium">
                      <span className="text-[#1F2937]">{order.currentPrice}৳</span>
                      <span className="text-[#9CA3AF] mx-1">/</span>
                      <span className="text-[#9CA3AF]">{order.regularPrice}৳</span>
                    </div>

                    {/* Remark */}
                    <div className="whitespace-nowrap font-medium">
                      <span className="text-[#1F2937]">{order.soldQty}</span>
                      <span className="text-[#9CA3AF] mx-1">/</span>
                      <span className="text-[#9CA3AF]">{order.limitQty}</span>
                    </div>

                    {/* Status Pill */}
                    <div className="flex items-center justify-center">
                      <span
                        className={`inline-flex items-center justify-center min-w-[78px] h-[26px] px-3 rounded-full text-[12px] font-semibold whitespace-nowrap ${STATUS_BADGE_STYLES[order.status]}`}
                      >
                        {order.status}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Common Pagination Footer */}
      <TablePaginationFooter
        selectedCount={selectedIds.size}
        currentPage={safePage}
        totalPages={totalPages}
        pageSize={pageSize}
        totalRecords={totalRecords}
        onPageChange={(page) => setCurrentPage(Math.max(1, Math.min(page, totalPages)))}
        onPageSizeChange={(size) => {
          setPageSize(size);
          setCurrentPage(1);
        }}
        onExportClick={handleExportCsv}
      />
    </div>
  );
};
