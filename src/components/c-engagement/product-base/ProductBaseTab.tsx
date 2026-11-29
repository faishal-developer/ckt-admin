"use client";

import React, { useState, useMemo } from "react";
import {
  ProductEngagementItem,
  ProductSortOptionId,
  EngagementSubTab,
  EngagementSummaryMetrics,
} from "./types";
import {
  MOCK_PRODUCT_ENGAGEMENT_ITEMS,
  MOCK_SUMMARY_METRICS,
} from "./mockData";
import { ProductBaseFilterBar } from "./ProductBaseFilterBar";
import { ProductBaseTable } from "./ProductBaseTable";
import { EngagementSummaryBar } from "./EngagementSummaryBar";
import { ProductBaseFooter } from "./ProductBaseFooter";

export const ProductBaseTab: React.FC = () => {
  const [items, setItems] = useState<ProductEngagementItem[]>(MOCK_PRODUCT_ENGAGEMENT_ITEMS);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSort, setSelectedSort] = useState<ProductSortOptionId>("default");
  const [activeSubTab, setActiveSubTab] = useState<EngagementSubTab>("love-like");
  const [selectedIds, setSelectedIds] = useState<string[]>(["pe-1", "pe-2"]);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  // Filter & Sort logic
  const filteredAndSortedItems = useMemo(() => {
    let result = [...items];

    // Filter by keyword search
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.sku.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          item.pid.toLowerCase().includes(q)
      );
    }

    // Sort options
    switch (selectedSort) {
      case "most-viewed":
        result.sort((a, b) => b.viewCount - a.viewCount);
        break;
      case "most-loved":
        result.sort((a, b) => b.loveCount - a.loveCount);
        break;
      case "most-questions":
        result.sort((a, b) => b.questionCount - a.questionCount);
        break;
      case "highest-rating":
        result.sort((a, b) => b.ratingCount - a.ratingCount);
        break;
      case "most-reviews":
        result.sort((a, b) => b.reviewCount - a.reviewCount);
        break;
      case "most-shared":
        result.sort((a, b) => b.shareCount - a.shareCount);
        break;
      case "most-messages":
        result.sort((a, b) => b.messageCallCount - a.messageCallCount);
        break;
      default:
        // By default, if love-like sub-tab is active, order by love count
        if (activeSubTab === "love-like") {
          result.sort((a, b) => b.loveCount - a.loveCount);
        } else if (activeSubTab === "question") {
          result.sort((a, b) => b.questionCount - a.questionCount);
        } else if (activeSubTab === "rating") {
          result.sort((a, b) => b.ratingCount - a.ratingCount);
        } else if (activeSubTab === "review") {
          result.sort((a, b) => b.reviewCount - a.reviewCount);
        } else if (activeSubTab === "share") {
          result.sort((a, b) => b.shareCount - a.shareCount);
        } else if (activeSubTab === "message-call") {
          result.sort((a, b) => b.messageCallCount - a.messageCallCount);
        }
        break;
    }

    return result;
  }, [items, searchQuery, selectedSort, activeSubTab]);

  // Paginated visible items
  const paginatedItems = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    return filteredAndSortedItems.slice(startIndex, startIndex + pageSize);
  }, [filteredAndSortedItems, currentPage, pageSize]);

  // Dynamic Summary Metrics Calculation
  const computedSummaryMetrics = useMemo<EngagementSummaryMetrics>(() => {
    const targetSet =
      selectedIds.length > 0
        ? items.filter((item) => selectedIds.includes(item.id))
        : filteredAndSortedItems;

    if (targetSet.length === 0) {
      return MOCK_SUMMARY_METRICS;
    }

    const totalView = targetSet.reduce((acc, curr) => acc + curr.viewCount, 0);
    const fullView = targetSet.reduce((acc, curr) => acc + curr.fullViewCount, 0);
    const visitor = Math.round(totalView * 0.85) || 1214;
    const avgEngage = Math.round(fullView * 0.95) || 1023;

    return {
      totalView: totalView || 1214,
      fullView: fullView || 950,
      visitor: visitor || 1214,
      avgEngage: avgEngage || 1023,
      addToWish: 2450,
      addToCart: 2450,
      orderValue: 2450,
    };
  }, [items, selectedIds, filteredAndSortedItems]);

  // Toggle selection
  const handleToggleSelectRow = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleToggleSelectAll = () => {
    const visibleIds = paginatedItems.map((item) => item.id);
    const isAllVisibleSelected = visibleIds.every((id) => selectedIds.includes(id));

    if (isAllVisibleSelected) {
      setSelectedIds((prev) => prev.filter((id) => !visibleIds.includes(id)));
    } else {
      setSelectedIds((prev) => Array.from(new Set([...prev, ...visibleIds])));
    }
  };

  const handleUpdateItem = (updated: ProductEngagementItem) => {
    setItems((prev) => prev.map((item) => (item.id === updated.id ? updated : item)));
  };

  // CSV Export
  const handleExportCsv = () => {
    const exportData =
      selectedIds.length > 0
        ? items.filter((item) => selectedIds.includes(item.id))
        : filteredAndSortedItems;

    const headers = [
      "SN",
      "PID",
      "Title",
      "SKU",
      "Category",
      "Current Price",
      "Original Price",
      "Active Stock",
      "Reserved Stock",
      "View Count",
      "Full View",
      "Love Count",
      "Questions",
      "Ratings",
      "Reviews",
      "Shares",
      "Message Calls",
    ];

    const rows = exportData.map((item) => [
      item.sn,
      `"${item.pid}"`,
      `"${item.title.replace(/"/g, '""')}"`,
      `"${item.sku.replace(/"/g, '""')}"`,
      `"${item.category.replace(/"/g, '""')}"`,
      item.currentPrice,
      item.originalPrice,
      item.activeStock,
      item.reservedStock,
      item.viewCount,
      item.fullViewCount,
      item.loveCount,
      item.questionCount,
      item.ratingCount,
      item.reviewCount,
      item.shareCount,
      item.messageCallCount,
    ]);

    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `customer_engagement_product_base_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="w-full max-w-[1341px] mx-auto py-2">
      {/* A. Top Search, Sort & Metric Sub-Tab Card (aligns to 1080px) */}
      <ProductBaseFilterBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedSort={selectedSort}
        onSortChange={setSelectedSort}
        activeSubTab={activeSubTab}
        onSubTabChange={setActiveSubTab}
      />

      {/* B. Product Engagement Data Table (spans full 1340px width) */}
      <ProductBaseTable
        items={paginatedItems}
        selectedIds={selectedIds}
        onToggleSelectAll={handleToggleSelectAll}
        onToggleSelectRow={handleToggleSelectRow}
        onUpdateItem={handleUpdateItem}
      />

      {/* C. Engagement Summary Metrics Card (aligns to 1080px) */}
      <EngagementSummaryBar metrics={computedSummaryMetrics} />

      {/* D. Bottom Bulk Action & Pagination Footer (aligns to 1080px) */}
      <ProductBaseFooter
        selectedCount={selectedIds.length}
        pageSize={pageSize}
        onPageSizeChange={(newSize) => {
          setPageSize(newSize);
          setCurrentPage(1);
        }}
        currentPage={currentPage}
        totalPages={Math.ceil(filteredAndSortedItems.length / pageSize) || 25}
        totalRecords={130}
        onPageChange={setCurrentPage}
        onExportCsv={handleExportCsv}
      />
    </div>
  );
};
