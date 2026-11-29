"use client";

import React, { useState, useMemo } from "react";
import {
  FreeShippingTabId,
  FreeShippingSortOption,
  FreeShippingSummaryMetrics,
} from "@/types/freeShipping";
import {
  FREE_SHIPPING_KPIS,
  MOCK_FREE_SHIPPING_ORDERS,
} from "@/data/freeShippingData";
import { FreeShippingHero } from "./FreeShippingHero";
import { FilterTabBar } from "./FilterTabBar";
import { TimeGraphChart } from "./TimeGraphChart";
import { FreeShippingTable } from "./FreeShippingTable";

export const FreeShippingPageContent: React.FC = () => {
  const [activeTab, setActiveTab] = useState<FreeShippingTabId>("time-graph");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedSort, setSelectedSort] = useState<FreeShippingSortOption>("newest");
  const [selectedRowIds, setSelectedRowIds] = useState<Set<string>>(new Set());

  // Filter and sort table rows
  const filteredRows = useMemo(() => {
    let list = [...MOCK_FREE_SHIPPING_ORDERS];

    // Filter by Tab
    if (activeTab === "only-dhaka") {
      list = list.filter((r) => r.isDhaka);
    } else if (activeTab === "all-bangladesh") {
      list = list.filter((r) => !r.isDhaka);
    }

    // Filter by Keyword Search
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (r) =>
          r.orderId.toLowerCase().includes(q) ||
          r.customerName.toLowerCase().includes(q) ||
          r.customerPhone.toLowerCase().includes(q) ||
          r.area.toLowerCase().includes(q) ||
          r.district.toLowerCase().includes(q) ||
          r.offerBadge.toLowerCase().includes(q)
      );
    }

    // Sort
    if (selectedSort === "newest") {
      list.sort((a, b) => b.sn - a.sn);
    } else if (selectedSort === "oldest") {
      list.sort((a, b) => a.sn - b.sn);
    } else if (selectedSort === "order-value-desc") {
      list.sort((a, b) => b.orderValue - a.orderValue);
    } else if (selectedSort === "order-value-asc") {
      list.sort((a, b) => a.orderValue - b.orderValue);
    } else if (selectedSort === "discount-desc") {
      list.sort((a, b) => b.discountAmount - a.discountAmount);
    }

    return list;
  }, [activeTab, searchQuery, selectedSort]);

  // Dynamic summary metrics calculation
  const summaryMetrics = useMemo<FreeShippingSummaryMetrics>(() => {
    if (selectedRowIds.size > 0) {
      const selected = MOCK_FREE_SHIPPING_ORDERS.filter((r) =>
        selectedRowIds.has(r.id)
      );
      const uniquePhones = new Set(selected.map((r) => r.customerPhone));
      const totalDisc = selected.reduce((sum, r) => sum + r.discountAmount, 0);

      return {
        totalOrders: selected.length,
        totalDiscount: totalDisc,
        totalCustomers: selected.length,
        uniqueCustomers: uniquePhones.size,
      };
    }

    // Fallback to active tab's filtered dataset
    const uniquePhones = new Set(filteredRows.map((r) => r.customerPhone));
    const totalDisc = filteredRows.reduce((sum, r) => sum + r.discountAmount, 0);

    return {
      totalOrders: filteredRows.length || 12,
      totalDiscount: totalDisc || 1250,
      totalCustomers: filteredRows.length || 12,
      uniqueCustomers: uniquePhones.size || 12,
    };
  }, [selectedRowIds, filteredRows]);

  // Row selection handlers
  const handleToggleRow = (id: string) => {
    setSelectedRowIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleToggleAll = () => {
    if (
      filteredRows.length > 0 &&
      filteredRows.every((r) => selectedRowIds.has(r.id))
    ) {
      setSelectedRowIds(new Set());
    } else {
      setSelectedRowIds(new Set(filteredRows.map((r) => r.id)));
    }
  };

  return (
    <div className="w-full min-h-screen bg-white">
      <div className="max-w-[1080px] mx-auto w-full space-y-6 p-4 md:p-6">
        {/* Top Section: Free Shipping Analytics Hero Banner */}
        <FreeShippingHero cards={FREE_SHIPPING_KPIS} />

        {/* Middle Section: Search, Sort & 4-Tab Navigation Card */}
        <FilterTabBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedSort={selectedSort}
          onSortChange={setSelectedSort}
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />

        {/* Bottom Section: Contextual Tab View */}
        {activeTab === "time-graph" ? (
          <div className="pt-2">
            <TimeGraphChart />
          </div>
        ) : (
          <FreeShippingTable
            rows={filteredRows}
            selectedRowIds={selectedRowIds}
            onToggleRow={handleToggleRow}
            onToggleAll={handleToggleAll}
            summaryMetrics={summaryMetrics}
          />
        )}
      </div>
    </div>
  );
};
