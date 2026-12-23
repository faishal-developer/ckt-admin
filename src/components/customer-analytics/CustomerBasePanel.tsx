"use client";

import React, { useState, useMemo, useRef, useEffect } from "react";
import {
  Search,
  ChevronDown,
  Check,
  User,
  Crown,
  History,
  AlertTriangle,
  UserPlus,
  Eye,
} from "lucide-react";
import { CustomerSegmentId } from "@/types/customer-analytics";
import {
  MOCK_CUSTOMER_SEGMENTS,
  MOCK_CUSTOMER_SUMMARY_TOTALS,
} from "@/data/mock-customer-analytics";
import { AnalyticsPaginationFooter } from "./AnalyticsPaginationFooter";
import { CustomerSummaryFooterCard } from "./CustomerSummaryFooterCard";

interface SegmentTab {
  id: CustomerSegmentId;
  label: string;
  count: number;
}

export const CustomerBasePanel: React.FC = () => {
  const [activeSegment, setActiveSegment] = useState<CustomerSegmentId>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOption, setSortOption] = useState<"highest-value" | "most-orders" | "most-views" | "recent">("highest-value");
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set(["cust-1"]));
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

  const segmentTabs: SegmentTab[] = [
    { id: "all", label: "All Customers", count: MOCK_CUSTOMER_SEGMENTS.length },
    { id: "new", label: "New Customers", count: MOCK_CUSTOMER_SEGMENTS.filter((c) => c.segment === "new").length },
    { id: "returning", label: "Returning", count: MOCK_CUSTOMER_SEGMENTS.filter((c) => c.segment === "returning").length },
    { id: "vip", label: "VIP / High Value", count: MOCK_CUSTOMER_SEGMENTS.filter((c) => c.segment === "vip").length },
    { id: "at-risk", label: "At Risk", count: MOCK_CUSTOMER_SEGMENTS.filter((c) => c.segment === "at-risk").length },
  ];

  const filteredCustomers = useMemo(() => {
    let result = [...MOCK_CUSTOMER_SEGMENTS];

    if (activeSegment !== "all") {
      result = result.filter((c) => c.segment === activeSegment);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (c) => c.customerName.toLowerCase().includes(q) || c.phone.includes(q)
      );
    }

    if (sortOption === "highest-value") {
      result.sort((a, b) => b.totalOrderValue - a.totalOrderValue);
    } else if (sortOption === "most-orders") {
      result.sort((a, b) => b.totalOrders - a.totalOrders);
    } else if (sortOption === "most-views") {
      result.sort((a, b) => b.totalViews - a.totalViews);
    }

    return result;
  }, [activeSegment, searchQuery, sortOption]);

  const isAllSelected =
    filteredCustomers.length > 0 &&
    filteredCustomers.every((c) => selectedIds.has(c.id));

  const handleToggleSelectAll = () => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (isAllSelected) {
        filteredCustomers.forEach((c) => next.delete(c.id));
      } else {
        filteredCustomers.forEach((c) => next.add(c.id));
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
    const headers = ["SN", "Name", "Phone", "Segment", "Views", "Wishlist", "Cart", "Orders", "Order Value (৳)", "Cancelled", "Last Active"];
    const rows = filteredCustomers.map((c) => [
      c.sn,
      `"${c.customerName}"`,
      `"${c.phone}"`,
      c.segment,
      c.totalViews,
      c.wishList,
      c.cartItems,
      c.totalOrders,
      c.totalOrderValue,
      c.cancelled,
      `"${c.lastActive}"`,
    ]);
    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `customer_segments_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const getSegmentBadge = (segment: CustomerSegmentId) => {
    switch (segment) {
      case "vip":
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-[4px] bg-[#822DFF]/10 text-[#822DFF] font-bold text-[10px]">
            <Crown className="w-3 h-3" /> VIP
          </span>
        );
      case "returning":
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-[4px] bg-[#25D366]/10 text-[#128C7E] font-bold text-[10px]">
            <History className="w-3 h-3" /> Returning
          </span>
        );
      case "new":
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-[4px] bg-[#1877F2]/10 text-[#1877F2] font-bold text-[10px]">
            <UserPlus className="w-3 h-3" /> New
          </span>
        );
      case "at-risk":
        return (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-[4px] bg-[#FF3300]/10 text-[#FF3300] font-bold text-[10px]">
            <AlertTriangle className="w-3 h-3" /> At Risk
          </span>
        );
      default:
        return null;
    }
  };

  const sortLabels = {
    "highest-value": "Sort: Highest Value",
    "most-orders": "Sort: Most Orders",
    "most-views": "Sort: Most Views",
    recent: "Sort: Recently Active",
  };

  return (
    <div className="w-full space-y-6">
      {/* 1. Segmentation Pills, Search & Sort */}
      <div className="w-full bg-white border border-slate-200 rounded-[5px] px-4 py-3 space-y-2.5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#E2E8F0]">
          <div className="flex flex-wrap items-center gap-2">
            {segmentTabs.map((tab) => {
              const isActive = activeSegment === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveSegment(tab.id)}
                  className={`h-[36px] px-3.5 rounded-[5px] text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                    isActive
                      ? "bg-[#1877F2] text-white shadow-sm"
                      : "bg-[#F1F4F7] text-[#4D4D4D] hover:bg-[#E2EDF4]"
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`px-1.5 py-0.2 rounded-full text-[10px] ${
                      isActive ? "bg-white/20 text-white" : "bg-white text-[#808080]"
                    }`}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative" ref={sortRef}>
            <button
              type="button"
              onClick={() => setIsSortOpen(!isSortOpen)}
              className="h-[36px] px-3.5 bg-white border border-slate-200 rounded-[5px] flex items-center gap-2 text-xs font-medium text-[#4D4D4D] hover:bg-[#F9FAFB] cursor-pointer"
            >
              <span>{sortLabels[sortOption]}</span>
              <ChevronDown className="w-3.5 h-3.5 text-[#808080]" />
            </button>
            {isSortOpen && (
              <div className="absolute right-0 top-[42px] w-[190px] bg-white border border-slate-200 rounded-[5px] shadow-lg py-1 z-30">
                {Object.entries(sortLabels).map(([key, label]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => {
                      setSortOption(key as typeof sortOption);
                      setIsSortOpen(false);
                    }}
                    className={`w-full text-left px-3.5 py-1.5 text-xs font-semibold cursor-pointer flex items-center justify-between ${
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

        <div className="relative w-full">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#808080]" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by customer name, phone number, or segment..."
            className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-[5px] text-sm text-[#4D4D4D] placeholder-[#9CA3AF] focus:outline-none focus:border-[#1877F2]"
          />
        </div>
      </div>

      {/* 2. Customer Performance Table */}
      <div className="w-full divide-y divide-slate-200 border border-slate-200 rounded-[5px] overflow-hidden bg-white">
        {/* Table Header */}
        <div className="w-full bg-[#F9FAFB] bg-[#F9FAFB] px-4 py-3 flex items-center text-xs font-bold text-[#4D4D4D] shadow-sm select-none">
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
          <div className="flex-1 min-w-[220px] pl-2">Customer & Segment</div>
          <div className="w-[90px] text-center">Views</div>
          <div className="w-[90px] text-center">Wishlist</div>
          <div className="w-[90px] text-center">Cart</div>
          <div className="w-[90px] text-center">Orders</div>
          <div className="w-[130px] text-right pr-4">Total Value (৳)</div>
          <div className="w-[80px] text-center">Cancelled</div>
          <div className="w-[110px] text-center">Last Active</div>
          <div className="w-[60px] text-center">Action</div>
        </div>

        {/* Customer Rows */}
        <div className="divide-y divide-slate-200">
          {filteredCustomers.map((cust) => {
            const isSelected = selectedIds.has(cust.id);
            return (
              <div
                key={cust.id}
                className={`w-full px-4 py-3 flex items-center text-xs text-[#4D4D4D] transition-colors ${
                  isSelected ? "bg-[#F4F8FB]/70" : "bg-white hover:bg-slate-50/60"
                }`}
              >
                <div className="w-[40px] flex items-center justify-center">
                  <button
                    type="button"
                    onClick={() => handleToggleRow(cust.id)}
                    className={`w-4 h-4 rounded border flex items-center justify-center cursor-pointer transition-colors ${
                      isSelected ? "bg-[#1877F2] border-[#1877F2] text-white" : "border-slate-200 bg-white"
                    }`}
                  >
                    {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                  </button>
                </div>

                <div className="w-[50px] text-center font-bold text-[#808080]">{cust.sn}</div>

                <div className="flex-1 min-w-[220px] pl-2 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#1877F2]/10 text-[#1877F2] flex items-center justify-center shrink-0">
                    <User className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-sm text-[#4D4D4D]">{cust.customerName}</h4>
                      {getSegmentBadge(cust.segment)}
                    </div>
                    <span className="text-[11px] text-[#808080]">{cust.phone}</span>
                  </div>
                </div>

                <div className="w-[90px] text-center font-semibold text-[#4D4D4D]">{cust.totalViews}</div>
                <div className="w-[90px] text-center font-semibold text-[#4D4D4D]">{cust.wishList}</div>
                <div className="w-[90px] text-center font-semibold text-[#4D4D4D]">{cust.cartItems}</div>
                <div className="w-[90px] text-center font-bold text-[#1877F2]">{cust.totalOrders}</div>

                <div className="w-[130px] text-right pr-4 font-bold text-[#4D4D4D]">
                  ৳ {cust.totalOrderValue.toLocaleString()}
                </div>

                <div className="w-[80px] text-center font-semibold text-[#FF3300]">{cust.cancelled}</div>

                <div className="w-[110px] text-center font-medium text-[#808080]">{cust.lastActive}</div>

                <div className="w-[60px] flex items-center justify-center">
                  <button
                    type="button"
                    title="View Customer Profile"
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

      {/* 3. Summary Footer Card */}
      <CustomerSummaryFooterCard totals={MOCK_CUSTOMER_SUMMARY_TOTALS} />

      {/* 4. Pagination Footer */}
      <AnalyticsPaginationFooter
        selectedCount={selectedIds.size}
        pageSize={pageSize}
        onPageSizeChange={setPageSize}
        currentPage={currentPage}
        totalPages={1}
        totalCount={filteredCustomers.length}
        totalCountLabel={`Total : ${filteredCustomers.length} Customers`}
        onPageChange={setCurrentPage}
        onExport={handleExport}
      />
    </div>
  );
};
