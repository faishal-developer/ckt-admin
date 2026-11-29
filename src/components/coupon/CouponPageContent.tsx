"use client";

import React, { useState, useMemo, useRef, useEffect } from "react";
import { Search, ChevronDown } from "lucide-react";
import {
  CouponTabType,
  CouponSortOption,
  CouponAggregateMetrics,
} from "./types";
import {
  INITIAL_COUPON_METRICS,
  MOCK_COUPON_CARDS,
  MOCK_USAGE_DETAILS,
  MOCK_SUMMARY_ROWS,
} from "./mockData";
import { CouponDetailsTab } from "./CouponDetailsTab";
import { CouponSummaryTab } from "./CouponSummaryTab";

const SORT_OPTIONS: Array<{ label: string; value: CouponSortOption }> = [
  { label: "Highest Usage", value: "highest-usage" },
  { label: "Lowest Usage", value: "lowest-usage" },
  { label: "Discount Value", value: "discount-value" },
  { label: "Redemption Count", value: "redemption-count" },
];

export const CouponPageContent: React.FC = () => {
  const [activeTab, setActiveTab] = useState<CouponTabType>("details");
  const [selectedCouponCode, setSelectedCouponCode] = useState<string | null>(
    "#Circuit Point BD"
  );
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedSort, setSelectedSort] = useState<CouponSortOption>("highest-usage");
  const [isSortOpen, setIsSortOpen] = useState(false);
  const sortRef = useRef<HTMLDivElement>(null);

  // Row selection states
  const [selectedDetailsRowIds, setSelectedDetailsRowIds] = useState<Set<string>>(
    new Set()
  );
  const [selectedSummaryRowIds, setSelectedSummaryRowIds] = useState<Set<string>>(
    new Set()
  );

  // Close sort dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (sortRef.current && !sortRef.current.contains(event.target as Node)) {
        setIsSortOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Filtered and sorted details rows
  const filteredDetailsRows = useMemo(() => {
    let result = [...MOCK_USAGE_DETAILS];

    // Filter by selected coupon card in the top grid
    if (selectedCouponCode) {
      result = result.filter(
        (r) => r.couponCode.toLowerCase() === selectedCouponCode.toLowerCase()
      );
    }

    // Filter by search query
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

    // Sort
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

    // Filter by search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (r) =>
          r.code.toLowerCase().includes(q) ||
          r.title.toLowerCase().includes(q) ||
          (r.subtitle && r.subtitle.toLowerCase().includes(q))
      );
    }

    // Sort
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

  // Dynamic metrics calculation based on row selection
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

  // Toggle handlers for details rows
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

  // Toggle handlers for summary rows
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

  // Action Drill-Down from Summary to Details
  const handleDrillDownToDetails = (couponCode: string) => {
    setSelectedCouponCode(couponCode);
    setActiveTab("details");
  };

  const currentSortLabel =
    SORT_OPTIONS.find((opt) => opt.value === selectedSort)?.label || "Short By";

  return (
    <div className="w-full min-h-screen bg-white py-6 px-4 md:px-8">
      {/* Top Filter & Control Card (1080px) */}
      <div className="w-full max-w-[1080px] mx-auto min-h-[155px] rounded-[5px] bg-white border border-[#9CA3AF] p-[10px] shadow-xs mb-6">
        {/* Search & Sort Controls */}
        <div className="px-[10px] pt-[10px] flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Keyword Search Pill */}
          <div className="w-full md:w-[700px] h-[40px] rounded-full bg-[#F9FAFB] border border-[#9CA3AF] px-4 flex items-center justify-between focus-within:border-[#1877F2] transition-colors">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search By Keyword"
              className="w-full bg-transparent outline-none text-[13px] text-[#4D4D4D] placeholder:text-[#9CA3AF]"
            />
            <Search size={16} className="text-[#4D4D4D] shrink-0 ml-2" />
          </div>

          {/* Sort Dropdown Pill */}
          <div className="relative w-full md:w-[250px]" ref={sortRef}>
            <button
              type="button"
              onClick={() => setIsSortOpen((prev) => !prev)}
              className="w-full h-[40px] rounded-full bg-[#F9FAFB] border border-[#9CA3AF] px-5 flex items-center justify-between cursor-pointer hover:border-[#1877F2] transition-colors"
            >
              <span className="text-[13px] text-[#4D4D4D] font-medium truncate">
                {currentSortLabel}
              </span>
              <ChevronDown
                size={16}
                className={`text-[#4D4D4D] transition-transform duration-200 ${
                  isSortOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {isSortOpen && (
              <div className="absolute right-0 mt-1 w-full bg-white border border-[#9CA3AF] rounded-[8px] shadow-lg py-1 z-30">
                {SORT_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => {
                      setSelectedSort(opt.value);
                      setIsSortOpen(false);
                    }}
                    className={`w-full text-left px-4 py-2 text-[13px] transition-colors cursor-pointer ${
                      selectedSort === opt.value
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

        {/* View Switcher Sub-Bar (1060px) */}
        <div className="mt-[20px] w-full max-w-[1060px] mx-auto min-h-[65px] rounded-full bg-[#F9FAFB] px-4 md:px-[61px] flex items-center justify-center gap-6 py-2">
          {/* Details Tab Pill */}
          <button
            type="button"
            onClick={() => setActiveTab("details")}
            className={`w-full md:w-[249.5px] h-[44.5px] rounded-full text-[14px] font-semibold flex items-center justify-center transition-all cursor-pointer ${
              activeTab === "details"
                ? "bg-[#1877F2] border-[0.5px] border-[#4D4D4D] text-white shadow-xs"
                : "bg-white border-[0.5px] border-[#9CA3AF] text-[#4D4D4D] hover:border-[#1877F2]"
            }`}
          >
            Details
          </button>

          {/* Summary Tab Pill */}
          <button
            type="button"
            onClick={() => setActiveTab("summary")}
            className={`w-full md:w-[249.5px] h-[44.5px] rounded-full text-[14px] font-semibold flex items-center justify-center transition-all cursor-pointer ${
              activeTab === "summary"
                ? "bg-[#1877F2] border-[0.5px] border-[#4D4D4D] text-white shadow-xs"
                : "bg-white border-[0.5px] border-[#9CA3AF] text-[#4D4D4D] hover:border-[#1877F2]"
            }`}
          >
            Summary
          </button>
        </div>
      </div>

      {/* Tab Views */}
      {activeTab === "details" ? (
        <CouponDetailsTab
          cards={MOCK_COUPON_CARDS}
          rows={filteredDetailsRows}
          selectedCouponCode={selectedCouponCode}
          onSelectCouponCode={setSelectedCouponCode}
          selectedRowIds={selectedDetailsRowIds}
          onToggleRow={handleToggleDetailsRow}
          onToggleAll={handleToggleAllDetails}
          summaryMetrics={currentMetrics}
        />
      ) : (
        <CouponSummaryTab
          rows={filteredSummaryRows}
          selectedRowIds={selectedSummaryRowIds}
          onToggleRow={handleToggleSummaryRow}
          onToggleAll={handleToggleAllSummary}
          onDrillDown={handleDrillDownToDetails}
          summaryMetrics={currentMetrics}
        />
      )}
    </div>
  );
};
