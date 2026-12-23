"use client";

import React, { useState, useMemo, useRef, useEffect } from "react";
import { Search, ChevronDown, Check, Cpu, Pencil } from "lucide-react";
import { FunnelFilterTabId, ProductSortOptionId } from "@/types/customer-analytics";
import {
  FUNNEL_FILTER_TABS,
  PRODUCT_SORT_OPTIONS,
  MOCK_CUSTOMER_PRODUCTS,
  MOCK_CUSTOMER_SUMMARY_TOTALS,
} from "@/data/mock-customer-analytics";
import { AnalyticsPaginationFooter } from "./AnalyticsPaginationFooter";
import { CustomerSummaryFooterCard } from "./CustomerSummaryFooterCard";

export const ProductBasePanel: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOption, setSortOption] = useState<ProductSortOptionId>("most-viewed");
  const [activeFunnel, setActiveFunnel] = useState<FunnelFilterTabId>("all");
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set(["cp-1", "cp-2"]));
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [pageSize, setPageSize] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  const sortRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (sortRef.current && !sortRef.current.contains(e.target as Node)) {
        setIsSortOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Filter products
  const filteredProducts = useMemo(() => {
    let result = [...MOCK_CUSTOMER_PRODUCTS];

    if (activeFunnel === "wish-list") {
      result = result.filter((p) => parseInt(p.wishList.split("/")[0], 10) > 200);
    } else if (activeFunnel === "add-to-cart") {
      result = result.filter((p) => p.addToCart > 100);
    } else if (activeFunnel === "checkout") {
      result = result.filter((p) => p.order > 80);
    } else if (activeFunnel === "order") {
      result = result.filter((p) => p.order > 100);
    } else if (activeFunnel === "cancel") {
      result = result.filter((p) => p.cancel > 15);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.tagId.toLowerCase().includes(q)
      );
    }

    if (sortOption === "most-viewed") {
      result.sort((a, b) => b.views - a.views);
    } else if (sortOption === "highest-orders") {
      result.sort((a, b) => b.order - a.order);
    } else if (sortOption === "highest-order-value") {
      result.sort((a, b) => b.price * b.order - a.price * a.order);
    } else if (sortOption === "most-carted") {
      result.sort((a, b) => b.addToCart - a.addToCart);
    } else if (sortOption === "most-cancelled") {
      result.sort((a, b) => b.cancel - a.cancel);
    }

    return result;
  }, [activeFunnel, searchQuery, sortOption]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / pageSize));
  const currentSortLabel =
    PRODUCT_SORT_OPTIONS.find((s) => s.id === sortOption)?.label ?? "Sort By";

  // Selection handlers
  const isAllSelected =
    filteredProducts.length > 0 &&
    filteredProducts.every((p) => selectedIds.has(p.id));

  const handleToggleSelectAll = () => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (isAllSelected) {
        filteredProducts.forEach((p) => next.delete(p.id));
      } else {
        filteredProducts.forEach((p) => next.add(p.id));
      }
      return next;
    });
  };

  const handleToggleRow = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  // CSV Export
  const handleExport = () => {
    const headers = [
      "SN",
      "Tag ID",
      "Product Name",
      "Category",
      "Price",
      "View/Full View",
      "Wish List",
      "Add to Cart",
      "Order",
      "Cancel",
    ];
    const rows = filteredProducts.map((p) => [
      p.sn,
      `"${p.tagId}"`,
      `"${p.name.replace(/"/g, '""')}"`,
      `"${p.category}"`,
      p.price,
      `"${p.viewFullView}"`,
      `"${p.wishList}"`,
      p.addToCart,
      p.order,
      p.cancel,
    ]);
    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");
    const encoded = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encoded);
    link.setAttribute("download", `customer-product-analytics-${activeFunnel}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="w-full space-y-3">
      {/* A. Search & Funnel Filter Card */}
      <div className="bg-white rounded-[5px] border border-slate-200 px-4 py-3 space-y-2.5">
        {/* Top Row: Search & Sort */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex-1 max-w-[700px] h-[34px] bg-[#F9FAFB] border border-slate-200 rounded-full px-5 flex items-center justify-between hover:border-[#1877F2]/70 transition-colors focus-within:border-[#1877F2]">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search By Keyword"
              className="w-full bg-transparent outline-hidden text-sm font-medium text-[#4D4D4D] placeholder:text-[#9CA3AF]"
            />
            <Search className="w-[18px] h-[18px] text-[#4D4D4D] shrink-0 ml-2" />
          </div>

          <div ref={sortRef} className="relative w-full sm:w-[250px]">
            <button
              type="button"
              onClick={() => setIsSortOpen((prev) => !prev)}
              className="w-full h-[34px] bg-[#F9FAFB] border border-slate-200 rounded-full px-5 flex items-center justify-between cursor-pointer hover:border-[#1877F2]/70 transition-colors focus-within:border-[#1877F2]"
            >
              <span className="text-sm font-medium text-[#9CA3AF] truncate">
                {sortOption === "most-viewed" ? "Sort By" : currentSortLabel}
              </span>
              <ChevronDown className="w-[18px] h-[18px] text-[#4D4D4D] shrink-0" />
            </button>

            {isSortOpen && (
              <div className="absolute top-[40px] right-0 w-full bg-white border border-slate-200 rounded-[8px] shadow-lg py-1.5 z-30">
                {PRODUCT_SORT_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      setSortOption(opt.id);
                      setIsSortOpen(false);
                    }}
                    className={`w-full text-left px-4 py-2 text-sm font-medium transition-colors ${
                      sortOption === opt.id
                        ? "bg-[#1877F2]/10 text-[#1877F2] font-semibold"
                        : "text-[#4D4D4D] hover:bg-[#F9FAFB]"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Bottom Row: Funnel Stage Sub-Tabs */}
        <div className="bg-[#F9FAFB] rounded-full px-2 py-1.5 flex flex-wrap items-center justify-between gap-2 overflow-x-auto">
          {FUNNEL_FILTER_TABS.map((tab) => {
            const isActive = activeFunnel === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveFunnel(tab.id)}
                className={`h-[32px] min-w-[150px] rounded-full text-sm font-medium transition-colors flex items-center justify-center shrink-0 cursor-pointer border ${
                  isActive
                    ? "bg-[#1877F2] text-white border-[#1877F2] shadow-xs"
                    : "bg-white text-[#4D4D4D] border-slate-200 hover:border-[#1877F2]/70 hover:text-[#1877F2]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* B. Product Analytics Data Table */}
      <div className="w-full overflow-x-auto">
        <div className="w-full min-w-[1200px] border border-slate-200 rounded-[5px] bg-white overflow-hidden divide-y divide-slate-200">
          {/* Table Header Bar */}
          <div className="bg-[#F9FAFB] h-[42px] px-5 flex items-center text-[13px] font-medium text-[#4D4D4D]">
            <div className="w-10">
              <button
                type="button"
                onClick={handleToggleSelectAll}
                className={`w-[24px] h-[25px] rounded-[5px] border border-slate-200 flex items-center justify-center cursor-pointer ${
                  isAllSelected ? "bg-[#1877F2] border-[#1877F2]" : "bg-white"
                }`}
              >
                {isAllSelected && <Check className="w-3.5 h-3.5 text-white stroke-[3]" />}
              </button>
            </div>
            <div className="w-12 font-bold text-[#777777]">SN</div>
            <div className="w-20 font-bold text-[#4D4D4D]">Img</div>
            <div className="flex-1 min-w-[320px] font-bold text-[#4D4D4D]">
              Name (Category + Price + Stock)
            </div>
            <div className="w-32 text-center font-bold text-[#4D4D4D]">
              View / Full View
            </div>
            <div className="w-28 text-center font-bold text-[#4D4D4D]">
              Wish List
            </div>
            <div className="w-28 text-center font-bold text-[#4D4D4D]">
              Add to Cart
            </div>
            <div className="w-24 text-center font-bold text-[#4D4D4D]">
              Order
            </div>
            <div className="w-24 text-center font-bold text-[#4D4D4D]">
              Cancel
            </div>
            <div className="w-20 text-right font-bold text-[#4D4D4D]">
              Action
            </div>
          </div>

          {/* Product Row Cards */}
          <div className="divide-y divide-slate-200">
            {filteredProducts.map((p) => {
              const isSelected = selectedIds.has(p.id);
              return (
                <div
                  key={p.id}
                  className={`px-5 py-2.5 flex items-center gap-3 transition-colors ${
                    isSelected ? "bg-[#F4F8FB]/70" : "bg-white hover:bg-slate-50/60"
                  }`}
                >
                  {/* Row Checkbox */}
                  <div className="w-10">
                    <button
                      type="button"
                      onClick={() => handleToggleRow(p.id)}
                      className={`w-[24px] h-[25px] rounded-[5px] border border-slate-200 flex items-center justify-center cursor-pointer ${
                        isSelected ? "bg-[#1877F2] border-[#1877F2]" : "bg-white"
                      }`}
                    >
                      {isSelected && (
                        <Check className="w-3.5 h-3.5 text-white stroke-[3]" />
                      )}
                    </button>
                  </div>

                  {/* SN Badge */}
                  <div className="w-12">
                    <div className="w-[25px] h-[26px] rounded-[5px] bg-[#F1F4F7] text-[#777777] text-xs font-semibold flex items-center justify-center">
                      {p.sn}
                    </div>
                  </div>

                  {/* Product Thumbnail */}
                  <div className="w-20">
                    <div className="w-[69px] h-[69px] rounded-[4.5px] bg-[#F1F4F7] border border-slate-300 overflow-hidden flex items-center justify-center">
                      <Cpu className="w-7 h-7 text-[#777777]/70" />
                    </div>
                  </div>

                  {/* Name Multi-Line Column */}
                  <div className="flex-1 min-w-[320px] pr-4">
                    <div className="text-[12px] font-semibold text-[#585858] truncate">
                      {p.name}
                    </div>
                    <div className="text-[11px] text-[#585858] truncate">
                      {p.variant}
                    </div>
                    <div className="text-[11px] text-[#585858] truncate">
                      {p.skuCode}
                    </div>
                    <div className="text-[11px] text-[#585858] flex items-center gap-2 truncate">
                      <span>{p.breadcrumb}</span>
                      <span className="font-semibold text-[#585858]">
                        ৳ {p.price.toLocaleString()}
                      </span>
                      <span className="text-[#BFBFBF] line-through">
                        ৳ {p.mrp.toLocaleString()}
                      </span>
                    </div>

                    {/* Bottom Row Sub-Strip */}
                    <div className="mt-1.5 flex items-center gap-4">
                      <span className="text-[12px] font-bold text-[#585858]">
                        {p.tagId}
                      </span>
                      <div className="h-[25px] w-[300px] bg-[#F1F4F7] rounded-full px-4 flex items-center justify-between text-xs">
                        <span className="text-[#585858] font-bold">{p.views}</span>
                        <span className="text-[#BFBFBF] font-semibold">৳</span>
                        <span className="text-[#0059FF] font-bold">{p.activeCount}</span>
                        <span className="text-[#BFBFBF] font-bold">{p.secondaryCount}</span>
                        <Pencil className="w-3.5 h-3.5 text-[#777777] cursor-pointer hover:text-[#1877F2]" />
                      </div>
                    </div>
                  </div>

                  {/* Metrics Columns */}
                  <div className="w-32 text-center text-[15px] font-bold text-[#585858]">
                    {p.viewFullView}
                  </div>
                  <div className="w-28 text-center text-[15px] font-bold text-[#585858]">
                    {p.wishList}
                  </div>
                  <div className="w-28 text-center text-[15px] font-bold text-[#585858]">
                    {p.addToCart}
                  </div>
                  <div className="w-24 text-center text-[15px] font-bold text-[#585858]">
                    {p.order}
                  </div>
                  <div className="w-24 text-center">
                    <span className="text-[15px] font-bold text-[#585858] mr-1.5">
                      {p.cancel}
                    </span>
                    <span className="inline-block bg-[#F1F4F7] text-[11px] font-bold text-[#25D366] rounded-full px-2 py-0.5">
                      {p.conversionRate}
                    </span>
                  </div>

                  {/* Action Column */}
                  <div className="w-20 text-right">
                    <button
                      type="button"
                      className="w-[30px] h-[30px] rounded-full bg-[#F1F4F7] text-[#777777] hover:bg-[#1877F2] hover:text-white transition-colors flex items-center justify-center cursor-pointer ml-auto"
                      title="Inspect Product Funnel"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* C. Summary Totals Footer Card */}
      <CustomerSummaryFooterCard totals={MOCK_CUSTOMER_SUMMARY_TOTALS} />

      {/* D. Pagination & Export Footer Bar */}
      <AnalyticsPaginationFooter
        selectedCount={selectedIds.size}
        pageSize={pageSize}
        onPageSizeChange={setPageSize}
        currentPage={currentPage}
        totalPages={totalPages}
        totalCount={130}
        onPageChange={setCurrentPage}
        onExport={handleExport}
      />
    </div>
  );
};
