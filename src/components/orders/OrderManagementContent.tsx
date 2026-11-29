"use client";

import React, { useState, useMemo } from "react";
import { OrderFilterBar } from "./OrderFilterBar";
import { OrderCard } from "./OrderCard";
import { OrderPagination } from "./OrderPagination";
import { OrderDetailsModal } from "./OrderDetailsModal";
import { OrderEditModal } from "./OrderEditModal";
import { OrderShareModal } from "./OrderShareModal";
import {
  OrderRecord,
  OrderStatus,
  PaymentTypeFilter,
  OrderSortOption,
} from "./orderDetailsTypes";
import { MOCK_ORDERS_DATA } from "./orderDetailsMockData";
import { CheckSquare, Square, Printer, CheckCircle } from "lucide-react";

interface OrderManagementContentProps {
  lockedStatus?: OrderStatus;
}

export function OrderManagementContent({ lockedStatus }: OrderManagementContentProps = {}) {
  const [orders, setOrders] = useState<OrderRecord[]>(MOCK_ORDERS_DATA);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatus, setSelectedStatus] = useState<OrderStatus>(lockedStatus || "All Orders");
  const [selectedPaymentType, setSelectedPaymentType] = useState<PaymentTypeFilter>("All Types");
  const [selectedSort, setSelectedSort] = useState<OrderSortOption>("Newest First");
  const [selectedOrderIds, setSelectedOrderIds] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  // Modal states
  const [viewingOrder, setViewingOrder] = useState<OrderRecord | null>(null);
  const [editingOrder, setEditingOrder] = useState<OrderRecord | null>(null);
  const [sharingOrder, setSharingOrder] = useState<OrderRecord | null>(null);

  const effectiveStatus = lockedStatus || selectedStatus;

  // 1. Filter and Sort logic
  const filteredOrders = useMemo(() => {
    return orders
      .filter((ord) => {
        // Status filter
        if (effectiveStatus !== "All Orders" && ord.status !== effectiveStatus) {
          return false;
        }

        // Payment type filter
        if (selectedPaymentType !== "All Types") {
          if (selectedPaymentType === "Pre-Paid" && ord.paymentStatus.type !== "Paid") {
            return false;
          }
          if (
            selectedPaymentType !== "Pre-Paid" &&
            ord.paymentStatus.type !== selectedPaymentType
          ) {
            return false;
          }
        }

        // Search query
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase().trim();
          const matchesName = ord.customerName.toLowerCase().includes(q);
          const matchesPhone = ord.phone.includes(q);
          const matchesId = ord.orderNumber.toLowerCase().includes(q);
          const matchesConsignment = ord.consignmentId.toLowerCase().includes(q);
          const matchesItems = ord.items.some(
            (i) =>
              i.title.toLowerCase().includes(q) ||
              i.sku.toLowerCase().includes(q) ||
              i.category.toLowerCase().includes(q)
          );

          if (!matchesName && !matchesPhone && !matchesId && !matchesConsignment && !matchesItems) {
            return false;
          }
        }

        return true;
      })
      .sort((a, b) => {
        if (selectedSort === "Highest Amount") {
          return b.grandTotalTk - a.grandTotalTk;
        }
        if (selectedSort === "Lowest Amount") {
          return a.grandTotalTk - b.grandTotalTk;
        }
        if (selectedSort === "Oldest First") {
          return a.id.localeCompare(b.id);
        }
        return b.id.localeCompare(a.id);
      });
  }, [orders, searchQuery, effectiveStatus, selectedPaymentType, selectedSort]);

  // 2. Pagination slice
  const totalRecords = filteredOrders.length;
  const totalPages = Math.ceil(totalRecords / pageSize) || 1;
  const paginatedOrders = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredOrders.slice(start, start + pageSize);
  }, [filteredOrders, currentPage, pageSize]);

  // Bulk selection toggles
  const isAllSelected =
    paginatedOrders.length > 0 &&
    paginatedOrders.every((ord) => selectedOrderIds.includes(ord.id));

  const handleToggleSelectAll = () => {
    if (isAllSelected) {
      setSelectedOrderIds([]);
    } else {
      setSelectedOrderIds(paginatedOrders.map((ord) => ord.id));
    }
  };

  const handleToggleSelectOrder = (id: string) => {
    setSelectedOrderIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Status mutation
  const handleSaveStatus = (orderId: string, newStatus: OrderStatus) => {
    setOrders((prev) =>
      prev.map((ord) => (ord.id === orderId ? { ...ord, status: newStatus } : ord))
    );
  };

  // CSV Export
  const handleExportCSV = () => {
    const headers = [
      "Order Number",
      "Customer",
      "Phone",
      "Address",
      "Status",
      "Payment",
      "Grand Total (Tk)",
      "Consignment ID",
      "Date",
    ];
    const rows = filteredOrders.map((ord) => [
      ord.orderNumber,
      `"${ord.customerName}"`,
      ord.phone,
      `"${ord.address}"`,
      ord.status,
      ord.paymentStatus.formattedText,
      ord.grandTotalTk,
      ord.consignmentId,
      ord.timestamp,
    ]);

    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `orders-export-${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="w-full space-y-4 pb-12">
      {/* 1. Single Top Filter Toolbar */}
      <OrderFilterBar
        searchQuery={searchQuery}
        onSearchChange={(q) => {
          setSearchQuery(q);
          setCurrentPage(1);
        }}
        selectedStatus={effectiveStatus}
        onStatusChange={(s) => {
          if (!lockedStatus) {
            setSelectedStatus(s);
            setCurrentPage(1);
          }
        }}
        selectedPaymentType={selectedPaymentType}
        onPaymentTypeChange={(p) => {
          setSelectedPaymentType(p);
          setCurrentPage(1);
        }}
        selectedSort={selectedSort}
        onSortChange={setSelectedSort}
        onExport={handleExportCSV}
        lockedStatus={lockedStatus}
      />

      {/* Bulk Action Bar (when orders selected) */}
      {selectedOrderIds.length > 0 && (
        <div className="bg-[#E2EDF4] border border-[#CBD5E1] rounded-md px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#0C3B79] font-medium animate-in fade-in">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleToggleSelectAll}
              className="flex items-center gap-1.5 font-bold cursor-pointer"
            >
              {isAllSelected ? (
                <CheckSquare className="w-4 h-4 text-[#1877F2]" />
              ) : (
                <Square className="w-4 h-4" />
              )}
              <span>{selectedOrderIds.length} orders selected</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setOrders((prev) =>
                  prev.map((ord) =>
                    selectedOrderIds.includes(ord.id) ? { ...ord, status: "Processing" } : ord
                  )
                );
              }}
              className="px-3 py-1.5 rounded bg-white text-[#1877F2] border border-[#1877F2] font-semibold hover:bg-blue-50 transition-colors flex items-center gap-1 cursor-pointer"
            >
              <CheckCircle className="w-3.5 h-3.5" /> Mark as Processing
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="px-3 py-1.5 rounded bg-[#1877F2] text-white font-semibold hover:bg-[#1664D9] transition-colors flex items-center gap-1 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" /> Print Selected
            </button>
          </div>
        </div>
      )}

      {/* 2. Vertical Stack of Order Cards (Bounded Horizontal Scroll on Mobile) */}
      <div className="w-full overflow-x-auto pb-2 no-scrollbar">
        <div className="min-w-[1080px] space-y-4">
          {paginatedOrders.length === 0 ? (
            <div className="bg-white border border-gray-200 rounded-md p-12 text-center text-sm text-[#4D4D4D]">
              No orders found matching the selected filter criteria.
            </div>
          ) : (
            paginatedOrders.map((order) => (
              <OrderCard
                key={order.id}
                order={order}
                isSelected={selectedOrderIds.includes(order.id)}
                onToggleSelect={handleToggleSelectOrder}
                onView={(ord) => setViewingOrder(ord)}
                onPrint={(ord) => {
                  setViewingOrder(ord);
                  setTimeout(() => window.print(), 300);
                }}
                onShare={(ord) => setSharingOrder(ord)}
                onEdit={(ord) => setEditingOrder(ord)}
              />
            ))
          )}
        </div>
      </div>

      {/* 3. Pagination Footer */}
      <OrderPagination
        currentPage={currentPage}
        totalPages={totalPages}
        pageSize={pageSize}
        totalRecords={totalRecords}
        onPageChange={setCurrentPage}
        onPageSizeChange={(size) => {
          setPageSize(size);
          setCurrentPage(1);
        }}
      />

      {/* 4. Interactive Modals */}
      <OrderDetailsModal
        order={viewingOrder}
        onClose={() => setViewingOrder(null)}
        onPrint={() => window.print()}
      />

      <OrderEditModal
        order={editingOrder}
        onClose={() => setEditingOrder(null)}
        onSave={handleSaveStatus}
      />

      <OrderShareModal
        order={sharingOrder}
        onClose={() => setSharingOrder(null)}
      />
    </div>
  );
}
