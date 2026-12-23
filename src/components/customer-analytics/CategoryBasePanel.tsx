"use client";

import React, { useState, useMemo, useRef, useEffect } from "react";
import {
  Search,
  ChevronDown,
  Check,
  FolderTree,
  ArrowUpRight,
  ArrowDownRight,
  Eye,
} from "lucide-react";
import {
  MOCK_CUSTOMER_CATEGORIES,
  MOCK_CUSTOMER_SUMMARY_TOTALS,
} from "@/data/mock-customer-analytics";
import { AnalyticsPaginationFooter } from "./AnalyticsPaginationFooter";
import { CustomerSummaryFooterCard } from "./CustomerSummaryFooterCard";

export const CategoryBasePanel: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOption, setSortOption] = useState<"most-viewed" | "highest-orders" | "highest-value" | "most-products">("most-viewed");
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set(["cat-1"]));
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

  const filteredCategories = useMemo(() => {
    let result = [...MOCK_CUSTOMER_CATEGORIES];

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter((c) => c.categoryName.toLowerCase().includes(q));
    }

    if (sortOption === "most-viewed") {
      result.sort((a, b) => parseInt(b.viewFullView) - parseInt(a.viewFullView));
    } else if (sortOption === "highest-orders") {
      result.sort((a, b) => b.order - a.order);
    } else if (sortOption === "highest-value") {
      result.sort((a, b) => b.orderValue - a.orderValue);
    } else if (sortOption === "most-products") {
      result.sort((a, b) => b.productsCount - a.productsCount);
    }

    return result;
  }, [searchQuery, sortOption]);

  const isAllSelected =
    filteredCategories.length > 0 &&
    filteredCategories.every((c) => selectedIds.has(c.id));

  const handleToggleSelectAll = () => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (isAllSelected) {
        filteredCategories.forEach((c) => next.delete(c.id));
      } else {
        filteredCategories.forEach((c) => next.add(c.id));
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

  const handleExport = () => {
    const headers = ["SN", "Category Name", "Products", "View/Full View", "Wish List", "Add to Cart", "Order", "Order Value (৳)", "Cancel", "Conversion"];
    const rows = filteredCategories.map((c) => [
      c.sn,
      `"${c.categoryName}"`,
      c.productsCount,
      `"${c.viewFullView}"`,
      `"${c.wishList}"`,
      c.addToCart,
      c.order,
      c.orderValue,
      c.cancel,
      `"${c.conversionRate}"`,
    ]);
    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `customer_category_analytics_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const sortLabels = {
    "most-viewed": "Sort: Most Viewed",
    "highest-orders": "Sort: Highest Orders",
    "highest-value": "Sort: Highest Value",
    "most-products": "Sort: Most Products",
  };

  return (
    <div className="w-full space-y-6">
      {/* 1. Search & Filter Bar */}
      <div className="w-full bg-white border border-slate-200 rounded-[10px] p-4 flex flex-wrap items-center justify-between gap-4 shadow-sm">
        <div className="relative flex-1 min-w-[280px]">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#808080]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search category name..."
            className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-[5px] text-sm text-[#4D4D4D] placeholder-[#9CA3AF] focus:outline-none focus:border-[#1877F2]"
          />
        </div>

        <div className="relative" ref={sortRef}>
          <button
            type="button"
            onClick={() => setIsSortOpen(!isSortOpen)}
            className="h-[40px] px-4 bg-white border border-slate-200 rounded-[5px] flex items-center gap-2 text-sm font-medium text-[#4D4D4D] hover:bg-[#F9FAFB] cursor-pointer"
          >
            <span>{sortLabels[sortOption]}</span>
            <ChevronDown className="w-4 h-4 text-[#808080]" />
          </button>
          {isSortOpen && (
            <div className="absolute right-0 top-[46px] w-[200px] bg-white border border-slate-200 rounded-[5px] shadow-lg py-1 z-30">
              {Object.entries(sortLabels).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => {
                    setSortOption(key as typeof sortOption);
                    setIsSortOpen(false);
                  }}
                  className={`w-full text-left px-4 py-2 text-xs font-semibold cursor-pointer flex items-center justify-between ${
                    sortOption === key ? "text-[#1877F2] bg-[#F1F4F7]" : "text-[#4D4D4D] hover:bg-[#F9FAFB]"
                  }`}
                >
                  <span>{label}</span>
                  {sortOption === key && <Check className="w-3.5 h-3.5 text-[#1877F2]" />}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* 2. Category Performance Table */}
      <div className="w-full overflow-x-auto">
        <div className="w-full min-w-[1080px] border border-slate-200 rounded-[5px] bg-white overflow-hidden divide-y divide-slate-200">
          {/* Table Header */}
          <div className="w-full bg-[#F9FAFB] px-4 py-3 flex items-center text-xs font-bold text-[#4D4D4D] select-none">
          <div className="w-[40px] flex items-center justify-center">
            <button
              type="button"
              onClick={handleToggleSelectAll}
              className={`w-4 h-4 rounded border flex items-center justify-center cursor-pointer transition-colors ${
                isAllSelected ? "bg-[#1877F2] border-[#1877F2] text-white" : "border-slate-200 bg-white"
              }`}
            >
              {isAllSelected && <Check className="w-3 h-3 stroke-[3]" />}
            </button>
          </div>
          <div className="w-[50px] text-center">SN</div>
          <div className="flex-1 min-w-[200px] pl-2">Category Name & Inventory</div>
          <div className="w-[120px] text-center">View / Full View</div>
          <div className="w-[100px] text-center">Add to Wish</div>
          <div className="w-[90px] text-center">Total Cart</div>
          <div className="w-[90px] text-center">Total Order</div>
          <div className="w-[130px] text-right pr-4">Order Value (৳)</div>
          <div className="w-[80px] text-center">Cancel</div>
          <div className="w-[110px] text-center">Conv. Rate</div>
          <div className="w-[60px] text-center">Action</div>
        </div>

        {/* Category Rows */}
        <div className="divide-y divide-slate-200">
          {filteredCategories.map((cat) => {
            const isSelected = selectedIds.has(cat.id);
            return (
              <div
                key={cat.id}
                className={`w-full px-4 py-3 flex items-center text-xs text-[#4D4D4D] transition-colors ${
                  isSelected ? "bg-[#F4F8FB]/70" : "bg-white hover:bg-slate-50/60"
                }`}
              >
                <div className="w-[40px] flex items-center justify-center">
                  <button
                    type="button"
                    onClick={() => handleToggleRow(cat.id)}
                    className={`w-4 h-4 rounded border flex items-center justify-center cursor-pointer transition-colors ${
                      isSelected ? "bg-[#1877F2] border-[#1877F2] text-white" : "border-slate-200 bg-white"
                    }`}
                  >
                    {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                  </button>
                </div>

                <div className="w-[50px] text-center font-bold text-[#808080]">{cat.sn}</div>

                <div className="flex-1 min-w-[200px] pl-2 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-[8px] bg-[#F1F4F7] flex items-center justify-center text-[#1877F2] shrink-0">
                    <FolderTree className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-[#4D4D4D]">{cat.categoryName}</h4>
                    <span className="text-[11px] text-[#808080]">{cat.productsCount} Active Products in Catalog</span>
                  </div>
                </div>

                <div className="w-[120px] text-center font-semibold text-[#4D4D4D]">{cat.viewFullView}</div>
                <div className="w-[100px] text-center font-semibold text-[#4D4D4D]">{cat.wishList}</div>
                <div className="w-[90px] text-center font-semibold text-[#4D4D4D]">{cat.addToCart}</div>
                <div className="w-[90px] text-center font-bold text-[#1877F2]">{cat.order}</div>

                <div className="w-[130px] text-right pr-4 font-bold text-[#4D4D4D]">
                  ৳ {cat.orderValue.toLocaleString()}
                </div>

                <div className="w-[80px] text-center font-semibold text-[#FF3300]">{cat.cancel}</div>

                <div className="w-[110px] flex items-center justify-center">
                  <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[5px] bg-[#F1F4F7] text-xs font-bold text-[#4D4D4D]">
                    <span>{cat.conversionRate}</span>
                    {cat.isPositiveTrend ? (
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#25D366]" />
                    ) : (
                      <ArrowDownRight className="w-3.5 h-3.5 text-[#FF3300]" />
                    )}
                  </div>
                </div>

                <div className="w-[60px] flex items-center justify-center">
                  <button
                    type="button"
                    title="View Category Details"
                    className="p-1.5 rounded-[5px] text-[#808080] hover:text-[#1877F2] hover:bg-[#F1F4F7] cursor-pointer transition-colors"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      </div>

      {/* 3. Summary Footer Card */}
      <CustomerSummaryFooterCard totals={MOCK_CUSTOMER_SUMMARY_TOTALS} />

      {/* 4. Pagination Footer */}
      <AnalyticsPaginationFooter
        selectedCount={selectedIds.size}
        pageSize={pageSize}
        onPageSizeChange={setPageSize}
        currentPage={currentPage}
        totalPages={1}
        totalCount={filteredCategories.length}
        totalCountLabel={`Total : ${filteredCategories.length} Categories`}
        onPageChange={setCurrentPage}
        onExport={handleExport}
      />
    </div>
  );
};
