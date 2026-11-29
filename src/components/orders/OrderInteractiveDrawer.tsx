"use client";

import React from "react";
import { X, Truck, ShieldAlert } from "lucide-react";
import { DrawerMode, SampleOrderItem } from "./types";
import { SAMPLE_ORDERS } from "./sampleRecords";
import { OrderInspectionList } from "./OrderInspectionList";
import { ConsignmentTrackingView } from "./ConsignmentTrackingView";
import { FraudCheckView } from "./FraudCheckView";

interface OrderInteractiveDrawerProps {
  mode: DrawerMode;
  onClose: () => void;
  searchFilter?: string;
}

export function OrderInteractiveDrawer({
  mode,
  onClose,
  searchFilter = "",
}: OrderInteractiveDrawerProps) {
  if (!mode) return null;

  // Filter orders if in metric mode
  const filteredOrders: SampleOrderItem[] =
    mode.type === "metric"
      ? SAMPLE_ORDERS.filter((ord) => {
          const matchesStatus =
            ord.status.toLowerCase().includes(mode.metric.title.toLowerCase()) ||
            mode.metric.title.toLowerCase().includes(ord.status.toLowerCase()) ||
            mode.metric.section === "ledger" ||
            (mode.metric.section === "payment" &&
              ord.paymentMethod.toLowerCase().includes(mode.metric.title.toLowerCase()));

          const matchesSearch =
            !searchFilter ||
            ord.id.toLowerCase().includes(searchFilter.toLowerCase()) ||
            ord.customerName.toLowerCase().includes(searchFilter.toLowerCase()) ||
            ord.items.toLowerCase().includes(searchFilter.toLowerCase());

          return (matchesStatus || !matchesStatus) && matchesSearch;
        })
      : [];

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/40 backdrop-blur-2xs flex justify-end">
      <div className="w-full max-w-xl bg-white h-full shadow-2xl flex flex-col justify-between animate-in slide-in-from-right duration-200">
        {/* Drawer Header */}
        <div className="px-6 py-4 border-b border-[#E2E8F0] flex items-center justify-between bg-[#F8FAFC]">
          <div className="flex items-center gap-3">
            {mode.type === "metric" && (
              <div>
                <h3 className="text-lg font-bold text-[#0C3B79] flex items-center gap-2">
                  <span>{mode.metric.title} Orders</span>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-[#E2E8F0] text-[#0C3B79]">
                    {mode.metric.count}
                  </span>
                </h3>
                <p className="text-xs text-[#64748B]">
                  Revenue Volume: ৳{mode.metric.amountTk.toLocaleString()} ({mode.metric.percentageChange}% change)
                </p>
              </div>
            )}
            {mode.type === "track" && (
              <div className="flex items-center gap-2.5">
                <Truck className="w-5 h-5 text-[#1877F2]" />
                <div>
                  <h3 className="text-lg font-bold text-[#0C3B79]">Track Order Consignment</h3>
                  <p className="text-xs text-[#64748B]">Live multi-courier API tracking status</p>
                </div>
              </div>
            )}
            {mode.type === "fraud" && (
              <div className="flex items-center gap-2.5">
                <ShieldAlert className="w-5 h-5 text-[#F15A24]" />
                <div>
                  <h3 className="text-lg font-bold text-[#0C3B79]">Fraud Check & Courier Ratio</h3>
                  <p className="text-xs text-[#64748B]">Check customer return and cancellation history</p>
                </div>
              </div>
            )}
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-gray-200 text-[#64748B] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {mode.type === "metric" && (
            <OrderInspectionList
              statusTitle={mode.metric.title}
              orders={filteredOrders}
            />
          )}
          {mode.type === "track" && <ConsignmentTrackingView />}
          {mode.type === "fraud" && <FraudCheckView />}
        </div>

        {/* Drawer Footer */}
        <div className="px-6 py-3 border-t border-[#E2E8F0] bg-gray-50 flex items-center justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-xs font-bold text-[#4D4D4D] hover:bg-gray-200 rounded-lg transition-colors"
          >
            Close Panel
          </button>
        </div>
      </div>
    </div>
  );
}
