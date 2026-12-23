"use client";

import React from "react";
import { CustomerAnalyticsTabId } from "@/types/customer-analytics";
import { CUSTOMER_ANALYTICS_TABS } from "@/data/mock-customer-analytics";

interface CustomerTabBarProps {
  activeTab: CustomerAnalyticsTabId;
  onTabChange: (tabId: CustomerAnalyticsTabId) => void;
}

export const CustomerTabBar: React.FC<CustomerTabBarProps> = ({
  activeTab,
  onTabChange,
}) => {
  return (
    <div className="w-full mt-3 bg-white rounded-[5px] border border-slate-200 px-5 py-2.5 flex flex-wrap items-center justify-between gap-3">
      {CUSTOMER_ANALYTICS_TABS.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onTabChange(tab.id)}
            className={`h-[34px] min-w-[180px] rounded-full text-sm font-medium transition-colors flex items-center justify-center shrink-0 cursor-pointer border ${
              isActive
                ? "bg-[#1877F2] text-white border-[#1877F2] shadow-xs"
                : "bg-white text-[#4B5563] border-slate-200 hover:border-[#1877F2]/70 hover:text-[#1877F2] hover:bg-blue-50/40"
            }`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
};
