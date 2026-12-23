"use client";

import React, { useState, useMemo } from "react";
import { useSearchParams } from "next/navigation";
import { StockProductItem, StockMode } from "@/types/stockReport";
import {
  MOCK_STOCK_PRODUCTS,
  MOCK_STOCK_KPIS,
} from "@/data/mockStockReportData";
import { StockHeroBanner } from "./StockHeroBanner";
import { StockFilterBar } from "./StockFilterBar";
import { StockTableHeader } from "./StockTableHeader";
import { StockRowCard } from "./StockRowCard";
import { StockPaginationFooter } from "./StockPaginationFooter";

export const StockReportPageContent: React.FC = () => {
  const searchParams = useSearchParams();
  const initialStatusParam = searchParams.get("status");
  const initialStatusFilter =
    initialStatusParam === "in-stock" ||
    initialStatusParam === "low-stock" ||
    initialStatusParam === "stock-out"
      ? initialStatusParam
      : null;

  const [products, setProducts] =
    useState<StockProductItem[]>(MOCK_STOCK_PRODUCTS);
  const [belowQty, setBelowQty] = useState<string>("");
  const [aboveQty, setAboveQty] = useState<string>("");
  const [statusFilter, setStatusFilter] = useState<string | null>(
    initialStatusFilter
  );

  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeMode, setActiveMode] = useState<StockMode>("all-product");
  const [selectedCategory, setSelectedCategory] =
    useState<string>("All Categories");

  // Selection state: default 2 selected to match "2 Select" from design
  const [selectedIds, setSelectedIds] = useState<Set<string>>(
    new Set(["sp-1", "sp-2"])
  );

  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(10);

  // Dynamic KPI stats calculation based on current products state
  const computedStats = useMemo(() => {
    let inStock = 0;
    let lowStock = 0;
    let stockOut = 0;

    products.forEach((p) => {
      if (p.stock <= 0) stockOut++;
      else if (p.stock <= 15) lowStock++;
      else inStock++;
    });

    return {
      totalProducts: MOCK_STOCK_KPIS.totalProducts,
      inactiveProducts: MOCK_STOCK_KPIS.inactiveProducts,
      activeProducts: MOCK_STOCK_KPIS.activeProducts,
      inStockCount: inStock > 0 ? inStock : MOCK_STOCK_KPIS.inStockCount,
      lowStockCount: lowStock > 0 ? lowStock : MOCK_STOCK_KPIS.lowStockCount,
      stockOutCount: stockOut > 0 ? stockOut : MOCK_STOCK_KPIS.stockOutCount,
    };
  }, [products]);

  // Filtering products
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Status filter from KPI click
    if (statusFilter) {
      result = result.filter((p) => p.status === statusFilter);
    }

    // Dynamic Below Qty filter
    if (belowQty.trim() !== "") {
      const bLimit = parseFloat(belowQty);
      if (!isNaN(bLimit)) {
        result = result.filter((p) => p.stock <= bLimit);
      }
    }

    // Dynamic Above Qty filter
    if (aboveQty.trim() !== "") {
      const aLimit = parseFloat(aboveQty);
      if (!isNaN(aLimit)) {
        result = result.filter((p) => p.stock >= aLimit);
      }
    }

    // Search Query (ID, Name, or SKU)
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (p) =>
          p.pid.toLowerCase().includes(q) ||
          p.name.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }

    // Category filter
    if (selectedCategory && selectedCategory !== "All Categories") {
      result = result.filter((p) => p.category.includes(selectedCategory));
    }

    return result;
  }, [
    products,
    statusFilter,
    belowQty,
    aboveQty,
    searchQuery,
    selectedCategory,
  ]);

  const totalRecords = 130; // Matches Figma "Total: 130"
  const totalPages = Math.max(1, Math.ceil(totalRecords / pageSize));

  // Paginated items
  const paginatedProducts = useMemo(() => {
    const startIdx = (currentPage - 1) * pageSize;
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

  const handleUpdateItem = (updated: StockProductItem) => {
    setProducts((prev) =>
      prev.map((item) => (item.id === updated.id ? updated : item))
    );
  };

  // CSV Export handler
  const handleExportCsv = () => {
    const headers = [
      "SN",
      "P.ID",
      "Product Name",
      "Category",
      "SKU",
      "Price (BDT)",
      "Stock",
      "Status",
      "T-Sold",
      "Active Status",
    ];

    const rows = filteredProducts.map((p) => [
      p.sn,
      `"${p.pid}"`,
      `"${p.name.replace(/"/g, '""')}"`,
      `"${p.category.replace(/"/g, '""')}"`,
      `"${p.sku.replace(/"/g, '""')}"`,
      p.currentPrice,
      p.stock,
      `"${p.status}"`,
      p.tSold,
      p.isActive ? "Active" : "Inactive",
    ]);

    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `product_stock_report_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="w-full mx-auto space-y-4">
      {/* 1. Gradient Hero Banner & KPI Summary Strip */}
      <StockHeroBanner
        stats={computedStats}
        belowQty={belowQty}
        onBelowQtyChange={setBelowQty}
        aboveQty={aboveQty}
        onAboveQtyChange={setAboveQty}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
      />

      {/* 2. Search, View Mode & Category Filter Bar */}
      <StockFilterBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        activeMode={activeMode}
        onModeChange={setActiveMode}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />

      {/* 3 & 4. Stock Data Table Header & Stacked Product Rows */}
      <div className="w-full overflow-x-auto scrollbar-thin space-y-1">
        <div className="min-w-[1020px] space-y-0 divide-y divide-slate-200">
          <StockTableHeader
            isAllSelected={isAllSelected}
            isPartiallySelected={isPartiallySelected}
            onToggleSelectAll={handleToggleSelectAll}
          />

          <div className="space-y-1">
            {paginatedProducts.map((item) => (
              <StockRowCard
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

      {/* 5. Bottom Pagination & Export Footer */}
      <StockPaginationFooter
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
