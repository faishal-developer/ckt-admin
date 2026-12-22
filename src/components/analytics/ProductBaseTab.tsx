"use client";

import React, { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import {
  ProductBaseSubTabId,
  ProductBaseSortOptionId,
} from "@/types/product-analytics";
import {
  MOCK_PRODUCT_ANALYTICS_ROWS,
  MOCK_SUMMARY_TOTALS,
} from "@/data/mock-product-analytics";
import { ProductBaseToolbar } from "./ProductBaseToolbar";
import { ProductAnalyticsTable } from "./ProductAnalyticsTable";
import { ProductAnalyticsSummary } from "./ProductAnalyticsSummary";
import { ProductAnalyticsPagination } from "./ProductAnalyticsPagination";

export const ProductBaseTab: React.FC = () => {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeSubTab, setActiveSubTab] =
    useState<ProductBaseSubTabId>("all-product");
  const [sortOption, setSortOption] =
    useState<ProductBaseSortOptionId>("default");
  const [selectedIds, setSelectedIds] = useState<Set<string>>(
    new Set(["prod-1", "prod-2"])
  );
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(10);

  // 1. Filter products based on sub-tab and search query
  const filteredProducts = useMemo(() => {
    let result = [...MOCK_PRODUCT_ANALYTICS_ROWS];

    // Filter by Sub-Tab
    if (activeSubTab === "top-view") {
      result = result.filter((p) => p.viewCount >= 300);
    } else if (activeSubTab === "engagement") {
      result = result.filter((p) => p.avgEngageCount >= 200);
    } else if (activeSubTab === "high-perform") {
      result = result.filter((p) => p.isPositiveTrend && p.orderCount >= 25);
    } else if (activeSubTab === "low-perform") {
      result = result.filter((p) => !p.isPositiveTrend || p.orderCount < 25);
    }

    // Filter by Search Query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q) ||
          p.spec.toLowerCase().includes(q) ||
          p.categoryPath.toLowerCase().includes(q) ||
          p.categoryTag.toLowerCase().includes(q) ||
          p.subTags.toLowerCase().includes(q)
      );
    }

    // Apply Sorting
    if (sortOption === "highest-view") {
      result.sort((a, b) => b.viewCount - a.viewCount);
    } else if (sortOption === "highest-order") {
      result.sort((a, b) => b.orderCount - a.orderCount);
    } else if (sortOption === "highest-wish") {
      result.sort((a, b) => b.addToWish - a.addToWish);
    } else if (sortOption === "highest-cart") {
      result.sort((a, b) => b.addToCart - a.addToCart);
    } else if (sortOption === "trend-high-low") {
      result.sort((a, b) => b.vTrend - a.vTrend);
    }

    return result;
  }, [activeSubTab, searchQuery, sortOption]);

  // Total pages and pagination slice
  const totalRecords = filteredProducts.length;
  const totalPages = Math.max(1, Math.ceil(totalRecords / pageSize));

  // Current page items
  const paginatedProducts = useMemo(() => {
    const startIdx = (currentPage - 1) * pageSize;
    return filteredProducts.slice(startIdx, startIdx + pageSize);
  }, [filteredProducts, currentPage, pageSize]);

  // Selection handlers
  const handleToggleSelectAll = () => {
    const isAllSelected =
      paginatedProducts.length > 0 &&
      paginatedProducts.every((p) => selectedIds.has(p.id));

    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (isAllSelected) {
        paginatedProducts.forEach((p) => next.delete(p.id));
      } else {
        paginatedProducts.forEach((p) => next.add(p.id));
      }
      return next;
    });
  };

  const handleToggleSelectRow = (id: string) => {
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

  // CSV Export handler
  const handleExport = () => {
    const headers = [
      "SN",
      "SKU",
      "Product Name",
      "Category",
      "Current Price",
      "Regular Price",
      "View Count",
      "Full View Count",
      "Visitor Count",
      "Avg Engage Count",
      "Add to Wish",
      "Add to Cart",
      "Order Count",
      "V-Trend",
    ];

    const rows = filteredProducts.map((p) => [
      p.sn,
      `"${p.sku}"`,
      `"${p.name.replace(/"/g, '""')}"`,
      `"${p.categoryTag}"`,
      p.currentPrice,
      p.regularPrice,
      p.viewCount,
      p.fullViewCount,
      p.visitorCount,
      p.avgEngageCount,
      p.addToWish,
      p.addToCart,
      p.orderCount,
      `"${p.vTrend}%"`,
    ]);

    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute(
      "download",
      `product-analytics-${activeSubTab}-${new Date().toISOString().slice(0, 10)}.csv`
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="w-full space-y-2.5">
      {/* Section A: Top Filter & Search Control Card */}
      <ProductBaseToolbar
        searchQuery={searchQuery}
        onSearchChange={(q) => {
          setSearchQuery(q);
          setCurrentPage(1);
        }}
        activeSubTab={activeSubTab}
        onSubTabChange={(tab) => {
          setActiveSubTab(tab);
          setCurrentPage(1);
        }}
        sortOption={sortOption}
        onSortChange={(opt) => {
          setSortOption(opt);
          setCurrentPage(1);
        }}
      />

      {/* Section B: Table Header & Product Row Cards */}
      <ProductAnalyticsTable
        products={paginatedProducts}
        selectedIds={selectedIds}
        onToggleSelectAll={handleToggleSelectAll}
        onToggleSelectRow={handleToggleSelectRow}
        onEditProduct={(p) => {
          const params = new URLSearchParams({
            id: p.id,
            sku: p.sku,
            name: p.name,
            spec: p.spec,
            regularPrice: String(p.regularPrice),
            specialPrice: String(p.currentPrice),
            category: p.categoryTag,
            tags: p.subTags,
          });
          router.push(`/products/edit?${params.toString()}`);
        }}
      />

      {/* Section C: Summary Totals Strip */}
      <ProductAnalyticsSummary totals={MOCK_SUMMARY_TOTALS} />

      {/* Section D: Pagination & Export Footer Bar */}
      <ProductAnalyticsPagination
        selectedCount={selectedIds.size}
        currentPage={currentPage}
        pageSize={pageSize}
        totalRecords={totalRecords}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
        onPageSizeChange={(size) => {
          setPageSize(size);
          setCurrentPage(1);
        }}
        onExport={handleExport}
      />
    </div>
  );
};
