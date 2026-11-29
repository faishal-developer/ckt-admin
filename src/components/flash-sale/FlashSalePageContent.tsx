"use client";

import React, { useState, useMemo } from "react";
import { FlashSaleInsightsBanner } from "./FlashSaleInsightsBanner";
import { FlashSaleFilterBar } from "./FlashSaleFilterBar";
import { FlashSaleTable } from "./FlashSaleTable";
import { FlashSaleSummaryFooter } from "./FlashSaleSummaryFooter";
import { FlashSaleDetailModal } from "./FlashSaleDetailModal";
import { CreateFlashSaleModal } from "./CreateFlashSaleModal";
import {
  FlashSaleCampaign,
  ViewMode,
  SortOption,
  FlashSaleSummaryTotals,
  FlashSaleRecord,
} from "./types";
import {
  MOCK_FLASH_SALE_KPIS,
  MOCK_FLASH_SALE_CAMPAIGNS,
  DEFAULT_SUMMARY_TOTALS,
} from "./mockData";

export const FlashSalePageContent: React.FC = () => {
  const [campaigns, setCampaigns] = useState<FlashSaleCampaign[]>(MOCK_FLASH_SALE_CAMPAIGNS);
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<ViewMode>("summary");
  const [sortBy, setSortBy] = useState<SortOption>("newest");
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [inspectedCampaign, setInspectedCampaign] = useState<FlashSaleCampaign | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  // 1. Search Filtering & Sorting
  const filteredCampaigns = useMemo(() => {
    let result = [...campaigns];

    // Search query filter (by name, nameLine2, or code)
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          (c.nameLine2 && c.nameLine2.toLowerCase().includes(q)) ||
          c.code.toLowerCase().includes(q) ||
          c.discountLabel.toLowerCase().includes(q) ||
          c.status.toLowerCase().includes(q)
      );
    }

    // Sorting
    result.sort((a, b) => {
      if (sortBy === "newest") {
        return parseInt(b.sn, 10) - parseInt(a.sn, 10);
      }
      if (sortBy === "oldest") {
        return parseInt(a.sn, 10) - parseInt(b.sn, 10);
      }
      if (sortBy === "highest-order") {
        return b.orderCount - a.orderCount;
      }
      if (sortBy === "highest-value") {
        return b.productValue - a.productValue;
      }
      if (sortBy === "status") {
        return a.status.localeCompare(b.status);
      }
      return 0;
    });

    return result;
  }, [campaigns, searchQuery, sortBy]);

  // 2. Selection handlers
  const handleToggleSelect = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const handleToggleSelectAll = () => {
    if (selectedIds.size === filteredCampaigns.length && filteredCampaigns.length > 0) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(filteredCampaigns.map((c) => c.id)));
    }
  };

  const handleClearSelection = () => {
    setSelectedIds(new Set());
  };

  // 3. Dynamic Footer Totals Calculation
  const derivedTotals = useMemo<FlashSaleSummaryTotals>(() => {
    const isSelectionActive = selectedIds.size > 0;
    const targetSet = isSelectionActive
      ? filteredCampaigns.filter((c) => selectedIds.has(c.id))
      : filteredCampaigns;

    if (!isSelectionActive && targetSet.length === MOCK_FLASH_SALE_CAMPAIGNS.length) {
      return DEFAULT_SUMMARY_TOTALS;
    }

    return {
      totalCampaign: targetSet.length,
      totalProduct: targetSet.reduce((sum, c) => sum + (c.productCount || 0), 0),
      totalOrder: targetSet.reduce((sum, c) => sum + c.orderCount, 0),
      totalDiscount: targetSet.reduce((sum, c) => sum + c.totalDiscount, 0),
      productValue: targetSet.reduce((sum, c) => sum + c.productValue, 0),
      currentStock: targetSet.reduce((sum, c) => sum + c.remainingStock, 0),
      flashStock: targetSet.reduce((sum, c) => sum + c.totalStock, 0),
    };
  }, [filteredCampaigns, selectedIds]);

  const handleCreatedFlashSale = (created: FlashSaleRecord) => {
    const newCampaign: FlashSaleCampaign = {
      id: created.id,
      sn: String(campaigns.length + 1).padStart(2, "0"),
      code: created.code,
      name: created.name,
      nameLine2: created.bannerText || undefined,
      startTime: new Date(created.startDate).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      startDate: new Date(created.startDate).toLocaleDateString(),
      endTime: created.endDate
        ? new Date(created.endDate).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
        : "-",
      endDate: created.endDate
        ? new Date(created.endDate).toLocaleDateString()
        : "-",
      discountLabel: created.discountType === "PERCENTAGE" ? "% Pct" : "Flat",
      discountScope: created.items.some((i) => i.targetType === "CATEGORY") ? "On Category" : "On Product",
      discountVariant: created.discountType === "PERCENTAGE" ? "pct-blue" : "flat-purple",
      discountValueNumber: created.items[0]?.flashPrice || 0,
      remainingStock: created.items.reduce((sum, it) => sum + (it.flashStock || 50), 0),
      totalStock: created.items.reduce((sum, it) => sum + (it.flashStock || 50), 0),
      orderCount: 0,
      totalDiscount: 0,
      productValue: created.items.reduce((sum, it) => sum + (it.flashPrice || 0) * (it.flashStock || 50), 0),
      status: created.isActive ? "Running" : "Inactive",
      productCount: created.items.length,
      conversionRate: 0,
    };
    setCampaigns((prev) => [newCampaign, ...prev]);
  };

  const handleToggleCampaignStatus = (id: string) => {
    setCampaigns((prev) =>
      prev.map((c) => {
        if (c.id !== id) return c;
        const nextStatus =
          c.status === "Running"
            ? "Inactive"
            : c.status === "Scheduled"
            ? "Running"
            : c.status === "Inactive"
            ? "Running"
            : "Scheduled";
        return { ...c, status: nextStatus };
      })
    );
    if (inspectedCampaign && inspectedCampaign.id === id) {
      setInspectedCampaign((prev) =>
        prev
          ? {
              ...prev,
              status:
                prev.status === "Running"
                  ? "Inactive"
                  : prev.status === "Scheduled"
                  ? "Running"
                  : prev.status === "Inactive"
                  ? "Running"
                  : "Scheduled",
            }
          : null
      );
    }
  };

  return (
    <div className="w-full max-w-[1080px] mx-auto space-y-5 pb-12">
      {/* 1. Hero Banner with 8 KPI Cards */}
      <FlashSaleInsightsBanner kpis={MOCK_FLASH_SALE_KPIS} />

      {/* 2. Control & Filter Toolbar */}
      <FlashSaleFilterBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        sortBy={sortBy}
        onSortChange={setSortBy}
        onOpenCreateModal={() => setIsCreateModalOpen(true)}
      />

      {/* 3. Bulk Action Alert (when rows selected) */}
      {selectedIds.size > 0 && (
        <div className="bg-[#DBE5FF]/40 border border-[#1877F2]/40 rounded-[5px] px-5 py-2.5 flex items-center justify-between text-xs text-[#1877F2] font-semibold animate-in fade-in duration-150">
          <span>{selectedIds.size} Campaign{selectedIds.size > 1 ? "s" : ""} Selected</span>
          <button
            type="button"
            onClick={handleClearSelection}
            className="text-xs text-[#FF3300] hover:underline font-bold cursor-pointer"
          >
            Clear Selection
          </button>
        </div>
      )}

      {/* 4. Campaign Data Table */}
      <FlashSaleTable
        campaigns={filteredCampaigns}
        selectedIds={selectedIds}
        onToggleSelect={handleToggleSelect}
        onToggleSelectAll={handleToggleSelectAll}
        viewMode={viewMode}
        onInspectCampaign={setInspectedCampaign}
      />

      {/* 5. Bottom Aggregate Summary Footer */}
      <FlashSaleSummaryFooter
        totals={derivedTotals}
        isSelectionActive={selectedIds.size > 0}
        selectedCount={selectedIds.size}
      />

      {/* 6. Quick Inspection Modal */}
      <FlashSaleDetailModal
        campaign={inspectedCampaign}
        onClose={() => setInspectedCampaign(null)}
        onToggleStatus={handleToggleCampaignStatus}
      />

      {/* 7. Create Flash Sale Modal */}
      <CreateFlashSaleModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSuccess={handleCreatedFlashSale}
      />
    </div>
  );
};
