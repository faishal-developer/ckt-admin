"use client";

import React from "react";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { KpiSummaryStrip } from "@/components/dashboard/KpiSummaryStrip";
import { QuickActionDock } from "@/components/dashboard/QuickActionDock";
import { ProductAnalyticsTable } from "@/components/dashboard/ProductAnalyticsTable";
import { LatestSearchCard } from "@/components/dashboard/LatestSearchCard";
import { LatestReviewCard } from "@/components/dashboard/LatestReviewCard";
import { LatestQuestionCard } from "@/components/dashboard/LatestQuestionCard";
import { CustomersDemographicCard } from "@/components/dashboard/CustomersDemographicCard";
import {
  MOCK_KPI_ORDER,
  MOCK_KPI_SHIPMENT,
  MOCK_KPI_INSIGHT,
  MOCK_KPI_BLOG,
} from "@/data/mockDashboardData";

export const PrimaryDashboard: React.FC = () => {
  return (
    <div className="w-full max-w-[1080px] mx-auto py-6 space-y-6">
      {/* Section 1: Top Date Header & Quick Alert Strip */}
      <DashboardHeader />

      {/* Section 2: KPI Strip 1 — Order */}
      <KpiSummaryStrip config={MOCK_KPI_ORDER} />

      {/* Section 3: KPI Strip 2 — Shipment */}
      <KpiSummaryStrip config={MOCK_KPI_SHIPMENT} />

      {/* Section 4: KPI Strip 3 — Insight */}
      <KpiSummaryStrip config={MOCK_KPI_INSIGHT} />

      {/* Section 5: Quick Action Navigation Dock */}
      <QuickActionDock />

      {/* Section 6: KPI Strip 4 — Blog */}
      <KpiSummaryStrip config={MOCK_KPI_BLOG} />

      {/* Section 7: Interactive Entity & Metric Matrix Table */}
      <ProductAnalyticsTable />

      {/* Section 8: Analytics & Activity Widgets (Two-Column Grid: 520px columns, 40px gap) */}
      <div className="w-full grid grid-cols-1 xl:grid-cols-2 gap-10 items-start pt-2">
        {/* Left Column: 3 vertically stacked cards with 40px vertical spacing */}
        <div className="w-full space-y-10">
          <LatestSearchCard />
          <LatestReviewCard />
          <LatestQuestionCard />
        </div>

        {/* Right Column: Full-Height Customers Demographic Card */}
        <div className="w-full">
          <CustomersDemographicCard />
        </div>
      </div>
    </div>
  );
};
