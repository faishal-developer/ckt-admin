"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  Search,
  ChevronDown,
  Check,
  UserCheck,
  UserX,
  Bell,
  Phone,
  Mail,
  Smartphone,
  Laptop,
  Copy,
  X,
  Send,
  CheckCircle2,
} from "lucide-react";
import { ProductAnalyticsPagination } from "./ProductAnalyticsPagination";

type VisitorSubTabId =
  | "all-visitor"
  | "logged-in"
  | "guest"
  | "high-intent"
  | "cart-abandoned";

type VisitorSortId =
  | "latest"
  | "view-desc"
  | "cart-desc"
  | "order-desc";

interface VisitorAnalyticsRow {
  id: string;
  sn: number;
  isLoggedIn: boolean;
  trackingId: string; // User ID if logged in, auto-generated unique Guest Tracking ID if not
  name: string;
  phone?: string;
  email?: string;
  device: "Mobile" | "Laptop";
  browser: string;
  topViewedProduct: string;
  viewCount: number;
  fullViewCount: number;
  avgEngageSec: number;
  wishCount: number;
  cartCount: number;
  orderCount: number;
  lastActive: string;
  location: string;
}

const VISITOR_SUB_TABS: Array<{ id: VisitorSubTabId; label: string }> = [
  { id: "all-visitor", label: "All Visitors" },
  { id: "logged-in", label: "Logged In" },
  { id: "guest", label: "Guest (Tracked ID)" },
  { id: "high-intent", label: "High Intent" },
  { id: "cart-abandoned", label: "Cart Abandoned" },
];

const VISITOR_SORT_OPTIONS: Array<{ id: VisitorSortId; label: string }> = [
  { id: "latest", label: "Latest Active" },
  { id: "view-desc", label: "Highest Views" },
  { id: "cart-desc", label: "Most Cart Items" },
  { id: "order-desc", label: "Most Orders" },
];

