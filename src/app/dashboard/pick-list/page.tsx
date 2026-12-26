"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Check,
  PackageCheck,
  Printer,
  Search,
  Sparkles,
} from "lucide-react";
import { AdminShell } from "@/components/layout/AdminShell";
import { TablePaginationFooter } from "@/components/dashboard/TablePaginationFooter";

interface PickListItem {
  id: string;
  productId: string;
  name: string;
  sku: string;
  rackLocation: string;
  orderIds: string[];
  qtyToPick: number;
  picked: boolean;
}

// TODO (Backend Direction): System should auto-generate this list daily by
// aggregating today's approved/processing order line items grouped by SKU.
// Badge format on DashboardHeader: `${uniqueProducts}/${totalUnits}` (e.g. 11/26).
const INITIAL_PICK_LIST: PickListItem[] = [
  {
    id: "pl-1",
    productId: "#P2026",
    name: "Arduino UNO R3 (DIP) with USB Cable",
    sku: "CKT-ARD-UNO-R3",
    rackLocation: "A1-02",
    orderIds: ["#ORD-9421", "#ORD-9424", "#ORD-9428"],
    qtyToPick: 4,
    picked: false,
  },
  {
    id: "pl-2",
    productId: "#P2027",
    name: "ESP32-WROOM-32 DevKit V1 (30 Pin)",
    sku: "CKT-ESP32-30P",
    rackLocation: "A1-05",
    orderIds: ["#ORD-9421", "#ORD-9425"],
    qtyToPick: 3,
    picked: true,
  },
  {
    id: "pl-3",
    productId: "#P2028",
    name: "SG90 Micro Servo Motor 9g",
    sku: "CKT-MOT-SG90",
    rackLocation: "B2-01",
    orderIds: ["#ORD-9422", "#ORD-9426"],
    qtyToPick: 5,
    picked: false,
  },
  {
    id: "pl-4",
    productId: "#P2029",
    name: "HC-SR04 Ultrasonic Distance Sensor",
    sku: "CKT-SEN-HCSR04",
    rackLocation: "C1-04",
    orderIds: ["#ORD-9422"],
    qtyToPick: 2,
    picked: true,
  },
  {
    id: "pl-5",
    productId: "#P2030",
    name: "L298N Dual H-Bridge Motor Driver Module",
    sku: "CKT-DRV-L298N",
    rackLocation: "B1-03",
    orderIds: ["#ORD-9423", "#ORD-9429"],
    qtyToPick: 2,
    picked: false,
  },
  {
    id: "pl-6",
    productId: "#P2031",
    name: "11.1V 2200mAh 3S 30C LiPo Battery Pack",
    sku: "CKT-BAT-3S2200",
    rackLocation: "D1-01",
    orderIds: ["#ORD-9424"],
    qtyToPick: 1,
    picked: false,
  },
  {
    id: "pl-7",
    productId: "#P2032",
    name: "830-Point Solderless Breadboard",
    sku: "CKT-BRD-830",
    rackLocation: "C2-06",
    orderIds: ["#ORD-9425", "#ORD-9427"],
    qtyToPick: 3,
    picked: true,
  },
  {
    id: "pl-8",
    productId: "#P2033",
    name: "Jumper Wire Set (M-M / M-F / F-F, 120pcs)",
    sku: "CKT-WIR-JMP120",
    rackLocation: "C2-02",
    orderIds: ["#ORD-9426"],
    qtyToPick: 2,
    picked: false,
  },
  {
    id: "pl-9",
    productId: "#P2034",
    name: "LM2596 DC-DC Buck Converter Module",
    sku: "CKT-PWR-LM2596",
    rackLocation: "B3-04",
    orderIds: ["#ORD-9427"],
    qtyToPick: 2,
    picked: false,
  },
  {
    id: "pl-10",
    productId: "#P2035",
    name: "DHT22 Temperature & Humidity Sensor",
    sku: "CKT-SEN-DHT22",
    rackLocation: "C1-08",
    orderIds: ["#ORD-9428"],
    qtyToPick: 1,
    picked: false,
  },
  {
    id: "pl-11",
    productId: "#P2036",
    name: "60W Adjustable Temperature Soldering Iron",
    sku: "CKT-TOL-SLD60W",
    rackLocation: "D2-03",
    orderIds: ["#ORD-9429"],
    qtyToPick: 1,
    picked: false,
  },
];

