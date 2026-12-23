"use client";

import React, { useState, useMemo } from "react";
import {
  ProductBaseEngagementTabId,
  ProductBaseSortOptionId,
  ProductBaseRowItem,
} from "@/types/productBaseEngagement";
import {
  MOCK_PRODUCT_BASE_ROWS,
  MOCK_PRODUCT_BASE_SUMMARY,
} from "@/data/mockProductBaseEngagement";
import { ProductBaseControlCard } from "./ProductBaseControlCard";
import { ProductBaseTableHeader } from "./ProductBaseTableHeader";
import { ProductBaseRowCard } from "./ProductBaseRowCard";
import { ProductBaseSummaryStrip } from "./ProductBaseSummaryStrip";
import { ProductBasePaginationFooter } from "./ProductBasePaginationFooter";

export const ProductBasePageContent: React.FC = () => {
  const [products, setProducts] = useState<ProductBaseRowItem[]>(
    MOCK_PRODUCT_BASE_ROWS
  );
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeTab, setActiveTab] =
    useState<ProductBaseEngagementTabId>("product-base");
  const [sortOption, setSortOption] =
    useState<ProductBaseSortOptionId>("default");
  // Default selected: 2 items to match Figma specification "2 Select"
  const [selectedIds, setSelectedIds] = useState<Set<string>>(
    new Set(["pbe-1", "pbe-2"])
  );
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(10);

  // 1. Filter products based on search query and active tab
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Filter by Tab
    if (activeTab === "question") {
      result = result.filter((p) => Number(p.rating) > 1000);
    } else if (activeTab === "rating") {
      result = [...result].sort((a, b) => Number(b.rating) - Number(a.rating));
    } else if (activeTab === "review") {
      result = [...result].sort((a, b) => Number(b.review) - Number(a.review));
    } else if (activeTab === "share-call") {
      result = [...result].sort((a, b) => Number(b.share) - Number(a.share));
    } else if (activeTab === "message-call") {
      result = [...result].sort(
        (a, b) => Number(b.messageCall) - Number(a.messageCall)
      );
    }

    // Filter by Search Query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q) ||
          p.breadcrumbs.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.subSpecs.toLowerCase().includes(q)
      );
    }

    // Filter / Sort by Sort Option
    if (sortOption === "highest-view") {
      result.sort((a, b) => {
        const vA = parseInt(a.viewFullView.split("/")[0].trim(), 10) || 0;
        const vB = parseInt(b.viewFullView.split("/")[0].trim(), 10) || 0;
        return vB - vA;
      });
    } else if (sortOption === "highest-rating") {
      result.sort((a, b) => Number(b.rating) - Number(a.rating));
    } else if (sortOption === "highest-review") {
      result.sort((a, b) => Number(b.review) - Number(a.review));
    } else if (sortOption === "highest-share") {
      result.sort((a, b) => Number(b.share) - Number(a.share));
    } else if (sortOption === "highest-message") {
      result.sort((a, b) => Number(b.messageCall) - Number(a.messageCall));
    }

    return result;
  }, [products, searchQuery, activeTab, sortOption]);

  // Total count for pagination
  const totalRecords = 130; // Matches Figma "Total: 130"
  const totalPages = Math.max(1, Math.ceil(totalRecords / pageSize));

  // Current page paginated products
  const paginatedProducts = useMemo(() => {
    const startIdx = (currentPage - 1) * pageSize;
    // We slice from filteredProducts or tile if fewer
    if (filteredProducts.length <= pageSize) {
      return filteredProducts;
    }
    return filteredProducts.slice(startIdx, startIdx + pageSize);
  }, [filteredProducts, currentPage, pageSize]);

  // Selection handlers
  const isAllSelected =
    paginatedProducts.length > 0 &&
    paginatedProducts.every((p) => selectedIds.has(p.id));

  const isPartiallySelected =
    paginatedProducts.some((p) => selectedIds.has(p.id)) && !isAllSelected;

  const handleToggleSelectAll = () => {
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

  // Update product row on inline price/stock edit
  const handleUpdateItem = (updated: ProductBaseRowItem) => {
    setProducts((prev) =>
      prev.map((item) => (item.id === updated.id ? updated : item))
    );
  };

  // RFC 4180 CSV Export handler
  const handleExportCsv = () => {
    const headers = [
      "SN",
      "SKU",
      "Title",
      "Category",
      "Current Price (BDT)",
      "Original Price (BDT)",
      "Active Stock",
      "Secondary Stock",
      "View / Full View",
      "Rating",
      "Review",
      "Share",
      "Message/Call",
    ];

    const rows = filteredProducts.map((p) => [
      p.sn,
      `"${p.sku}"`,
      `"${p.title.replace(/"/g, '""')}"`,
      `"${p.category.replace(/"/g, '""')}"`,
      p.currentPrice,
      p.originalPrice,
      p.activeStock,
      p.secondaryStock,
      `"${p.viewFullView}"`,
      p.rating,
      p.review,
      p.share,
      p.messageCall,
    ]);

    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `product_base_export_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="w-full mx-auto space-y-4">
      {/* 1. Top Control & Filter Card */}
      <ProductBaseControlCard
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        sortOption={sortOption}
        onSortChange={setSortOption}
      />

      {/* Horizontal Scroll container to guarantee zero squishing on smaller viewports */}
      <div className="w-full overflow-x-auto scrollbar-thin space-y-1">
        <div className="min-w-[1020px] space-y-0 divide-y divide-slate-200">
          {/* 2. Data Table Header */}
          <ProductBaseTableHeader
            isAllSelected={isAllSelected}
            isPartiallySelected={isPartiallySelected}
            onToggleSelectAll={handleToggleSelectAll}
          />

          {/* 3. Product List Rows (Repeating Cards) */}
          <div className="space-y-1">
            {paginatedProducts.map((item) => (
              <ProductBaseRowCard
                key={item.id}
                item={item}
                isSelected={selectedIds.has(item.id)}
                onToggleSelect={handleToggleSelectRow}
                onUpdateItem={handleUpdateItem}
              />
            ))}
          </div>
        </div>
      </div>

      {/* 4. Aggregate Summary Strip */}
      <ProductBaseSummaryStrip summary={MOCK_PRODUCT_BASE_SUMMARY} />

      {/* 5. Bottom Pagination & Export Footer */}
      <ProductBasePaginationFooter
        selectedCount={selectedIds.size}
        pageSize={pageSize}
        onPageSizeChange={setPageSize}
        currentPage={currentPage}
        totalPages={totalPages}
        totalRecords={totalRecords}
        onPageChange={setCurrentPage}
        onExportCsv={handleExportCsv}
      />
    </div>
  );
};
