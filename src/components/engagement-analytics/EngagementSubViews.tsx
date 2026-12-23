"use client";

import React from "react";
import { EngagementFilterTabId } from "@/types/engagementAnalytics";
import { ProductBaseTab } from "@/components/c-engagement/product-base/ProductBaseTab";
import { CategoryBasePanel } from "@/components/customer-analytics/CategoryBasePanel";
import { CustomerBasePanel } from "@/components/customer-analytics/CustomerBasePanel";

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
    return <CategoryBasePanel />;
  }

  if (activeTab === "customer-base") {
    return <CustomerBasePanel />;
  }

  return null;
};
