"use client";

import React, { useState, useMemo } from "react";
import { OrderFilterTopBar } from "./OrderFilterTopBar";
import { OrderHeroAnalyticsCard } from "./OrderHeroAnalyticsCard";
import { OrderStatusCard } from "./OrderStatusCard";
import { OrderUtilityCard } from "./OrderUtilityCard";
import { OrderInteractiveDrawer } from "./OrderInteractiveDrawer";
import {
  DateRangePreset,
  OrderStatusMetric,
  DrawerMode,
} from "./types";
import { INITIAL_ORDER_METRICS, HERO_DATA_BY_PRESET } from "./mockData";

export function OrderDashboardContent() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activePreset, setActivePreset] = useState<DateRangePreset>("Today");
  const [drawerMode, setDrawerMode] = useState<DrawerMode>(null);

  // Hero summary data dynamically resolved by active preset
  const heroData = useMemo(() => {
    return HERO_DATA_BY_PRESET[activePreset] || HERO_DATA_BY_PRESET["Today"];
  }, [activePreset]);

  // Dynamically scaled metrics based on active preset
  const metrics = useMemo(() => {
    const scaleFactor =
      activePreset === "Yesterday"
        ? 0.92
        : activePreset === "Last Week"
        ? 6.8
        : activePreset === "Last Month"
        ? 28.5
        : activePreset === "Custom"
        ? 2.1
        : 1.0;

    return INITIAL_ORDER_METRICS.map((metric) => ({
      ...metric,
      count: Math.round(metric.count * scaleFactor),
      amountTk: Math.round(metric.amountTk * scaleFactor),
    }));
  }, [activePreset]);

  // Group metrics by section
  const lifecycleMetrics = useMemo(
    () => metrics.filter((m) => m.section === "lifecycle"),
    [metrics]
  );
  const transactionMetric = useMemo(
    () => metrics.find((m) => m.id === "transaction"),
    [metrics]
  );
  const paymentMetrics = useMemo(
    () => metrics.filter((m) => m.section === "payment"),
    [metrics]
  );

  const handleCardClick = (metric: OrderStatusMetric) => {
    setDrawerMode({ type: "metric", metric });
  };

  const isMatchedSearch = (title: string) => {
    if (!searchQuery.trim()) return false;
    return title.toLowerCase().includes(searchQuery.toLowerCase().trim());
  };

  return (
    <div className="w-full pb-16">
      {/* 1. Top Search & Date Filter Bar */}
      <OrderFilterTopBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        activePreset={activePreset}
        onSelectPreset={setActivePreset}
      />

      {/* 2. Order Hero KPI & Intraday Sparkline Banner */}
      <OrderHeroAnalyticsCard
        totalOrders={heroData.totalOrders}
        revenueTk={heroData.revenueTk}
        growthPercentage={heroData.growthPercentage}
        trendPoints={heroData.trendPoints}
      />

      {/* 3. Grid Section 1 — Core Order Lifecycle (Rows 1–3) */}
      <div className="mt-7">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-7">
          {lifecycleMetrics.map((metric) => (
            <OrderStatusCard
              key={metric.id}
              metric={metric}
              onClick={handleCardClick}
              isHighlighted={isMatchedSearch(metric.title)}
            />
          ))}
        </div>
      </div>

      {/* 4. Grid Section 2 — Ledger & Verification Utilities (Row 4) */}
      <div className="mt-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-7">
          {/* Column 1: Transaction Metric Card */}
          {transactionMetric ? (
            <OrderStatusCard
              metric={transactionMetric}
              onClick={handleCardClick}
              isHighlighted={isMatchedSearch(transactionMetric.title)}
            />
          ) : (
            <div />
          )}

          {/* Column 2: Empty Spacer on desktop to preserve Figma 4-column layout */}
          <div className="hidden lg:block" aria-hidden="true" />

          {/* Column 3: Track Order Utility Card */}
          <OrderUtilityCard
            type="track"
            onClick={() => setDrawerMode({ type: "track" })}
          />

          {/* Column 4: Fraud Check Utility Card */}
          <OrderUtilityCard
            type="fraud"
            onClick={() => setDrawerMode({ type: "fraud" })}
          />
        </div>
      </div>

      {/* 5. Grid Section 3 — Payment & Settlement Breakdown (Row 5) */}
      <div className="mt-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-7">
          {paymentMetrics.map((metric) => (
            <OrderStatusCard
              key={metric.id}
              metric={metric}
              onClick={handleCardClick}
              isHighlighted={isMatchedSearch(metric.title)}
            />
          ))}
        </div>
      </div>

      {/* 6. Interactive Drill-Down Drawer */}
      <OrderInteractiveDrawer
        mode={drawerMode}
        onClose={() => setDrawerMode(null)}
        searchFilter={searchQuery}
      />
    </div>
  );
}