export default function PickListPage() {
  const [items, setItems] = useState<PickListItem[]>(INITIAL_PICK_LIST);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | "pending" | "picked">("all");
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  const summary = useMemo(() => {
    const totalProducts = items.length;
    const totalUnits = items.reduce((sum, item) => sum + item.qtyToPick, 0);
    const pickedUnits = items
      .filter((i) => i.picked)
      .reduce((sum, item) => sum + item.qtyToPick, 0);
    const pendingProducts = items.filter((i) => !i.picked).length;
    return {
      totalProducts,
      totalUnits,
      pickedUnits,
      pendingUnits: totalUnits - pickedUnits,
      pendingProducts,
    };
  }, [items]);

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((item) => {
      if (statusFilter === "pending" && item.picked) return false;
      if (statusFilter === "picked" && !item.picked) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.sku.toLowerCase().includes(q) ||
        item.productId.toLowerCase().includes(q) ||
        item.rackLocation.toLowerCase().includes(q) ||
        item.orderIds.some((o) => o.toLowerCase().includes(q))
      );
    });
  }, [items, search, statusFilter]);

  const totalRecords = filteredItems.length;
  const totalPages = Math.max(1, Math.ceil(totalRecords / pageSize));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedItems = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return filteredItems.slice(start, start + pageSize);
  }, [filteredItems, safePage, pageSize]);

  const handleExportCsv = () => {
    const target =
      selectedIds.size > 0
        ? filteredItems.filter((item) => selectedIds.has(item.id))
        : filteredItems;
    const headers = ["SN", "Product ID", "Product Name", "SKU", "Rack", "Orders", "Qty", "Status"];
    const rows = target.map((item, i) => [
      i + 1,
      item.productId,
      `"${item.name.replace(/"/g, '""')}"`,
      item.sku,
      item.rackLocation,
      `"${item.orderIds.join(", ")}"`,
      item.qtyToPick,
      item.picked ? "Picked" : "Pending",
    ]);
    const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "pick-list.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const togglePicked = (id: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, picked: !item.picked } : item
      )
    );
  };

  const allVisibleSelected =
    paginatedItems.length > 0 &&
    paginatedItems.every((item) => selectedIds.has(item.id));

  const toggleSelectAll = () => {
    if (allVisibleSelected) {
      setSelectedIds((prev) => {
        const next = new Set(prev);
        paginatedItems.forEach((item) => next.delete(item.id));
        return next;
      });
    } else {
      setSelectedIds((prev) => {
        const next = new Set(prev);
        paginatedItems.forEach((item) => next.add(item.id));
        return next;
      });
    }
  };

  const toggleSelectOne = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <AdminShell>
      <div className="w-full mx-auto py-2 space-y-3">
        {/* Header */}
        <div className="px-1 py-1.5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <Link
              href="/"
              className="mt-0.5 w-8 h-8 rounded-full border border-[#CBD5E1] flex items-center justify-center text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0C3B79] transition-colors print:hidden"
              title="Back to Dashboard"
            >
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-xl font-bold text-[#0C3B79]">
                  Today&apos;s Pick List
                </h1>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-semibold">
                  <Sparkles className="w-3 h-3" />
                  System Generated
                </span>
              </div>
              <p className="text-xs text-[#64748B] mt-1">
                Auto-aggregated from today&apos;s orders:{" "}
                <strong className="text-[#0C3B79]">
                  {summary.totalProducts} products
                </strong>{" "}
                ({summary.totalUnits} total items to pick).
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="h-9 px-3.5 rounded-[5px] border border-[#CBD5E1] bg-white hover:bg-[#F8FAFC] text-[#0C3B79] text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors print:hidden"
          >
            <Printer className="w-4 h-4" />
            Print Pick List
          </button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="bg-white rounded-[6px] border border-[#E2E8F0] p-3.5">
            <p className="text-[11px] font-medium text-[#64748B]">
              Products Ordered
            </p>
            <p className="text-2xl font-bold text-[#0C3B79] mt-0.5">
              {summary.totalProducts}
            </p>
          </div>
          <div className="bg-white rounded-[6px] border border-[#E2E8F0] p-3.5">
            <p className="text-[11px] font-medium text-[#64748B]">
              Total Items (Units)
            </p>
            <p className="text-2xl font-bold text-[#1877F2] mt-0.5">
              {summary.totalUnits}
            </p>
          </div>
          <div className="bg-white rounded-[6px] border border-[#E2E8F0] p-3.5">
            <p className="text-[11px] font-medium text-[#64748B]">
              Pending to Pick
            </p>
            <p className="text-2xl font-bold text-amber-600 mt-0.5">
              {summary.pendingUnits}{" "}
              <span className="text-xs font-medium text-[#64748B]">
                ({summary.pendingProducts} prod)
              </span>
            </p>
          </div>
          <div className="bg-white rounded-[6px] border border-[#E2E8F0] p-3.5">
            <p className="text-[11px] font-medium text-[#64748B]">
              Picked Units
            </p>
            <p className="text-2xl font-bold text-emerald-600 mt-0.5 flex items-center gap-1.5">
              <PackageCheck className="w-5 h-5" />
              {summary.pickedUnits}
            </p>
          </div>
        </div>

        {/* Search & Filter */}
        <div className="bg-white rounded-[6px] border border-[#E2E8F0] shadow-2xs overflow-hidden">
          <div className="p-3.5 border-b border-[#E2EDF4] flex flex-wrap items-center justify-between gap-3 print:hidden">
            <div className="flex flex-wrap items-center gap-2.5 flex-1 min-w-0">
              <div className="relative w-full sm:max-w-xs">
                <Search className="w-4 h-4 text-[#94A3B8] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search product, SKU, rack, order..."
                  className="w-full h-9 pl-9 pr-3 rounded-[5px] border border-[#CBD5E1] text-xs text-[#1E293B] focus:outline-none focus:border-[#1877F2]"
                />
              </div>

              <div className="flex items-center gap-1.5">
                {(["all", "pending", "picked"] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setStatusFilter(tab)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold capitalize transition-colors cursor-pointer ${
                      statusFilter === tab
                        ? "bg-[#1877F2] text-white"
                        : "bg-[#F1F4F7] text-[#475569] hover:bg-[#E2EDF4]"
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {selectedIds.size > 0 && (
                <button
                  type="button"
                  onClick={() => setSelectedIds(new Set())}
                  className="text-xs text-[#64748B] hover:text-red-600 font-medium cursor-pointer"
                >
                  Clear ({selectedIds.size})
                </button>
              )}
              <button
                type="button"
                onClick={() => window.print()}
                className="h-9 px-3.5 rounded-[5px] bg-[#1877F2] hover:bg-[#1664d9] text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors shrink-0"
              >
                <Printer className="w-4 h-4" />
                {selectedIds.size > 0
                  ? `Print Selected (${selectedIds.size})`
                  : "Print"}
              </button>
            </div>
          </div>

          {/* Simple Pick List Table */}
          <div className="overflow-x-auto">
            <table className="w-full min-w-[780px] border-collapse text-left">
              <thead>
                <tr className="h-9 bg-[#D1E4FC] text-[#0C3B79] text-xs font-semibold">
                  <th className="w-12 px-3 text-center print:hidden">
                    <button
                      type="button"
                      onClick={toggleSelectAll}
                      aria-label="Select all products for printing"
                      className={`w-[18px] h-[18px] rounded-[4px] border flex items-center justify-center mx-auto transition-colors cursor-pointer ${
                        allVisibleSelected
                          ? "bg-[#1877F2] border-[#1877F2] text-white"
                          : "bg-white border-slate-400 hover:border-[#1877F2]"
                      }`}
                    >
                      {allVisibleSelected && <Check className="w-3 h-3 stroke-[3]" />}
                    </button>
                  </th>
                  <th className="w-12 px-2 text-center">SN</th>
                  <th className="px-3">Product</th>
                  <th className="w-24 px-3 text-center">Rack</th>
                  <th className="w-44 px-3">Orders</th>
                  <th className="w-28 px-3 text-center">Qty to Pick</th>
                  <th className="w-24 px-3 text-center print:hidden">Pick</th>
                  <th className="w-24 px-3 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2EDF4] text-xs">
                {filteredItems.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="py-10 text-center text-[#64748B]">
                      No items found in the pick list.
                    </td>
                  </tr>
                ) : (
                  paginatedItems.map((item, idx) => {
                    const isSelected = selectedIds.has(item.id);
                    const hideOnPrint = selectedIds.size > 0 && !isSelected;
                    return (
                    <tr
                      key={item.id}
                      className={`h-14 transition-colors ${
                        hideOnPrint ? "print:hidden" : ""
                      } ${
                        isSelected
                          ? "bg-[#F0F7FF]"
                          : item.picked
                            ? "bg-emerald-50/40 text-[#64748B]"
                            : "hover:bg-[#F8FAFC]"
                      }`}
                    >
                      <td className="px-3 text-center print:hidden">
                        <button
                          type="button"
                          onClick={() => toggleSelectOne(item.id)}
                          aria-label={`Select ${item.name} for printing`}
                          className={`w-[18px] h-[18px] rounded-[4px] border flex items-center justify-center mx-auto transition-colors cursor-pointer ${
                            isSelected
                              ? "bg-[#1877F2] border-[#1877F2] text-white"
                              : "bg-white border-slate-300 hover:border-[#1877F2]"
                          }`}
                        >
                          {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                        </button>
                      </td>
                      <td className="px-2 text-center">
                        <span className="inline-flex w-7 h-[22px] rounded-[2px] bg-white dark:bg-slate-800 border border-[#E2EDF4] dark:border-slate-600 items-center justify-center font-medium text-[#4D4D4D] dark:text-slate-200">
                          {(safePage - 1) * pageSize + idx + 1}
                        </span>
                      </td>
                      <td className="px-3">
                        <div
                          className={`font-semibold text-[13px] ${
                            item.picked
                              ? "line-through text-[#94A3B8]"
                              : "text-[#1E293B]"
                          }`}
                        >
                          {item.name}
                        </div>
                        <div className="text-[11px] text-[#64748B]">
                          {item.productId} · {item.sku}
                        </div>
                      </td>
                      <td className="px-3 text-center">
                        <span className="px-2 py-0.5 rounded bg-[#F1F4F7] border border-[#CBD5E1] font-mono text-[11px] font-semibold text-[#0C3B79]">
                          {item.rackLocation}
                        </span>
                      </td>
                      <td className="px-3 text-[11px] text-[#475569]">
                        {item.orderIds.join(", ")}
                      </td>
                      <td className="px-3 text-center">
                        <span className="inline-flex items-center justify-center min-w-[52px] h-7 px-2.5 rounded-full bg-[#E8F1FD] text-[#0C3B79] font-bold text-xs">
                          {item.qtyToPick} pcs
                        </span>
                      </td>
                      <td className="px-3 text-center print:hidden">
                        <button
                          type="button"
                          role="switch"
                          aria-checked={item.picked}
                          aria-label={`Toggle picked status for ${item.name}`}
                          onClick={() => togglePicked(item.id)}
                          className={`relative inline-flex items-center w-[54px] h-[24px] rounded-full border p-0.5 cursor-pointer transition-colors ${
                            item.picked
                              ? "bg-[#25D366] border-[#25D366]"
                              : "bg-[#E2E8F0] border-slate-300"
                          }`}
                        >
                          <span
                            className={`text-[9px] font-bold uppercase select-none transition-all ${
                              item.picked
                                ? "text-white pl-1.5"
                                : "text-[#64748B] pl-5"
                            }`}
                          >
                            {item.picked ? "ON" : "OFF"}
                          </span>
                          <span
                            className={`absolute w-[18px] h-[18px] rounded-full bg-white shadow-xs transition-transform duration-200 ${
                              item.picked
                                ? "translate-x-[30px]"
                                : "translate-x-0"
                            }`}
                          />
                        </button>
                      </td>
                      <td className="px-3 text-center">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                            item.picked
                              ? "bg-emerald-100 text-emerald-700"
                              : "bg-amber-100 text-amber-700"
                          }`}
                        >
                          {item.picked ? "Picked" : "Pending"}
                        </span>
                      </td>
                    </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Common Pagination Footer */}
        <div className="print:hidden">
          <TablePaginationFooter
            selectedCount={selectedIds.size}
            currentPage={safePage}
            totalPages={totalPages}
            pageSize={pageSize}
            totalRecords={totalRecords}
            onPageChange={(page) =>
              setCurrentPage(Math.max(1, Math.min(page, totalPages)))
            }
            onPageSizeChange={(size) => {
              setPageSize(size);
              setCurrentPage(1);
            }}
            onExportClick={handleExportCsv}
          />
        </div>
      </div>
    </AdminShell>
  );
}
