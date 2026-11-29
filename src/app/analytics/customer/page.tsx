"use client";

import React, { useState } from "react";
import { AdminShell } from "@/components/layout/AdminShell";
import { CustomerAnalyticsTabId } from "@/types/customer-analytics";
import { KpiHeroBanner } from "@/components/customer-analytics/KpiHeroBanner";
import { CustomerTabBar } from "@/components/customer-analytics/CustomerTabBar";
import { TimeGraphPanel } from "@/components/customer-analytics/TimeGraphPanel";
import { ProductBasePanel } from "@/components/customer-analytics/ProductBasePanel";
import { CategoryBasePanel } from "@/components/customer-analytics/CategoryBasePanel";
import { CustomerBasePanel } from "@/components/customer-analytics/CustomerBasePanel";

export default function CustomerAnalyticsPage() {
  const [activeTab, setActiveTab] =
    useState<CustomerAnalyticsTabId>("time-graph");

  return (
    <AdminShell>
      <div className="w-full max-w-[1080px] mx-auto py-6 space-y-6">
        {/* 1. Hero KPI Banner Card */}
        <KpiHeroBanner />

        {/* 2. Primary 4-Pill Tab Bar */}
        <CustomerTabBar activeTab={activeTab} onTabChange={setActiveTab} />

        {/* 3. Dynamic Tab Content View */}
        {activeTab === "time-graph" && <TimeGraphPanel />}
        {activeTab === "product-base" && <ProductBasePanel />}
        {activeTab === "category-base" && <CategoryBasePanel />}
        {activeTab === "customer-base" && <CustomerBasePanel />}
      </div>
    </AdminShell>
  );
}
