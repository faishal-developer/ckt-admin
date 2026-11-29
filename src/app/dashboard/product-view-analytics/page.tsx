"use client";

import React, { useState } from "react";
import { AdminShell } from "@/components/layout/AdminShell";
import { ProductViewHeroBanner } from "@/components/product-view-analytics/ProductViewHeroBanner";
import { ProductViewTabBar } from "@/components/product-view-analytics/ProductViewTabBar";
import { ProductViewSplineChart } from "@/components/product-view-analytics/ProductViewSplineChart";
import { ProductViewSubViews } from "@/components/product-view-analytics/ProductViewSubViews";
import { ProductViewTabId } from "@/types/productViewAnalytics";

export default function ProductViewAnalyticsPage() {
  const [activeTab, setActiveTab] = useState<ProductViewTabId>("time-graph");

  return (
    <AdminShell>
      <div className="w-full max-w-[1080px] mx-auto py-6 space-y-5">
        {/* Section 1: Top Hero KPI Banner Card */}
        <ProductViewHeroBanner />

        {/* Section 2: Analytics View Pill Navigation Bar */}
        <ProductViewTabBar
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />

        {/* Section 3: Active Analytics View (Time Graph Spline Chart vs Sub-Views) */}
        {activeTab === "time-graph" ? (
          <ProductViewSplineChart />
        ) : (
          <ProductViewSubViews activeTab={activeTab} />
        )}
      </div>
    </AdminShell>
  );
}
