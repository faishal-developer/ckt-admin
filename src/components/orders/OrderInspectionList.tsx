"use client";

import React from "react";
import { Phone, MapPin, Package } from "lucide-react";
import { SampleOrderItem } from "./types";

interface OrderInspectionListProps {
  statusTitle: string;
  orders: SampleOrderItem[];
}

export function OrderInspectionList({ statusTitle, orders }: OrderInspectionListProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-xs text-[#64748B]">
        <span>
          Showing recent orders matching status: <strong>{statusTitle}</strong>
        </span>
        <span>{orders.length} records</span>
      </div>

      <div className="space-y-3">
        {orders.length === 0 ? (
          <div className="py-12 text-center text-xs text-[#64748B]">
            No orders match this status or search filter.
          </div>
        ) : (
          orders.map((ord) => (
            <div
              key={ord.id}
              className="p-4 rounded-lg border border-[#E2E8F0] hover:border-[#1877F2] transition-colors bg-white shadow-2xs space-y-2"
            >
              <div className="flex items-center justify-between">
                <span className="font-bold text-sm text-[#1877F2]">{ord.id}</span>
                <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-[#4D4D4D]">
                  {ord.paymentMethod}
                </span>
              </div>

              <div className="flex items-center justify-between text-xs text-[#0C3B79] font-medium">
                <span>{ord.customerName}</span>
                <span className="font-bold text-sm text-[#0C3B79]">৳{ord.amountTk.toLocaleString()}</span>
              </div>

              <div className="flex items-center gap-4 text-[11px] text-[#64748B]">
                <span className="flex items-center gap-1">
                  <Phone className="w-3 h-3" /> {ord.phone}
                </span>
                <span className="flex items-center gap-1 truncate">
                  <MapPin className="w-3 h-3 shrink-0" /> {ord.location}
                </span>
              </div>

              <div className="text-[11px] text-[#4D4D4D] bg-[#F8FAFC] p-2 rounded flex items-center gap-1.5">
                <Package className="w-3.5 h-3.5 text-[#64748B] shrink-0" />
                <span className="truncate">{ord.items}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