const MOCK_VISITOR_ROWS: VisitorAnalyticsRow[] = [
  {
    id: "vis-1",
    sn: 1,
    isLoggedIn: true,
    trackingId: "USR-9021",
    name: "Md. Tanvir Hasan",
    phone: "01712-345678",
    email: "tanvir.hasan@gmail.com",
    device: "Mobile",
    browser: "Chrome Android",
    topViewedProduct: "Arduino Uno R3 DIP Microcontroller",
    viewCount: 38,
    fullViewCount: 24,
    avgEngageSec: 165,
    wishCount: 6,
    cartCount: 4,
    orderCount: 2,
    lastActive: "2 mins ago",
    location: "Dhaka City",
  },
  {
    id: "vis-2",
    sn: 2,
    isLoggedIn: false,
    trackingId: "GST-8F4A92KD",
    name: "Guest Visitor",
    device: "Mobile",
    browser: "Chrome Android",
    topViewedProduct: "ESP32-CAM WiFi Bluetooth Module",
    viewCount: 22,
    fullViewCount: 15,
    avgEngageSec: 132,
    wishCount: 3,
    cartCount: 2,
    orderCount: 0,
    lastActive: "6 mins ago",
    location: "Chattogram",
  },
  {
    id: "vis-3",
    sn: 3,
    isLoggedIn: true,
    trackingId: "USR-9024",
    name: "Nusrat Jahan",
    phone: "01819-224466",
    email: "nusrat.jahan@yahoo.com",
    device: "Laptop",
    browser: "Edge Windows",
    topViewedProduct: "Tower Pro SG90 Micro Servo 9g",
    viewCount: 45,
    fullViewCount: 31,
    avgEngageSec: 210,
    wishCount: 8,
    cartCount: 5,
    orderCount: 3,
    lastActive: "14 mins ago",
    location: "Dhaka City",
  },
  {
    id: "vis-4",
    sn: 4,
    isLoggedIn: false,
    trackingId: "GST-7G4FEE95",
    name: "Guest Visitor",
    device: "Laptop",
    browser: "Firefox Desktop",
    topViewedProduct: "L298N Dual H-Bridge Motor Driver",
    viewCount: 19,
    fullViewCount: 11,
    avgEngageSec: 98,
    wishCount: 2,
    cartCount: 3,
    orderCount: 0,
    lastActive: "28 mins ago",
    location: "Rajshahi",
  },
  {
    id: "vis-5",
    sn: 5,
    isLoggedIn: true,
    trackingId: "USR-9032",
    name: "Farhan Ahmed",
    phone: "01911-887766",
    email: "farhan.dev@outlook.com",
    device: "Mobile",
    browser: "Safari iOS",
    topViewedProduct: "Raspberry Pi 5 8GB RAM",
    viewCount: 51,
    fullViewCount: 36,
    avgEngageSec: 245,
    wishCount: 9,
    cartCount: 1,
    orderCount: 1,
    lastActive: "41 mins ago",
    location: "Sylhet",
  },
  {
    id: "vis-6",
    sn: 6,
    isLoggedIn: false,
    trackingId: "GST-3C8M99LA",
    name: "Guest Visitor",
    device: "Mobile",
    browser: "Samsung Internet",
    topViewedProduct: "LiPo Battery 3S 2200mAh 30C",
    viewCount: 14,
    fullViewCount: 8,
    avgEngageSec: 74,
    wishCount: 1,
    cartCount: 2,
    orderCount: 0,
    lastActive: "1 hr ago",
    location: "Khulna",
  },
  {
    id: "vis-7",
    sn: 7,
    isLoggedIn: true,
    trackingId: "USR-9045",
    name: "Shakil Chowdhury",
    phone: "01678-112233",
    email: "shakil.c@gmail.com",
    device: "Laptop",
    browser: "Chrome Windows",
    topViewedProduct: "HC-SR04 Ultrasonic Distance Sensor",
    viewCount: 29,
    fullViewCount: 18,
    avgEngageSec: 152,
    wishCount: 4,
    cartCount: 0,
    orderCount: 1,
    lastActive: "2 hrs ago",
    location: "Dhaka City",
  },
  {
    id: "vis-8",
    sn: 8,
    isLoggedIn: false,
    trackingId: "GST-9K2B14XP",
    name: "Guest Visitor",
    device: "Laptop",
    browser: "Chrome macOS",
    topViewedProduct: "STM32F401 Black Pill Dev Board",
    viewCount: 33,
    fullViewCount: 21,
    avgEngageSec: 188,
    wishCount: 5,
    cartCount: 0,
    orderCount: 0,
    lastActive: "3 hrs ago",
    location: "Gazipur",
  },
];

