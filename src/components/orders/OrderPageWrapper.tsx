"use client";

import React, { useState } from "react";
import { OrderManagementContent } from "./OrderManagementContent";
import { OrderDashboardContent } from "./OrderDashboardContent";
import { ListOrdered, BarChart3 } from "lucide-react";
import { OrderStatus } from "./orderDetailsTypes";

interface OrderPageWrapperProps {
  lockedStatus?: OrderStatus;
}

export function OrderPageWrapper({ lockedStatus }: OrderPageWrapperProps = {}) {
  const [activeTab, setActiveTab] = useState<"management" | "insights">("management");

  return (
    <div className="w-full space-y-4">
      {/* Top View Switcher */}
      <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2 flex-wrap gap-2">
        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            onClick={() => setActiveTab("management")}
            className={`h-9 px-4 rounded-full text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
              activeTab === "management"
                ? "bg-[#1877F2] text-white shadow-xs"
                : "bg-white text-[#4D4D4D] border border-slate-200 hover:bg-gray-50"
            }`}
          >
            <ListOrdered className="w-3.5 h-3.5" />
            <span>{lockedStatus ? `${lockedStatus} Orders` : "Order Details & Management"}</span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab("insights")}
            className={`h-9 px-4 rounded-full text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
              activeTab === "insights"
                ? "bg-[#1877F2] text-white shadow-xs"
                : "bg-white text-[#4D4D4D] border border-slate-200 hover:bg-gray-50"
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5" />
            <span>Insights & Analytics</span>
          </button>
        </div>

        <span className="text-xs text-gray-500 hidden sm:inline">
          Circuit Point BD Order Command Center
        </span>
      </div>

      {/* Main View Area */}
      {activeTab === "management" ? (
        <OrderManagementContent lockedStatus={lockedStatus} />
      ) : (
        <OrderDashboardContent />
      )}
    </div>
  );
}
