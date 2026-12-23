"use client";

import React, { useState, useMemo } from "react";
import { PackageDiscountHero } from "./PackageDiscountHero";
import { PackageDiscountFilterBar } from "./PackageDiscountFilterBar";
import { PackageDiscountTable } from "./PackageDiscountTable";
import { PackageDiscountSummaryFooter } from "./PackageDiscountSummaryFooter";
import { PackageDiscountModal } from "./PackageDiscountModal";
import { TablePaginationFooter } from "@/components/dashboard/TablePaginationFooter";
import {
  PackageTabId,
  PackageSortOption,
  PackageDiscountRow,
  PackageSummaryTotals,
} from "./types";
import {
  MOCK_PACKAGE_KPIS,
  MOCK_PACKAGE_ROWS,
  DEFAULT_PACKAGE_SUMMARY_TOTALS,
} from "./mockData";

export const PackageDiscountPageContent: React.FC = () => {
  const [packages, setPackages] = useState<PackageDiscountRow[]>(MOCK_PACKAGE_ROWS);
  const [activeTab, setActiveTab] = useState<PackageTabId>("all-summary");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<PackageSortOption>("default");
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [inspectedPackage, setInspectedPackage] = useState<PackageDiscountRow | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  // Filter & sort rows based on activeTab, searchQuery, and sortBy
  const displayedRows = useMemo(() => {
    let result = [...packages];

    // 1. Tab-based dataset filtering
    if (activeTab === "high-performance") {
      result = result.filter((r) => r.performanceTier === "high" || r.orderCount >= 5);
    } else if (activeTab === "low-performance") {
      result = result.filter((r) => r.performanceTier === "low" || !r.isActive || r.orderCount < 5);
    }
    // "all-summary" and "details" render full catalog

    // 2. Keyword search filter (code, name, summary, discount)
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (r) =>
          r.packageCode.toLowerCase().includes(q) ||
          r.packageName.toLowerCase().includes(q) ||
          r.bundleSummary.toLowerCase().includes(q) ||
          r.discountTypeLabel.toLowerCase().includes(q)
      );
    }

    // 3. Sorting
    result.sort((a, b) => {
      if (sortBy === "highest-order") {
        return b.orderCount - a.orderCount;
      }
      if (sortBy === "lowest-order") {
        return a.orderCount - b.orderCount;
      }
      if (sortBy === "highest-value") {
        return b.packagePrice - a.packagePrice;
      }
      if (sortBy === "highest-discount") {
        return b.discountValue - a.discountValue;
      }
      if (sortBy === "bundle-size") {
        return b.bundleCount - a.bundleCount;
      }
      return parseInt(a.sn, 10) - parseInt(b.sn, 10);
    });

    return result;
  }, [packages, activeTab, searchQuery, sortBy]);

  const totalRecords = displayedRows.length;
  const totalPages = Math.max(1, Math.ceil(totalRecords / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedRows = displayedRows.slice(
    (safePage - 1) * pageSize,
    safePage * pageSize
  );

  const handleExportCsv = () => {
    const headers = [
      "SN",
      "Package Code",
      "Package Name",
      "Bundle Count",
      "Type",
      "Discount Value",
      "Regular Price",
      "Package Price",
      "Orders",
      "Status",
    ];
    const rowsToExport =
      selectedIds.size > 0
        ? displayedRows.filter((r) => selectedIds.has(r.id))
        : displayedRows;
    const csvLines = [
      headers.join(","),
      ...rowsToExport.map((r) =>
        [
          r.sn,
          r.packageCode,
          `"${r.packageName.replace(/"/g, '""')}"`,
          r.bundleCount,
          r.discountTypeLabel,
          r.discountValue,
          r.regularPrice,
          r.packagePrice,
          r.orderCount,
          r.isActive ? "Active" : "Inactive",
        ].join(",")
      ),
    ];
    const blob = new Blob([csvLines.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "package-discount-report.csv";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // Selection handlers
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
    if (selectedIds.size === displayedRows.length && displayedRows.length > 0) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(displayedRows.map((r) => r.id)));
    }
  };

  const handleClearSelection = () => {
    setSelectedIds(new Set());
  };

  // Dynamic Summary Totals
  const derivedTotals = useMemo<PackageSummaryTotals>(() => {
    const isSelectionActive = selectedIds.size > 0;
    const targetSet = isSelectionActive
      ? displayedRows.filter((r) => selectedIds.has(r.id))
      : displayedRows;

    // Return default Figma numbers if viewing all summary with default selection
    if (!isSelectionActive && activeTab === "all-summary" && !searchQuery.trim()) {
      return DEFAULT_PACKAGE_SUMMARY_TOTALS;
    }

    return {
      totalPackages: targetSet.length,
      totalBundledProducts: targetSet.reduce((sum, r) => sum + r.bundleCount, 0),
      totalOrder: targetSet.reduce((sum, r) => sum + r.orderCount, 0),
      totalDiscount: targetSet.reduce((sum, r) => sum + r.discountValue, 0),
      totalProductValue: targetSet.reduce((sum, r) => sum + r.packagePrice, 0),
    };
  }, [displayedRows, selectedIds, activeTab, searchQuery]);

  const handleToggleActiveStatus = (id: string) => {
    setPackages((prev) =>
      prev.map((r) => (r.id === id ? { ...r, isActive: !r.isActive } : r))
    );
    if (inspectedPackage && inspectedPackage.id === id) {
      setInspectedPackage((prev) => (prev ? { ...prev, isActive: !prev.isActive } : null));
    }
  };

  return (
    <div className="w-full mx-auto space-y-5 pb-14">
      {/* 1. Gradient Hero Banner & 8-Card KPI Grid */}
      <PackageDiscountHero kpis={MOCK_PACKAGE_KPIS} />

      {/* 2. Search, Sort & 4-Tab Switcher Card */}
      <PackageDiscountFilterBar
        searchQuery={searchQuery}
        onSearchChange={(q) => {
          setSearchQuery(q);
          setCurrentPage(1);
        }}
        activeTab={activeTab}
        onTabChange={(tab) => {
          setActiveTab(tab);
          setSelectedIds(new Set()); // Reset selection on tab change
          setCurrentPage(1);
        }}
        sortBy={sortBy}
        onSortChange={setSortBy}
      />

      {/* 3. Bulk Selection Alert Bar */}
      {selectedIds.size > 0 && (
        <div className="bg-[#DBE5FF]/40 border border-[#1877F2]/40 rounded-[5px] px-5 py-2.5 flex items-center justify-between text-xs text-[#1877F2] font-semibold animate-in fade-in duration-150">
          <span>{selectedIds.size} Package{selectedIds.size > 1 ? "s" : ""} Selected</span>
          <button
            type="button"
            onClick={handleClearSelection}
            className="text-xs text-[#FF3300] hover:underline font-bold cursor-pointer"
          >
            Clear Selection
          </button>
        </div>
      )}

      {/* 4. Package Bundle Data Table */}
      <PackageDiscountTable
        rows={paginatedRows}
        selectedIds={selectedIds}
        onToggleSelect={handleToggleSelect}
        onToggleSelectAll={handleToggleSelectAll}
        onInspect={setInspectedPackage}
      />

      {/* 5. Bottom Aggregated Summary Footer */}
      <PackageDiscountSummaryFooter
        totals={derivedTotals}
        isSelectionActive={selectedIds.size > 0}
        selectedCount={selectedIds.size}
      />

      {/* 6. Common Pagination Footer */}
      <TablePaginationFooter
        selectedCount={selectedIds.size}
        currentPage={safePage}
        totalPages={totalPages}
        pageSize={pageSize}
        totalRecords={totalRecords}
        onPageChange={setCurrentPage}
        onPageSizeChange={(size) => {
          setPageSize(size);
          setCurrentPage(1);
        }}
        onExportClick={handleExportCsv}
      />

      {/* 7. Detail Inspection Modal */}
      <PackageDiscountModal
        packageItem={inspectedPackage}
        onClose={() => setInspectedPackage(null)}
        onToggleStatus={handleToggleActiveStatus}
      />
    </div>
  );
};
