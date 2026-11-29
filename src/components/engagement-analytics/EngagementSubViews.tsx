"use client";

import React from "react";
import { EngagementFilterTabId } from "@/types/engagementAnalytics";
import {
  MOCK_ENGAGEMENT_CATEGORIES,
  MOCK_ENGAGEMENT_COHORTS,
} from "@/services/engagementAnalyticsService";
import { ProductBaseTab } from "@/components/c-engagement/product-base/ProductBaseTab";

interface EngagementSubViewsProps {
  activeTab: EngagementFilterTabId;
}

export const EngagementSubViews: React.FC<EngagementSubViewsProps> = ({ activeTab }) => {
  if (activeTab === "product-base") {
    return (
      <div className="w-full">
        <ProductBaseTab />
      </div>
    );
  }

  if (activeTab === "category-base") {
    return (
      <div className="w-full bg-white border border-[#4B5563] rounded-[10px] p-5 shadow-xs space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0]">
          <h3 className="font-bold text-sm text-[#4D4D4D]">Category Engagement & Interactions</h3>
          <span className="text-xs text-[#808080]">Showing 4 Primary Taxonomy Groups</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {MOCK_ENGAGEMENT_CATEGORIES.map((c) => (
            <div
              key={c.id}
              className="bg-[#F9FAFB] border border-[#E2E8F0] rounded-[8px] p-4 space-y-3 hover:border-[#1877F2] transition-colors"
            >
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-sm text-[#4D4D4D]">{c.categoryName}</h4>
                <span className="px-2 py-0.5 rounded-full bg-[#1877F2]/10 text-[#1877F2] font-bold text-xs">
                  {c.engagementRate}
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs">
                <div className="bg-white p-2 rounded-[5px] border border-[#E2E8F0]">
                  <span className="text-[10px] text-[#808080] block">Products</span>
                  <span className="font-bold text-[#4D4D4D]">{c.productsCount}</span>
                </div>
                <div className="bg-white p-2 rounded-[5px] border border-[#E2E8F0]">
                  <span className="text-[10px] text-[#808080] block">Visitors</span>
                  <span className="font-bold text-[#8979FF]">{c.uniqueVisitors}</span>
                </div>
                <div className="bg-white p-2 rounded-[5px] border border-[#E2E8F0]">
                  <span className="text-[10px] text-[#808080] block">Orders</span>
                  <span className="font-bold text-[#FF928A]">{c.totalOrders}</span>
                </div>
                <div className="bg-white p-2 rounded-[5px] border border-[#E2E8F0]">
                  <span className="text-[10px] text-[#808080] block">Loves</span>
                  <span className="font-bold text-[#3CC3DF]">{c.loveLikes}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (activeTab === "customer-base") {
    return (
      <div className="w-full bg-white border border-[#4B5563] rounded-[10px] p-5 shadow-xs space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0]">
          <h3 className="font-bold text-sm text-[#4D4D4D]">Customer Cohort Engagement Depth</h3>
          <span className="text-xs text-[#808080]">Behavioral Segmentation Analysis</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {MOCK_ENGAGEMENT_COHORTS.map((co) => (
            <div
              key={co.id}
              className="bg-[#F9FAFB] border border-[#E2E8F0] rounded-[8px] p-4 flex flex-col justify-between hover:border-[#1877F2] transition-colors"
            >
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#1877F2]">Cohort</span>
                <h4 className="font-bold text-sm text-[#4D4D4D] mt-0.5">{co.cohortName}</h4>
                <div className="mt-3 space-y-1.5 text-xs text-[#666666]">
                  <div className="flex justify-between">
                    <span>Active Users:</span>
                    <span className="font-bold text-[#4D4D4D]">{co.usersCount.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Avg Duration:</span>
                    <span className="font-bold text-[#4D4D4D]">{co.avgEngagementTime}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Interactions:</span>
                    <span className="font-bold text-[#4D4D4D]">{co.interactionsPerUser} / user</span>
                  </div>
                </div>
              </div>
              <div className="mt-4 pt-3 border-t border-[#E2E8F0] flex items-center justify-between text-xs">
                <span className="text-[#808080]">Conversion:</span>
                <span className="font-bold text-[#25D366]">{co.conversionRate}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return null;
};
