"use client";

import React from "react";
import { EngagementFilterTabId } from "@/types/engagementAnalytics";
import { ENGAGEMENT_FILTER_TABS } from "@/services/engagementAnalyticsService";

interface EngagementFilterBarProps {
  activeTab: EngagementFilterTabId;
  onTabChange: (tabId: EngagementFilterTabId) => void;
}

export const EngagementFilterBar: React.FC<EngagementFilterBarProps> = ({
  activeTab,
  onTabChange,
}) => {
  return (
    <div className="w-full bg-white border border-[#4B5563] rounded-[5px] p-3.5 sm:px-6 sm:py-3.5 flex flex-wrap items-center justify-center gap-3 sm:gap-4 shadow-xs">
      {ENGAGEMENT_FILTER_TABS.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onTabChange(tab.id)}
            className={`min-w-[140px] sm:min-w-[160px] h-[40px] px-6 rounded-full text-xs sm:text-sm font-semibold transition-all duration-150 cursor-pointer flex items-center justify-center ${
              isActive
                ? "bg-[#1877F2] text-white border-[0.5px] border-[#4B5563] shadow-xs"
                : "bg-white text-[#4B5563] border-[0.5px] border-[#4B5563] hover:bg-[#F9FAFB]"
            }`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
};