export const VisitorBaseTab: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeSubTab, setActiveSubTab] =
    useState<VisitorSubTabId>("all-visitor");
  const [sortOption, setSortOption] = useState<VisitorSortId>("latest");
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [notifyTarget, setNotifyTarget] = useState<VisitorAnalyticsRow | null>(
    null
  );
  const [notifyChannel, setNotifyChannel] = useState<
    "in-app" | "push" | "sms" | "email"
  >("in-app");
  const [notifyMessage, setNotifyMessage] = useState("");
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setIsSortOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleCopyTrackingId = (trackingId: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(trackingId).catch(() => {});
    }
    setCopiedId(trackingId);
    setTimeout(() => setCopiedId(null), 1500);
  };

  const openNotifyModal = (visitor: VisitorAnalyticsRow) => {
    setNotifyTarget(visitor);
    setNotifyChannel(visitor.isLoggedIn ? "sms" : "in-app");
    setNotifyMessage(
      visitor.cartCount > 0 && visitor.orderCount === 0
        ? `Hi! Items like "${visitor.topViewedProduct}" are waiting in your cart. Complete your order today for fast delivery.`
        : `Check out special offers on "${visitor.topViewedProduct}" and related components!`
    );
  };

  const handleSendNotification = (e: React.FormEvent) => {
    e.preventDefault();
    if (!notifyTarget || !notifyMessage.trim()) return;
    showToast(
      `Notification queued via ${notifyChannel.toUpperCase()} for ${
        notifyTarget.isLoggedIn
          ? notifyTarget.name
          : `Guest (${notifyTarget.trackingId})`
      }`
    );
    setNotifyTarget(null);
    setNotifyMessage("");
  };

  const query = searchQuery.toLowerCase().trim();

  const filteredVisitors = MOCK_VISITOR_ROWS.filter((v) => {
    if (!query) return true;
    return (
      v.name.toLowerCase().includes(query) ||
      v.trackingId.toLowerCase().includes(query) ||
      (v.phone?.toLowerCase().includes(query) ?? false) ||
      (v.email?.toLowerCase().includes(query) ?? false) ||
      v.topViewedProduct.toLowerCase().includes(query) ||
      v.location.toLowerCase().includes(query)
    );
  }).filter((v) => {
    if (activeSubTab === "logged-in") return v.isLoggedIn;
    if (activeSubTab === "guest") return !v.isLoggedIn;
    if (activeSubTab === "high-intent") return v.fullViewCount >= 20 || v.wishCount >= 4;
    if (activeSubTab === "cart-abandoned") return v.cartCount > 0 && v.orderCount === 0;
    return true;
  });

  const sortedVisitors = [...filteredVisitors].sort((a, b) => {
    switch (sortOption) {
      case "view-desc":
        return b.viewCount - a.viewCount;
      case "cart-desc":
        return b.cartCount - a.cartCount;
      case "order-desc":
        return b.orderCount - a.orderCount;
      default:
        return a.sn - b.sn;
    }
  });

  const totalRecords = sortedVisitors.length;
  const totalPages = Math.max(1, Math.ceil(totalRecords / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedVisitors = sortedVisitors.slice(
    (safePage - 1) * pageSize,
    safePage * pageSize
  );

  const isAllSelected =
    paginatedVisitors.length > 0 &&
    paginatedVisitors.every((v) => selectedIds.has(v.id));

  const handleToggleSelectAll = () => {
    if (isAllSelected) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(paginatedVisitors.map((v) => v.id)));
    }
  };

  const handleToggleSelectRow = (id: string) => {
    const next = new Set(selectedIds);
    if (next.has(id)) {
      next.delete(id);
    } else {
      next.add(id);
    }
    setSelectedIds(next);
  };

  const totals = sortedVisitors.reduce(
    (acc, v) => {
      acc.total += 1;
      if (v.isLoggedIn) acc.loggedIn += 1;
      else acc.guest += 1;
      acc.views += v.viewCount;
      acc.carts += v.cartCount;
      acc.orders += v.orderCount;
      return acc;
    },
    { total: 0, loggedIn: 0, guest: 0, views: 0, carts: 0, orders: 0 }
  );

  const handleExport = () => {
    const headers = [
      "SN",
      "Type",
      "Tracking ID",
      "Name",
      "Phone",
      "Email",
      "Device",
      "Top Viewed Product",
      "Views",
      "Full Views",
      "Wish",
      "Cart",
      "Orders",
      "Last Active",
    ];
    const csvRows = [
      headers.join(","),
      ...sortedVisitors.map((v) =>
        [
          v.sn,
          v.isLoggedIn ? "Logged In" : "Guest",
          v.trackingId,
          `"${v.name}"`,
          v.phone ?? "",
          v.email ?? "",
          v.device,
          `"${v.topViewedProduct}"`,
          v.viewCount,
          v.fullViewCount,
          v.wishCount,
          v.cartCount,
          v.orderCount,
          `"${v.lastActive}"`,
        ].join(",")
      ),
    ];
    const blob = new Blob([csvRows.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "visitor-analytics-tracked.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const currentSortLabel =
    VISITOR_SORT_OPTIONS.find((opt) => opt.id === sortOption)?.label ??
    "Sort By";

  return (
    <div className="w-full space-y-2.5">
      {/* Feedback Toast */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 bg-[#0C3B79] text-white text-xs font-semibold px-4 py-2.5 rounded-[6px] shadow-lg flex items-center gap-2">
          <CheckCircle2 className="size-4 text-[#25D366] shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Section A: Compact Filter & Search Control Card */}
      <div className="w-full mx-auto bg-white border border-slate-200 rounded-[5px] px-4 py-3 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Search Input */}
          <div className="w-full max-w-[700px] h-[34px] rounded-full bg-[#F9FAFB] border border-slate-200 px-4 flex items-center justify-between hover:border-[#1877F2]/70 transition-colors focus-within:border-[#1877F2]">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search by Name, Tracking ID (GST- / USR-), Phone, Email or Product"
              className="w-full bg-transparent border-none outline-hidden text-sm font-medium text-[#4D4D4D] placeholder:text-[#9CA3AF]"
            />
            <Search className="w-[18px] h-[18px] text-[#4D4D4D] shrink-0 ml-2" />
          </div>

          {/* Sort Dropdown */}
          <div ref={dropdownRef} className="relative w-full sm:w-[250px]">
            <button
              type="button"
              onClick={() => setIsSortOpen((prev) => !prev)}
              className="w-full h-[34px] rounded-full bg-[#F9FAFB] border border-slate-200 px-5 flex items-center justify-between cursor-pointer hover:border-[#1877F2]/70 transition-colors focus-within:border-[#1877F2]"
            >
              <span className="text-sm font-medium text-[#9CA3AF] truncate">
                {sortOption === "latest" ? "Sort By" : `Sort: ${currentSortLabel}`}
              </span>
              <ChevronDown className="w-[18px] h-[18px] text-[#4D4D4D] shrink-0" />
            </button>

            {isSortOpen && (
              <div className="absolute top-[40px] right-0 w-full bg-white border border-slate-200 rounded-[8px] shadow-lg py-1.5 z-30">
                {VISITOR_SORT_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      setSortOption(opt.id);
                      setIsSortOpen(false);
                    }}
                    className={`w-full text-left px-4 py-2 text-sm font-medium transition-colors cursor-pointer ${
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

        {/* Sub-Tab Pill Bar */}
        <div className="w-full h-[46px] rounded-full bg-[#F9FAFB] px-2.5 flex items-center justify-between gap-2.5 overflow-x-auto scrollbar-none">
          {VISITOR_SUB_TABS.map((tab) => {
            const isActive = activeSubTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveSubTab(tab.id);
                  setCurrentPage(1);
                }}
                className={`min-w-[140px] h-[32px] px-3 rounded-full text-sm font-semibold whitespace-nowrap transition-colors flex items-center justify-center shrink-0 cursor-pointer border ${
                  isActive
                    ? "bg-[#1877F2] text-white border-[#1877F2]"
                    : "bg-white text-[#4D4D4D] border-slate-200 hover:border-[#1877F2]/70 hover:text-[#1877F2]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Info Banner explaining guest unique tracking ID */}
      <div className="w-full mx-auto px-4 py-2 rounded-[5px] bg-[#F0F7FF] border border-[#1877F2]/20 text-xs text-[#0C3B79] flex flex-wrap items-center justify-between gap-2">
        <span>
          <strong>Guest Tracking Active:</strong> Visitors who are not logged in
          automatically receive a unique tracking ID (e.g.{" "}
          <code className="px-1.5 py-0.5 rounded bg-white border border-slate-200 font-mono text-[11px] font-semibold">
            GST-XXXXXXXX
          </code>
          ) so their product views and cart intent remain traceable for
          in-app/browser notifications.
        </span>
        {selectedIds.size > 0 && (
          <button
            type="button"
            onClick={() => {
              showToast(
                `Bulk notification queued for ${selectedIds.size} selected visitor(s).`
              );
              setSelectedIds(new Set());
            }}
            className="h-7 px-3 rounded-full bg-[#1877F2] hover:bg-[#1565D8] text-white text-[11px] font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Bell className="size-3" />
            <span>Notify Selected ({selectedIds.size})</span>
          </button>
        )}
      </div>

      {/* Section B: Flush Visitor Table */}
      <div className="w-full mx-auto overflow-x-auto">
        <div className="min-w-[1060px] w-full border border-slate-200 rounded-[5px] divide-y divide-slate-200 bg-white overflow-hidden">
          {/* Header */}
          <div className="h-[42px] bg-[#F9FAFB] px-4 grid grid-cols-[68px_minmax(190px,1.2fr)_minmax(175px,1fr)_minmax(190px,1.2fr)_100px_115px_85px_95px] items-center gap-2 text-[12.5px] font-semibold text-[#4D4D4D]">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleToggleSelectAll}
                className={`w-[24px] h-[24px] rounded-[5px] border border-slate-200 flex items-center justify-center cursor-pointer transition-colors ${
                  isAllSelected ? "bg-[#1877F2] border-[#1877F2]" : "bg-white"
                }`}
                aria-label="Select all visitors"
              >
                {isAllSelected && (
                  <Check className="w-3.5 h-3.5 text-white stroke-[3]" />
                )}
              </button>
              <span className="font-semibold text-[#4D4D4D]">SN</span>
            </div>
            <div>Visitor / Tracking ID</div>
            <div>Contact / Channel</div>
            <div>Top Viewed & Device</div>
            <div className="text-center">View / Full</div>
            <div className="text-center">Wish / Cart / Ord</div>
            <div className="text-center">Last Active</div>
            <div className="text-right">Action</div>
          </div>

          {/* Rows */}
          {paginatedVisitors.length === 0 ? (
            <div className="min-h-[140px] bg-white flex flex-col items-center justify-center p-6 text-center">
              <p className="text-sm font-semibold text-[#4D4D4D]">
                No visitors match your search or selected segment.
              </p>
              <span className="text-xs text-[#808080] mt-1">
                Try clearing the search query or switching filter tabs.
              </span>
            </div>
          ) : (
            paginatedVisitors.map((v) => {
              const isSelected = selectedIds.has(v.id);
              return (
                <div
                  key={v.id}
                  className={`min-h-[82px] bg-white px-4 py-2.5 grid grid-cols-[68px_minmax(190px,1.2fr)_minmax(175px,1fr)_minmax(190px,1.2fr)_100px_115px_85px_95px] items-center gap-2 transition-colors ${
                    isSelected ? "bg-[#F4F8FB]/70" : "hover:bg-slate-50/60"
                  }`}
                >
                  {/* Col 1: Checkbox + SN */}
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleToggleSelectRow(v.id)}
                      className={`w-[24px] h-[24px] rounded-[5px] border border-slate-300 flex items-center justify-center cursor-pointer transition-colors ${
                        isSelected ? "bg-[#1877F2] border-[#1877F2]" : "bg-white"
                      }`}
                      aria-label={`Select visitor ${v.trackingId}`}
                    >
                      {isSelected && (
                        <Check className="w-3.5 h-3.5 text-white stroke-[3]" />
                      )}
                    </button>
                    <div className="w-[24px] h-[24px] rounded-[5px] bg-[#F1F4F7] flex items-center justify-center text-xs font-bold text-[#777777]">
                      {v.sn}
                    </div>
                  </div>

                  {/* Col 2: Visitor Name + Tracking ID + Badge */}
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      {v.isLoggedIn ? (
                        <UserCheck className="size-3.5 text-[#25D366] shrink-0" />
                      ) : (
                        <UserX className="size-3.5 text-[#FF928A] shrink-0" />
                      )}
                      <span className="text-[13px] font-bold text-[#0C3B79] truncate">
                        {v.name}
                      </span>
                    </div>
                    <div className="mt-1 flex items-center gap-1.5 flex-wrap">
                      <button
                        type="button"
                        onClick={() => handleCopyTrackingId(v.trackingId)}
                        className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#F1F4F7] hover:bg-[#E2EDF4] text-[10.5px] font-mono font-semibold text-[#4D4D4D] cursor-pointer transition-colors"
                        title="Copy Tracking ID"
                      >
                        <span>{v.trackingId}</span>
                        <Copy className="size-2.5 text-[#808080]" />
                      </button>
                      {copiedId === v.trackingId && (
                        <span className="text-[10px] font-semibold text-[#25D366]">
                          Copied
                        </span>
                      )}
                      <span
                        className={`px-1.5 py-0.5 rounded-full text-[9.5px] font-bold ${
                          v.isLoggedIn
                            ? "bg-[#E8FFEA] text-[#25D366]"
                            : "bg-[#FFF4E5] text-[#D97706]"
                        }`}
                      >
                        {v.isLoggedIn ? "Logged In" : "Guest ID"}
                      </span>
                    </div>
                  </div>

                  {/* Col 3: Contact Info */}
                  <div className="min-w-0 text-[11.5px] space-y-0.5">
                    {v.isLoggedIn ? (
                      <>
                        <div className="flex items-center gap-1.5 text-[#4D4D4D] font-medium truncate">
                          <Phone className="size-3 text-[#1877F2] shrink-0" />
                          <span className="truncate">{v.phone}</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-[#808080] truncate">
                          <Mail className="size-3 text-[#808080] shrink-0" />
                          <span className="truncate">{v.email}</span>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="text-[#808080] font-medium">
                          Not logged in
                        </div>
                        <div className="text-[10.5px] text-[#9CA3AF] truncate">
                          Push / In-App via {v.browser}
                        </div>
                      </>
                    )}
                  </div>

                  {/* Col 4: Top Viewed Product & Device */}
                  <div className="min-w-0">
                    <div
                      className="text-[12px] font-semibold text-[#585858] truncate"
                      title={v.topViewedProduct}
                    >
                      {v.topViewedProduct}
                    </div>
                    <div className="mt-1 flex items-center gap-2 text-[10.5px] text-[#808080]">
                      <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#F9FAFB] border border-slate-200 font-medium text-[#4D4D4D]">
                        {v.device === "Mobile" ? (
                          <Smartphone className="size-3 text-[#1877F2]" />
                        ) : (
                          <Laptop className="size-3 text-[#1877F2]" />
                        )}
                        {v.device}
                      </span>
                      <span className="truncate">{v.location}</span>
                    </div>
                  </div>

                  {/* Col 5: View / Full View */}
                  <div className="text-center text-[13px] font-bold text-[#585858]">
                    {v.viewCount} / {v.fullViewCount}
                    <div className="text-[10px] font-normal text-[#9CA3AF]">
                      {v.avgEngageSec}s avg
                    </div>
                  </div>

                  {/* Col 6: Wish / Cart / Order */}
                  <div className="flex items-center justify-center gap-1.5 text-[11.5px] font-bold">
                    <span
                      className="px-1.5 py-0.5 rounded bg-[#F1F4F7] text-[#4D4D4D]"
                      title="Wishlist"
                    >
                      {v.wishCount}
                    </span>
                    <span
                      className={`px-1.5 py-0.5 rounded ${
                        v.cartCount > 0
                          ? "bg-[#DBE5FF] text-[#1877F2]"
                          : "bg-[#F1F4F7] text-[#808080]"
                      }`}
                      title="Cart"
                    >
                      {v.cartCount}
                    </span>
                    <span
                      className={`px-1.5 py-0.5 rounded ${
                        v.orderCount > 0
                          ? "bg-[#E8FFEA] text-[#25D366]"
                          : "bg-[#F1F4F7] text-[#808080]"
                      }`}
                      title="Orders"
                    >
                      {v.orderCount}
                    </span>
                  </div>

                  {/* Col 7: Last Active */}
                  <div className="text-center text-[11.5px] font-medium text-[#808080]">
                    {v.lastActive}
                  </div>

                  {/* Col 8: Action (White Background) */}
                  <div className="flex items-center justify-end self-stretch bg-white -my-2.5 -mr-4 pr-4 pl-2">
                    <button
                      type="button"
                      onClick={() => openNotifyModal(v)}
                      className="h-[30px] px-2.5 rounded-full bg-[#1877F2] hover:bg-[#1565D8] text-white text-[11px] font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer"
                      title={`Contact / Notify ${v.isLoggedIn ? v.name : v.trackingId}`}
                    >
                      <Bell className="size-3" />
                      <span>Notify</span>
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Section C: Summary Totals Strip */}
      <div className="w-full mx-auto bg-[#F9FAFB] rounded-[5px] border border-slate-200 shadow-2xs px-5 py-3">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 text-center">
          {[
            { label: "Total Visitors", value: totals.total, color: "text-[#1877F2]" },
            { label: "Logged In", value: totals.loggedIn, color: "text-[#25D366]" },
            { label: "Guest (Tracked ID)", value: totals.guest, color: "text-[#D97706]" },
            { label: "Total Views", value: totals.views, color: "text-[#4D4D4D]" },
            { label: "Active Carts", value: totals.carts, color: "text-[#1877F2]" },
            { label: "Orders", value: totals.orders, color: "text-[#25D366]" },
          ].map((item) => (
            <div key={item.label} className="flex flex-col items-center gap-1">
              <span className="text-[11px] font-semibold text-[#4D4D4D]">
                {item.label}
              </span>
              <div
                className={`w-[101px] h-[34px] rounded-[5px] bg-white border border-slate-200 shadow-2xs flex items-center justify-center text-[17px] font-bold ${item.color}`}
              >
                {item.value.toLocaleString()}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Section D: Pagination & Export Footer Bar */}
      <ProductAnalyticsPagination
        selectedCount={selectedIds.size}
        currentPage={safePage}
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

      {/* Contact / Send Notification Modal */}
      {notifyTarget && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="visitor-notify-title"
        >
          <div className="w-full max-w-md bg-white rounded-[8px] border border-slate-200 shadow-xl overflow-hidden">
            <div className="flex items-center justify-between px-5 py-3.5 bg-[#0C3B79] text-white">
              <div className="flex items-center gap-2 min-w-0">
                <Bell className="size-4 shrink-0" />
                <h4 id="visitor-notify-title" className="text-sm font-bold truncate">
                  Notify{" "}
                  {notifyTarget.isLoggedIn
                    ? notifyTarget.name
                    : `Guest (${notifyTarget.trackingId})`}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setNotifyTarget(null)}
                className="size-7 rounded-full hover:bg-white/15 flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="size-4" />
              </button>
            </div>

            <form onSubmit={handleSendNotification} className="p-5 space-y-4">
              <div className="p-3 rounded-[6px] bg-[#F9FAFB] border border-slate-200 text-xs space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-[#808080]">Tracking ID</span>
                  <span className="font-mono font-bold text-[#0C3B79]">
                    {notifyTarget.trackingId}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#808080]">Status</span>
                  <span className="font-semibold text-[#4D4D4D]">
                    {notifyTarget.isLoggedIn
                      ? "Registered User"
                      : "Guest (Auto-Generated ID)"}
                  </span>
                </div>
                {notifyTarget.phone && (
                  <div className="flex items-center justify-between">
                    <span className="text-[#808080]">Phone</span>
                    <span className="font-semibold text-[#4D4D4D]">
                      {notifyTarget.phone}
                    </span>
                  </div>
                )}
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-[#4D4D4D]">
                  Notification Channel
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {(
                    [
                      { id: "in-app", label: "In-App", guestOk: true },
                      { id: "push", label: "Web Push", guestOk: true },
                      { id: "sms", label: "SMS", guestOk: false },
                      { id: "email", label: "Email", guestOk: false },
                    ] as const
                  ).map((ch) => {
                    const disabled = !notifyTarget.isLoggedIn && !ch.guestOk;
                    return (
                      <button
                        key={ch.id}
                        type="button"
                        disabled={disabled}
                        onClick={() => setNotifyChannel(ch.id)}
                        className={`h-8 rounded-[5px] text-xs font-semibold border transition-colors ${
                          disabled
                            ? "bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed"
                            : notifyChannel === ch.id
                            ? "bg-[#1877F2] text-white border-[#1877F2] cursor-pointer"
                            : "bg-white text-[#4D4D4D] border-slate-200 hover:border-[#1877F2]/70 cursor-pointer"
                        }`}
                      >
                        {ch.label}
                      </button>
                    );
                  })}
                </div>
                {!notifyTarget.isLoggedIn && (
                  <p className="text-[11px] text-[#D97706]">
                    SMS & Email require a logged-in account. Guest visitors can
                    be reached via In-App or Web Push using their tracking ID.
                  </p>
                )}
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="visitor-notify-msg"
                  className="text-xs font-semibold text-[#4D4D4D]"
                >
                  Message
                </label>
                <textarea
                  id="visitor-notify-msg"
                  rows={3}
                  required
                  value={notifyMessage}
                  onChange={(e) => setNotifyMessage(e.target.value)}
                  className="w-full rounded-[6px] border border-slate-200 bg-[#F9FAFB] px-3 py-2 text-xs text-[#4D4D4D] outline-none focus:border-[#1877F2]"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setNotifyTarget(null)}
                  className="h-8 px-4 rounded-[5px] bg-white border border-slate-200 text-xs font-semibold text-[#4D4D4D] hover:bg-slate-50 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="h-8 px-4 rounded-[5px] bg-[#1877F2] hover:bg-[#1565D8] text-white text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Send className="size-3.5" />
                  <span>Send Notification</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
