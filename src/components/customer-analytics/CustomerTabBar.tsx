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
    <div className="w-full mt-5 bg-white rounded-[5px] border border-[#4B5563] px-8 py-4 flex flex-wrap items-center justify-between gap-4">
      {CUSTOMER_ANALYTICS_TABS.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onTabChange(tab.id)}
            className={`h-[44px] min-w-[180px] rounded-full text-sm font-medium transition-all flex items-center justify-center shrink-0 cursor-pointer ${
              isActive
                ? "bg-[#1877F2] text-white border-[0.5px] border-[#4B5563] shadow-xs"
                : "bg-white text-[#4B5563] border-[0.5px] border-[#4B5563] hover:bg-gray-50"
            }`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
};
