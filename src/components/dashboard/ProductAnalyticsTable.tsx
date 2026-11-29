"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import { Search, ArrowUpRight, ArrowDownRight, Minus } from "lucide-react";
import {
  EntityType,
  MetricFilterKey,
  EntityRowData,
  MetricCellData,
} from "@/types/dashboard";
import {
  MOCK_PRODUCT_ROWS,
  MOCK_COMBO_ROWS,
  MOCK_CATEGORY_ROWS,
} from "@/data/mockDashboardData";
import { TablePaginationFooter } from "@/components/dashboard/TablePaginationFooter";

const METRIC_COLUMNS: Array<{ key: MetricFilterKey; label: string }> = [
  { key: "order", label: "Order" },
  { key: "cart", label: "Add to Cart" },
  { key: "wishlist", label: "Wishlist" },
  { key: "visitor", label: "Visitor" },
  { key: "view", label: "Full View" },
  { key: "like", label: "Like/Love" },
];

export const ProductAnalyticsTable: React.FC = () => {
  const [activeEntityType, setActiveEntityType] = useState<EntityType>("product");
  const [activeMetricFilter, setActiveMetricFilter] = useState<MetricFilterKey>("order");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedIds, setSelectedIds] = useState<Record<string, boolean>>({
    "prod-1": true,
    "prod-2": true,
  });
  const [activeStatusIds, setActiveStatusIds] = useState<Record<string, boolean>>({
    "prod-1": true,
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  // Source Dataset selection
  const rawData: EntityRowData[] = useMemo(() => {
    switch (activeEntityType) {
      case "product":
        return MOCK_PRODUCT_ROWS;
      case "combo":
        return MOCK_COMBO_ROWS;
      case "category":
        return MOCK_CATEGORY_ROWS;
      default:
        return MOCK_PRODUCT_ROWS;
    }
  }, [activeEntityType]);

  // Search Filtering
  const filteredData = useMemo(() => {
    if (!searchQuery.trim()) return rawData;
    const q = searchQuery.toLowerCase();
    return rawData.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.productId.toLowerCase().includes(q) ||
        item.sku.toLowerCase().includes(q)
    );
  }, [rawData, searchQuery]);

  const totalPages = 25; // Matching Figma artboard pagination range
  const totalRecords = 130;

  // Checkbox handlers
  const handleToggleSelect = (id: string) => {
    setSelectedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleToggleStatus = (id: string) => {
    setActiveStatusIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const selectedCount = Object.values(selectedIds).filter(Boolean).length;

  const renderMetricTrend = (data: MetricCellData) => {
    const isUp = data.trend === "up";
    const isDown = data.trend === "down";
    const color = isUp ? "#22B573" : isDown ? "#F15A24" : "#4D4D4D";

    return (
      <div className="flex flex-col items-center justify-center">
        <div
          className="flex items-center gap-0.5 text-xs font-bold leading-tight"
          style={{ color }}
        >
          {isUp ? (
            <ArrowUpRight className="size-3" />
          ) : isDown ? (
            <ArrowDownRight className="size-3" />
          ) : (
            <Minus className="size-3" />
          )}
          <span>{data.percentage}</span>
        </div>
        <span className="text-xs font-bold mt-0.5" style={{ color }}>
          {data.count}
        </span>
      </div>
    );
  };

  return (
    <div className="w-full bg-white rounded-[5px] shadow-[0_2px_8px_rgba(0,0,0,0.06)] p-4 sm:p-5">
      {/* 1. Top Segmented Switcher */}
      <div className="w-full h-[50px] rounded-[5px] bg-[#F1F4F7] flex items-center justify-center gap-4 sm:gap-12 px-2">
        {(["product", "combo", "category"] as EntityType[]).map((type) => {
          const isActive = activeEntityType === type;
          const label =
            type === "product"
              ? "Product"
              : type === "combo"
              ? "Combo"
              : "Category";

          return (
            <button
              key={type}
              type="button"
              onClick={() => {
                setActiveEntityType(type);
                setCurrentPage(1);
              }}
              className={`w-[120px] sm:w-[200px] h-[40px] rounded-full text-xs sm:text-sm font-semibold flex items-center justify-center transition-all cursor-pointer ${
                isActive
                  ? "bg-[#1877F2] text-white shadow-xs"
                  : "bg-white border border-[#1877F2] text-[#4D4D4D] hover:bg-blue-50/50"
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      {/* 2. Search & Metric Filter Toolbar */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        {/* Search Input */}
        <div className="w-full sm:w-[300px] h-[32px] rounded-full bg-[#F1F4F7] border border-[#4D4D4D] px-3.5 flex items-center justify-between gap-2 shadow-2xs">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search By ID or Name"
            className="w-full bg-transparent text-xs text-[#4D4D4D] placeholder:text-[#DDD7D7] outline-none"
          />
          <Search className="size-4 text-[#888888] shrink-0" />
        </div>

        {/* 6 Metric Filter Pills */}
        <div className="flex-1 flex flex-wrap items-center justify-end gap-2 overflow-x-auto">
          {METRIC_COLUMNS.map((col) => {
            const isActive = activeMetricFilter === col.key;
            return (
              <button
                key={col.key}
                type="button"
                onClick={() => setActiveMetricFilter(col.key)}
                className={`w-[105px] h-[30px] rounded-full border border-[#1877F2] text-[11.5px] font-medium flex items-center justify-center transition-colors cursor-pointer shrink-0 shadow-2xs ${
                  isActive
                    ? "bg-[#1877F2] text-white font-semibold"
                    : "bg-[#F1F4F7] text-[#4D4D4D] hover:bg-[#E9EEF4]"
                }`}
              >
                {col.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. 7-Column Matrix Data Table */}
      <div className="mt-4 border border-[#E2EDF4] rounded-[3px] overflow-x-auto">
        <table className="w-full min-w-[1040px] border-collapse text-left">
          {/* Header Row */}
          <thead>
            <tr className="h-[32px] bg-[#D1E4FC] text-[#494949] font-semibold text-xs select-none">
              <th className="w-[320px] px-3 font-semibold">
                <div className="flex items-center gap-2">
                  <span className="w-6 text-center">S</span>
                  <span className="w-8 text-center">SN</span>
                  <span className="w-12 text-center">ID</span>
                  <span className="w-12 text-center">Img</span>
                  <span className="flex-1 pl-1">Name</span>
                  <span className="w-12 text-right pr-2">Qty</span>
                </div>
              </th>
              {METRIC_COLUMNS.map((col) => {
                const isActive = activeMetricFilter === col.key;
                return (
                  <th
                    key={col.key}
                    className={`w-[120px] px-2 text-center font-semibold transition-colors ${
                      isActive ? "bg-[#1877F2]/20 text-[#0C3B79] font-bold" : ""
                    }`}
                  >
                    Pct %
                  </th>
                );
              })}
            </tr>
          </thead>

          {/* Table Body Rows */}
          <tbody>
            {filteredData.slice(0, pageSize).map((row, index) => {
              const isSelected = !!selectedIds[row.id];
              const isStatusActive = !!activeStatusIds[row.id];

              return (
                <tr
                  key={row.id}
                  className="h-[70px] border-b border-[#E2EDF4] hover:bg-gray-50/70 transition-colors"
                >
                  {/* Col 1: Entity Info */}
                  <td className="w-[320px] px-3 bg-[#F1F4F7]/70">
                    <div className="flex items-center gap-2">
                      {/* Checkbox 1 (Row Selection) */}
                      <button
                        type="button"
                        onClick={() => handleToggleSelect(row.id)}
                        className={`w-[22px] h-[22px] rounded-[4.5px] border border-[#AAAAAA] flex items-center justify-center cursor-pointer transition-colors ${
                          isSelected ? "bg-[#1877F2] border-[#1877F2]" : "bg-white"
                        }`}
                        title="Select Row"
                      >
                        {isSelected && (
                          <div className="w-2.5 h-1.5 border-l-2 border-b-2 border-white -rotate-45 mb-0.5" />
                        )}
                      </button>

                      {/* Checkbox 2 (Status Toggle) */}
                      <button
                        type="button"
                        onClick={() => handleToggleStatus(row.id)}
                        className={`w-[22px] h-[22px] rounded-[4.5px] border border-[#AAAAAA] flex items-center justify-center cursor-pointer transition-colors ${
                          isStatusActive
                            ? "bg-[#22B573] border-[#22B573]"
                            : "bg-white"
                        }`}
                        title="Toggle Status"
                      >
                        {isStatusActive && (
                          <div className="w-2.5 h-1.5 border-l-2 border-b-2 border-white -rotate-45 mb-0.5" />
                        )}
                      </button>

                      {/* Serial Number */}
                      <span className="w-6 text-center text-xs font-medium text-[#4D4D4D]">
                        {index + 1}
                      </span>

                      {/* Product ID */}
                      <span className="w-12 text-center text-xs font-bold text-[#0C3B79]">
                        {row.productId}
                      </span>

                      {/* Thumbnail */}
                      <div className="w-[48px] h-[48px] rounded-[2px] bg-white border border-[#E2EDF4] overflow-hidden shrink-0 flex items-center justify-center shadow-2xs">
                        <Image
                          src={row.thumbnail}
                          alt={row.title}
                          width={48}
                          height={48}
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            // Fallback if image not on disk
                            (e.target as HTMLElement).style.display = "none";
                          }}
                        />
                      </div>

                      {/* Title + SKU */}
                      <div className="flex-1 min-w-0 pl-1">
                        <div className="text-xs font-bold text-[#4D4D4D] truncate leading-tight">
                          {row.title}
                        </div>
                        <div className="text-[10px] text-[#808080] truncate mt-0.5 font-medium">
                          {row.sku}
                        </div>
                      </div>

                      {/* Quantity */}
                      <span className="w-12 text-right pr-2 text-xs font-semibold text-[#4D4D4D]">
                        {row.qty}
                      </span>
                    </div>
                  </td>

                  {/* Cols 2–7: Metric Columns */}
                  {METRIC_COLUMNS.map((col, cIdx) => {
                    const isActive = activeMetricFilter === col.key;
                    const cellData = row.metrics[col.key];
                    const bgStyle = isActive
                      ? "bg-[#1877F2]/20"
                      : cIdx % 2 === 0
                      ? "bg-white"
                      : "bg-[#F1F4F7]/40";

                    return (
                      <td
                        key={col.key}
                        className={`w-[120px] px-2 text-center transition-colors ${bgStyle}`}
                      >
                        {renderMetricTrend(cellData)}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* 4. Table Footer & Pagination Bar */}
      <div className="mt-4">
        <TablePaginationFooter
          selectedCount={selectedCount}
          currentPage={currentPage}
          totalPages={totalPages}
          pageSize={pageSize}
          totalRecords={totalRecords}
          onPageChange={(page) => setCurrentPage(page)}
          onPageSizeChange={(size) => {
            setPageSize(size);
            setCurrentPage(1);
          }}
          onExportClick={() => {
            // Trigger export action
            alert("Exporting analytics table data (CSV/PDF)...");
          }}
        />
      </div>
    </div>
  );
};
