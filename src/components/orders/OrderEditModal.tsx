"use client";

import React, { useState } from "react";
import { X, Check } from "lucide-react";
import { OrderRecord, OrderStatus } from "./orderDetailsTypes";

interface OrderEditModalProps {
  order: OrderRecord | null;
  onClose: () => void;
  onSave: (orderId: string, newStatus: OrderStatus) => void;
}

const AVAILABLE_STATUSES: OrderStatus[] = [
  "Pending",
  "Approved",
  "On Hold",
  "Processing",
  "Shipped",
  "Delivered",
  "Partial",
  "Cancel",
  "Returned",
  "Lost & Damage",
  "Refund / Warranty",
];

export function OrderEditModal({ order, onClose, onSave }: OrderEditModalProps) {
  const [selectedStatus, setSelectedStatus] = useState<OrderStatus>(
    order?.status || "Pending"
  );

  if (!order) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(order.id, selectedStatus);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/40 backdrop-blur-2xs flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-lg shadow-xl border border-gray-200 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="px-5 py-4 bg-[#F8FAFC] border-b border-gray-200 flex items-center justify-between">
          <h3 className="text-base font-bold text-[#0C3B79]">
            Update Order Status — {order.orderNumber}
          </h3>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-gray-400 hover:bg-gray-200 text-gray-600"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit} className="p-5 space-y-4 text-xs">
          <div>
            <label className="block font-semibold text-[#4D4D4D] mb-1.5">
              Current Customer
            </label>
            <p className="p-2.5 rounded bg-gray-50 border border-gray-200 font-medium text-gray-700">
              {order.customerName} ({order.phone})
            </p>
          </div>

          <div>
            <label className="block font-semibold text-[#4D4D4D] mb-1.5">
              Change Order Status
            </label>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value as OrderStatus)}
              className="w-full h-10 px-3 rounded-lg border border-slate-200 text-sm font-medium text-[#4D4D4D] focus:outline-none focus:border-[#1877F2]"
            >
              {AVAILABLE_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>

          <div className="pt-2 flex items-center justify-end gap-2 border-t border-gray-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded text-xs font-semibold text-gray-600 hover:bg-gray-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded bg-[#1877F2] text-white text-xs font-bold hover:bg-[#1664D9] flex items-center gap-1.5 shadow-xs"
            >
              <Check className="w-3.5 h-3.5" /> Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
