"use client";

import React, { useState } from "react";
import { AdminShell } from "@/components/layout/AdminShell";
import { EngagementFilterTabId } from "@/types/engagementAnalytics";
import { EngagementHeroBanner } from "@/components/engagement-analytics/EngagementHeroBanner";
import { EngagementFilterBar } from "@/components/engagement-analytics/EngagementFilterBar";
import { EngagementSplineChart } from "@/components/engagement-analytics/EngagementSplineChart";
import { EngagementSubViews } from "@/components/engagement-analytics/EngagementSubViews";

export default function CustomerEngagementAnalyticsPage() {
  const [activeTab, setActiveTab] = useState<EngagementFilterTabId>("time-graph");
  const isProductBase = activeTab === "product-base";

  return (
    <AdminShell>
      <div
        className={`w-full mx-auto py-6 space-y-6 ${
          isProductBase ? "max-w-[1341px]" : "max-w-[1084px]"
        }`}
      >
        {/* Section 1: Hero KPI Summary Banner */}
        <div className={isProductBase ? "max-w-[1080px]" : "w-full"}>
          <EngagementHeroBanner />
        </div>

        {/* Section 2: Category Filter Bar */}
        <div className={isProductBase ? "max-w-[1080px]" : "w-full"}>
          <EngagementFilterBar activeTab={activeTab} onTabChange={setActiveTab} />
        </div>

        {/* Section 3: Dark Mode Multi-Series Spline Area Chart Card */}
        {activeTab === "time-graph" && <EngagementSplineChart activeFilterTab={activeTab} />}

        {/* Contextual Sub-views when selecting Product, Category, or Customer Base */}
        {activeTab !== "time-graph" && <EngagementSubViews activeTab={activeTab} />}
      </div>
    </AdminShell>
  );
}
