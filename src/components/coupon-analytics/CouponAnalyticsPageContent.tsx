"use client";

import React, { useState, useMemo } from "react";
import { CouponTabId, CouponSortOption, CouponBarItem } from "@/types/couponAnalytics";
import {
  MOCK_COUPON_KPIS,
  MOCK_COUPON_BARS,
} from "@/data/mockCouponAnalyticsData";
import { CouponDetailsTab } from "@/components/coupon/CouponDetailsTab";
import { CouponSummaryTab } from "@/components/coupon/CouponSummaryTab";
import {
  MOCK_COUPON_CARDS,
  MOCK_USAGE_DETAILS,
  MOCK_SUMMARY_ROWS,
  INITIAL_COUPON_METRICS,
} from "@/components/coupon/mockData";
import { CouponAggregateMetrics } from "@/components/coupon/types";
import { CouponHeroBanner } from "./CouponHeroBanner";
import { CouponFilterBar } from "./CouponFilterBar";
import { CouponBarGraph } from "./CouponBarGraph";
import { NewCouponModal } from "@/components/coupon/NewCouponModal";
import { CouponRecord } from "@/components/coupon/types";

export const CouponAnalyticsPageContent: React.FC = () => {
  const [activeTab, setActiveTab] = useState<CouponTabId>("bar-graph");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedSort, setSelectedSort] = useState<CouponSortOption>("highest-usage");
  const [selectedCouponCode, setSelectedCouponCode] = useState<string | null>(
    "#Circuit Point BD"
  );
  const [isNewCouponOpen, setIsNewCouponOpen] = useState(false);
  const [couponCards, setCouponCards] = useState(MOCK_COUPON_CARDS);

  // Row selection states
  const [selectedDetailsRowIds, setSelectedDetailsRowIds] = useState<Set<string>>(
    new Set()
  );
  const [selectedSummaryRowIds, setSelectedSummaryRowIds] = useState<Set<string>>(
    new Set()
  );

  // Dynamic filter and sort for bar graph items
  const processedBars = useMemo<CouponBarItem[]>(() => {
    let items = [...MOCK_COUPON_BARS];

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      items = items.filter(
        (b) =>
          b.code.toLowerCase().includes(q) ||
          b.name.toLowerCase().includes(q)
      );
    }

    if (selectedSort === "highest-usage") {
      items.sort((a, b) => b.uses - a.uses);
    } else if (selectedSort === "lowest-usage") {
      items.sort((a, b) => a.uses - b.uses);
    } else if (selectedSort === "discount-value") {
      items.sort((a, b) => b.discountGiven - a.discountGiven);
    } else if (selectedSort === "redemption-count") {
      items.sort((a, b) => b.revenueGenerated - a.revenueGenerated);
    }

    const selectedFive = items.length >= 5 ? items.slice(0, 5) : items;
    if (selectedFive.length === 0) return [];

    const maxUses = Math.max(...selectedFive.map((b) => b.uses));

    return selectedFive.map((b) => {
      const isPeak = b.uses === maxUses;
      const heightPx = isPeak ? 359 : Math.max(35, Math.round((b.uses / maxUses) * 359));
      const percentageHeight = isPeak ? 100 : Math.round((b.uses / maxUses) * 100);

      return {
        ...b,
        isPeak,
        heightPx,
        percentageHeight,
      };
    });
  }, [searchQuery, selectedSort]);

  // Filtered and sorted details rows
  const filteredDetailsRows = useMemo(() => {
    let result = [...MOCK_USAGE_DETAILS];

    if (selectedCouponCode) {
      result = result.filter(
        (r) => r.couponCode.toLowerCase() === selectedCouponCode.toLowerCase()
      );
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (r) =>
          r.customerName.toLowerCase().includes(q) ||
          r.customerPhone.toLowerCase().includes(q) ||
          r.orderId.toLowerCase().includes(q) ||
          r.couponCode.toLowerCase().includes(q) ||
          r.typeLabel.toLowerCase().includes(q)
      );
    }

    if (selectedSort === "highest-usage") {
      result.sort((a, b) => b.orderValue - a.orderValue);
    } else if (selectedSort === "lowest-usage") {
      result.sort((a, b) => a.orderValue - b.orderValue);
    } else if (selectedSort === "discount-value") {
      result.sort((a, b) => b.discountAmount - a.discountAmount);
    } else if (selectedSort === "redemption-count") {
      result.sort((a, b) => b.sn - a.sn);
    }

    return result;
  }, [selectedCouponCode, searchQuery, selectedSort]);

  // Filtered and sorted summary rows
  const filteredSummaryRows = useMemo(() => {
    let result = [...MOCK_SUMMARY_ROWS];

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (r) =>
          r.code.toLowerCase().includes(q) ||
          r.title.toLowerCase().includes(q) ||
          (r.subtitle && r.subtitle.toLowerCase().includes(q))
      );
    }

    if (selectedSort === "highest-usage") {
      result.sort((a, b) => b.totalUsage - a.totalUsage);
    } else if (selectedSort === "lowest-usage") {
      result.sort((a, b) => a.totalUsage - b.totalUsage);
    } else if (selectedSort === "discount-value") {
      result.sort((a, b) => b.totalDiscount - a.totalDiscount);
    } else if (selectedSort === "redemption-count") {
      result.sort((a, b) => b.orderValue - a.orderValue);
    }

    return result;
  }, [searchQuery, selectedSort]);

  // Dynamic metrics calculation
  const currentMetrics = useMemo<CouponAggregateMetrics>(() => {
    if (activeTab === "details") {
      if (selectedDetailsRowIds.size === 0) {
        return INITIAL_COUPON_METRICS;
      }
      const selectedRows = MOCK_USAGE_DETAILS.filter((r) =>
        selectedDetailsRowIds.has(r.id)
      );
      const uniqueCoupons = new Set(selectedRows.map((r) => r.couponCode));
      const uniquePhones = new Set(selectedRows.map((r) => r.customerPhone));
      const totalDisc = selectedRows.reduce((sum, r) => sum + r.discountAmount, 0);
      const totalOrd = selectedRows.reduce((sum, r) => sum + r.orderValue, 0);

      return {
        totalCoupons: uniqueCoupons.size || 1,
        totalUsage: selectedRows.length,
        totalDiscount: totalDisc,
        orderValue: totalOrd,
        totalCustomers: selectedRows.length,
        uniqueCustomers: uniquePhones.size,
      };
    } else {
      if (selectedSummaryRowIds.size === 0) {
        return INITIAL_COUPON_METRICS;
      }
      const selectedRows = MOCK_SUMMARY_ROWS.filter((r) =>
        selectedSummaryRowIds.has(r.id)
      );
      const totalUsage = selectedRows.reduce((sum, r) => sum + r.totalUsage, 0);
      const totalDisc = selectedRows.reduce((sum, r) => sum + r.totalDiscount, 0);
      const totalOrd = selectedRows.reduce((sum, r) => sum + r.orderValue, 0);
      const totalCust = selectedRows.reduce((sum, r) => sum + r.totalCustomers, 0);
      const uniqCust = selectedRows.reduce((sum, r) => sum + r.uniqueCustomers, 0);

      return {
        totalCoupons: selectedRows.length,
        totalUsage,
        totalDiscount: totalDisc,
        orderValue: totalOrd,
        totalCustomers: totalCust,
        uniqueCustomers: uniqCust,
      };
    }
  }, [activeTab, selectedDetailsRowIds, selectedSummaryRowIds]);

  // Details selection handlers
  const handleToggleDetailsRow = (id: string) => {
    setSelectedDetailsRowIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleToggleAllDetails = () => {
    if (
      filteredDetailsRows.length > 0 &&
      filteredDetailsRows.every((r) => selectedDetailsRowIds.has(r.id))
    ) {
      setSelectedDetailsRowIds(new Set());
    } else {
      setSelectedDetailsRowIds(new Set(filteredDetailsRows.map((r) => r.id)));
    }
  };

  // Summary selection handlers
  const handleToggleSummaryRow = (id: string) => {
    setSelectedSummaryRowIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleToggleAllSummary = () => {
    if (
      filteredSummaryRows.length > 0 &&
      filteredSummaryRows.every((r) => selectedSummaryRowIds.has(r.id))
    ) {
      setSelectedSummaryRowIds(new Set());
    } else {
      setSelectedSummaryRowIds(new Set(filteredSummaryRows.map((r) => r.id)));
    }
  };

  // Drill-down from Summary to Details
  const handleDrillDownToDetails = (couponCode: string) => {
    setSelectedCouponCode(couponCode);
    setActiveTab("details");
  };

  return (
    <div className="w-full min-h-screen bg-white py-6 px-4 md:px-8">
      {/* Section 1: Hero Banner & 8 KPI Metric Cards */}
      <CouponHeroBanner cards={MOCK_COUPON_KPIS} />

      {/* Section 2: Search, Sort & View Mode Switcher Card */}
      <CouponFilterBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedSort={selectedSort}
        onSortChange={setSelectedSort}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        onOpenAddCoupon={() => setIsNewCouponOpen(true)}
      />

      {/* Section 3: Contextual Sub-View */}
      {activeTab === "bar-graph" && (
        <CouponBarGraph bars={processedBars} />
      )}

      {activeTab === "details" && (
        <div className="mt-6">
          <CouponDetailsTab
            cards={couponCards}
            rows={filteredDetailsRows}
            selectedCouponCode={selectedCouponCode}
            onSelectCouponCode={setSelectedCouponCode}
            selectedRowIds={selectedDetailsRowIds}
            onToggleRow={handleToggleDetailsRow}
            onToggleAll={handleToggleAllDetails}
            summaryMetrics={currentMetrics}
          />
        </div>
      )}

      {activeTab === "summary" && (
        <div className="mt-6">
          <CouponSummaryTab
            rows={filteredSummaryRows}
            selectedRowIds={selectedSummaryRowIds}
            onToggleRow={handleToggleSummaryRow}
            onToggleAll={handleToggleAllSummary}
            onDrillDown={handleDrillDownToDetails}
            summaryMetrics={currentMetrics}
          />
        </div>
      )}

      {/* Add New Coupon Modal */}
      <NewCouponModal
        isOpen={isNewCouponOpen}
        onClose={() => setIsNewCouponOpen(false)}
        onCouponCreated={(created: CouponRecord) => {
          const newCard = {
            id: created.id,
            code: `#${created.code}`,
            title: created.displayName,
            subtitle: created.offerType === 'PERCENTAGE' ? `${created.discountValue}% Discount` : `Flat ${created.discountValue} Tk Off`,
            discountKind: (created.offerType === 'PERCENTAGE' ? 'percentage' : 'flat') as any,
            typeBadgeLabel: created.offerType === 'PERCENTAGE' ? `${created.discountValue}%` : `Flat: ${created.discountValue} ৳`,
            totalUsage: 0,
            totalDiscount: 0,
            orderValue: 0,
            totalCustomers: 0,
            uniqueCustomers: 0,
            imageUrl: created.thumbnailUrl || undefined,
          };
          setCouponCards((prev) => [newCard, ...prev]);
          setSelectedCouponCode(`#${created.code}`);
          setActiveTab('details');
        }}
      />
    </div>
  );
};

