"use client";

import React, { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  ChevronDown,
  ChevronRight,
  Check,
  FolderKanban,
  SquarePen,
} from "lucide-react";
import { ProductAnalyticsSummaryTotals } from "@/types/product-analytics";
import { ProductAnalyticsSummary } from "./ProductAnalyticsSummary";
import { ProductAnalyticsPagination } from "./ProductAnalyticsPagination";

type CategorySubTabId =
  | "all-category"
  | "top-view"
  | "top-cart"
  | "top-order"
  | "high-trend";

type CategorySortId =
  | "default"
  | "view-desc"
  | "visitor-desc"
  | "order-desc"
  | "trend-desc"
  | "name-asc";

interface CategoryAnalyticsRow {
  id: string;
  sn: number;
  code: string;
  name: string;
  subLabel: string;
  categoryPath: string;
  skuCount: number;
  viewCount: number;
  fullViewCount: number;
  visitorCount: number;
  avgEngageCount: number;
  addToWish: number;
  addToCart: number;
  orderCount: number;
  vTrend: number;
  isPositiveTrend: boolean;
}

const CATEGORY_SUB_TABS: Array<{ id: CategorySubTabId; label: string }> = [
  { id: "all-category", label: "All Category" },
  { id: "top-view", label: "Top View" },
  { id: "top-cart", label: "Top Cart" },
  { id: "top-order", label: "Top Order" },
  { id: "high-trend", label: "High Trend" },
];

const CATEGORY_SORT_OPTIONS: Array<{ id: CategorySortId; label: string }> = [
  { id: "default", label: "Default Order" },
  { id: "view-desc", label: "Highest View" },
  { id: "visitor-desc", label: "Most Visitors" },
  { id: "order-desc", label: "Most Orders" },
  { id: "trend-desc", label: "Highest V-Trend" },
  { id: "name-asc", label: "Name (A–Z)" },
];

const MOCK_CATEGORY_ANALYTICS_ROWS: CategoryAnalyticsRow[] = [
  {
    id: "cat-1",
    sn: 1,
    code: "CAT-MCU",
    name: "Microcontrollers & Dev Boards",
    subLabel: "Arduino, ESP32, STM32 & Raspberry Pi",
    categoryPath: "Electronics > Embedded Systems > Microcontrollers",
    skuCount: 48,
    viewCount: 28450,
    fullViewCount: 16210,
    visitorCount: 16800,
    avgEngageCount: 142,
    addToWish: 1940,
    addToCart: 3420,
    orderCount: 1185,
    vTrend: 14.2,
    isPositiveTrend: true,
  },
  {
    id: "cat-2",
    sn: 2,
    code: "CAT-SEN",
    name: "Sensors & Measurement Modules",
    subLabel: "Ultrasonic, Temperature, Gas & Motion",
    categoryPath: "Electronics > Modules > Sensors",
    skuCount: 85,
    viewCount: 22100,
    fullViewCount: 12480,
    visitorCount: 13400,
    avgEngageCount: 118,
    addToWish: 1620,
    addToCart: 2650,
    orderCount: 890,
    vTrend: 9.8,
    isPositiveTrend: true,
  },
  {
    id: "cat-3",
    sn: 3,
    code: "CAT-MOT",
    name: "Motors, Actuators & Drivers",
    subLabel: "Servo, Stepper, DC Motors & H-Bridge Drivers",
    categoryPath: "Robotics > Motion > Motors & Drivers",
    skuCount: 62,
    viewCount: 18900,
    fullViewCount: 10320,
    visitorCount: 11200,
    avgEngageCount: 105,
    addToWish: 1380,
    addToCart: 2190,
    orderCount: 745,
    vTrend: 11.5,
    isPositiveTrend: true,
  },
  {
    id: "cat-4",
    sn: 4,
    code: "CAT-PWR",
    name: "Power Supplies & Batteries",
    subLabel: "LiPo Packs, Buck/Boost Converters & Adapters",
    categoryPath: "Electronics > Power > Batteries & Supplies",
    skuCount: 34,
    viewCount: 14250,
    fullViewCount: 7820,
    visitorCount: 8900,
    avgEngageCount: 84,
    addToWish: 980,
    addToCart: 1640,
    orderCount: 512,
    vTrend: 6.4,
    isPositiveTrend: true,
  },
  {
    id: "cat-5",
    sn: 5,
    code: "CAT-IOT",
    name: "Wireless & IoT Modules",
    subLabel: "WiFi, Bluetooth, LoRa & GSM Transceivers",
    categoryPath: "Electronics > Communication > IoT",
    skuCount: 41,
    viewCount: 12640,
    fullViewCount: 6950,
    visitorCount: 7620,
    avgEngageCount: 92,
    addToWish: 890,
    addToCart: 1320,
    orderCount: 428,
    vTrend: 8.1,
    isPositiveTrend: true,
  },
  {
    id: "cat-6",
    sn: 6,
    code: "CAT-DSP",
    name: "Displays & Indicators",
    subLabel: "OLED, 16x2 I2C LCD, TFT Touch & LEDs",
    categoryPath: "Electronics > Interface > Displays",
    skuCount: 29,
    viewCount: 9820,
    fullViewCount: 4910,
    visitorCount: 6150,
    avgEngageCount: 71,
    addToWish: 640,
    addToCart: 980,
    orderCount: 296,
    vTrend: -2.3,
    isPositiveTrend: false,
  },
  {
    id: "cat-7",
    sn: 7,
    code: "CAT-TLS",
    name: "Tools & Prototyping Accessories",
    subLabel: "Breadboards, Jumper Wires, Soldering & Meters",
    categoryPath: "Lab Equipment > Tools > Prototyping",
    skuCount: 112,
    viewCount: 8740,
    fullViewCount: 4280,
    visitorCount: 5490,
    avgEngageCount: 66,
    addToWish: 510,
    addToCart: 870,
    orderCount: 318,
    vTrend: 4.7,
    isPositiveTrend: true,
  },
  {
    id: "cat-8",
    sn: 8,
    code: "CAT-KIT",
    name: "Starter & Robotics Kits",
    subLabel: "Complete DIY Bundles & Classroom Sets",
    categoryPath: "Education > Bundles > Robotics Kits",
    skuCount: 19,
    viewCount: 7450,
    fullViewCount: 3920,
    visitorCount: 4680,
    avgEngageCount: 134,
    addToWish: 720,
    addToCart: 690,
    orderCount: 204,
    vTrend: -1.8,
    isPositiveTrend: false,
  },
];

export const CategoryBaseTab: React.FC = () => {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeSubTab, setActiveSubTab] =
    useState<CategorySubTabId>("all-category");
  const [sortOption, setSortOption] = useState<CategorySortId>("default");
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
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

  const query = searchQuery.toLowerCase().trim();

  const filteredCategories = MOCK_CATEGORY_ANALYTICS_ROWS.filter((cat) => {
    if (!query) return true;
    return (
      cat.name.toLowerCase().includes(query) ||
      cat.code.toLowerCase().includes(query) ||
      cat.subLabel.toLowerCase().includes(query) ||
      cat.categoryPath.toLowerCase().includes(query)
    );
  }).filter((cat) => {
    if (activeSubTab === "top-view") return cat.viewCount >= 14000;
    if (activeSubTab === "top-cart") return cat.addToCart >= 1600;
    if (activeSubTab === "top-order") return cat.orderCount >= 500;
    if (activeSubTab === "high-trend") return cat.vTrend >= 8;
    return true;
  });

  const sortedCategories = [...filteredCategories].sort((a, b) => {
    switch (sortOption) {
      case "view-desc":
        return b.viewCount - a.viewCount;
      case "visitor-desc":
        return b.visitorCount - a.visitorCount;
      case "order-desc":
        return b.orderCount - a.orderCount;
      case "trend-desc":
        return b.vTrend - a.vTrend;
      case "name-asc":
        return a.name.localeCompare(b.name);
      default:
        return a.sn - b.sn;
    }
  });

  const totalRecords = sortedCategories.length;
  const totalPages = Math.max(1, Math.ceil(totalRecords / pageSize));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedCategories = sortedCategories.slice(
    (safePage - 1) * pageSize,
    safePage * pageSize
  );

  const isAllSelected =
    paginatedCategories.length > 0 &&
    paginatedCategories.every((c) => selectedIds.has(c.id));

  const handleToggleSelectAll = () => {
    if (isAllSelected) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(paginatedCategories.map((c) => c.id)));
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

  const summaryTotals: ProductAnalyticsSummaryTotals = sortedCategories.reduce(
    (acc, c) => ({
      totalView: acc.totalView + c.viewCount,
      allView: acc.allView + c.fullViewCount,
      visitorEngage1: acc.visitorEngage1 + c.visitorCount,
      visitorEngage2: acc.visitorEngage2 + c.avgEngageCount,
      addToWish: acc.addToWish + c.addToWish,
      addToCart: acc.addToCart + c.addToCart,
      orderValue: acc.orderValue + c.orderCount,
    }),
    {
      totalView: 0,
      allView: 0,
      visitorEngage1: 0,
      visitorEngage2: 0,
      addToWish: 0,
      addToCart: 0,
      orderValue: 0,
    }
  );

  const handleExport = () => {
    const headers = [
      "SN",
      "Code",
      "Category Name",
      "SKUs",
      "View Count",
      "Full View Count",
      "Visitor Count",
      "Avg Engage",
      "Add to Wish",
      "Add to Cart",
      "Order Count",
      "V-Trend (%)",
    ];
    const csvRows = [
      headers.join(","),
      ...sortedCategories.map((c) =>
        [
          c.sn,
          c.code,
          `"${c.name}"`,
          c.skuCount,
          c.viewCount,
          c.fullViewCount,
          c.visitorCount,
          c.avgEngageCount,
          c.addToWish,
          c.addToCart,
          c.orderCount,
          c.vTrend,
        ].join(",")
      ),
    ];
    const blob = new Blob([csvRows.join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "category-view-analytics.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const currentSortLabel =
    CATEGORY_SORT_OPTIONS.find((opt) => opt.id === sortOption)?.label ??
    "Sort By";

  return (
    <div className="w-full space-y-2.5">
      {/* Section A: Compact Filter & Search Control Card (mirrors ProductBaseToolbar) */}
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
              placeholder="Search By Category Name or Code"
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
                {sortOption === "default" ? "Sort By" : `Sort: ${currentSortLabel}`}
              </span>
              <ChevronDown className="w-[18px] h-[18px] text-[#4D4D4D] shrink-0" />
            </button>

            {isSortOpen && (
              <div className="absolute top-[40px] right-0 w-full bg-white border border-slate-200 rounded-[8px] shadow-lg py-1.5 z-30">
                {CATEGORY_SORT_OPTIONS.map((opt) => (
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
          {CATEGORY_SUB_TABS.map((tab) => {
            const isActive = activeSubTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveSubTab(tab.id);
                  setCurrentPage(1);
                }}
                className={`min-w-[150px] h-[32px] rounded-full text-sm font-semibold transition-colors flex items-center justify-center shrink-0 cursor-pointer border ${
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

      {/* Section B: Flush Category Table (mirrors ProductAnalyticsTable) */}
      <div className="w-full mx-auto overflow-x-auto">
        <div className="min-w-[1056px] w-full border border-slate-200 rounded-[5px] divide-y divide-slate-200 bg-white overflow-hidden">
          {/* Table Header */}
          <div className="h-[42px] bg-[#F9FAFB] px-4 grid grid-cols-[74px_80px_minmax(240px,1fr)_105px_115px_80px_80px_72px_76px_58px] items-center gap-1 text-[13px] font-semibold text-[#4D4D4D]">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleToggleSelectAll}
                className={`w-[25px] h-[26px] rounded-[5px] border border-slate-200 flex items-center justify-center cursor-pointer transition-colors ${
                  isAllSelected ? "bg-[#1877F2] border-[#1877F2]" : "bg-white"
                }`}
                aria-label="Select all categories"
              >
                {isAllSelected && (
                  <Check className="w-3.5 h-3.5 text-white stroke-[3]" />
                )}
              </button>
              <span className="ml-1 text-[13px] font-semibold text-[#4D4D4D]">
                SN
              </span>
            </div>
            <div>Icon</div>
            <div>Category (Hierarchy)</div>
            <div>View / Full View</div>
            <div>Visitor / Avg Engage</div>
            <div>Add to Wish</div>
            <div>Add to Cart</div>
            <div>Order</div>
            <div>V-Trend</div>
            <div className="text-right">Action</div>
          </div>

          {/* Rows */}
          {paginatedCategories.length === 0 ? (
            <div className="min-h-[140px] bg-white flex flex-col items-center justify-center p-6 text-center">
              <p className="text-sm font-semibold text-[#4D4D4D]">
                No categories found matching your search or filters.
              </p>
              <span className="text-xs text-[#808080] mt-1">
                Try adjusting your keyword query or switching filter tabs.
              </span>
            </div>
          ) : (
            paginatedCategories.map((cat) => {
              const isSelected = selectedIds.has(cat.id);
              return (
                <div
                  key={cat.id}
                  className={`min-h-[96px] bg-white px-4 py-2.5 grid grid-cols-[74px_80px_minmax(240px,1fr)_105px_115px_80px_80px_72px_76px_58px] items-center gap-1 transition-colors ${
                    isSelected ? "bg-[#F4F8FB]/70" : "hover:bg-slate-50/60"
                  }`}
                >
                  {/* Col 1: Checkbox + SN */}
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleToggleSelectRow(cat.id)}
                      className={`w-[25px] h-[26px] rounded-[5px] border border-slate-300 flex items-center justify-center cursor-pointer transition-colors ${
                        isSelected ? "bg-[#1877F2] border-[#1877F2]" : "bg-white"
                      }`}
                      aria-label={`Select category ${cat.name}`}
                    >
                      {isSelected && (
                        <Check className="w-3.5 h-3.5 text-white stroke-[3]" />
                      )}
                    </button>
                    <div className="w-[25px] h-[26px] rounded-[5px] bg-[#F1F4F7] flex items-center justify-center text-[13px] font-bold text-[#777777]">
                      {cat.sn}
                    </div>
                  </div>

                  {/* Col 2: Icon + Code */}
                  <div className="flex flex-col items-start">
                    <div className="w-[56px] h-[56px] rounded-[5px] bg-[#F2F2F2] border border-slate-200 flex items-center justify-center">
                      <FolderKanban className="w-6 h-6 text-[#1877F2]/80" />
                    </div>
                    <span className="mt-1 text-[11px] font-bold text-[#585858]">
                      {cat.code}
                    </span>
                  </div>

                  {/* Col 3: Category Details */}
                  <div className="pr-3 overflow-hidden">
                    <div className="text-[13px] font-semibold text-[#585858] truncate">
                      {cat.name}
                    </div>
                    <div className="text-[12px] font-medium text-[#585858] truncate">
                      {cat.subLabel}
                    </div>
                    <div className="text-[11px] text-[#9CA3AF] flex items-center gap-1 truncate mt-0.5">
                      <span>{cat.categoryPath}</span>
                      <ChevronRight className="w-3 h-3 shrink-0" />
                    </div>
                    <div className="mt-1.5 inline-flex items-center h-[23px] px-3 rounded-full bg-[#F1F4F7] text-[11.5px] font-bold text-[#1877F2]">
                      {cat.skuCount} SKUs
                    </div>
                  </div>

                  {/* Col 4: View / Full View */}
                  <div className="text-[14px] font-bold text-[#585858]">
                    {cat.viewCount.toLocaleString()} /{" "}
                    {cat.fullViewCount.toLocaleString()}
                  </div>

                  {/* Col 5: Visitor / Avg Engage */}
                  <div className="text-[14px] font-bold text-[#585858]">
                    {cat.visitorCount.toLocaleString()} / {cat.avgEngageCount}
                  </div>

                  {/* Col 6: Add to Wish */}
                  <div className="text-[14px] font-bold text-[#585858]">
                    {cat.addToWish.toLocaleString()}
                  </div>

                  {/* Col 7: Add to Cart */}
                  <div className="text-[14px] font-bold text-[#585858]">
                    {cat.addToCart.toLocaleString()}
                  </div>

                  {/* Col 8: Order */}
                  <div>
                    <div className="w-[60px] h-[30px] rounded-full bg-[#F1F4F7] flex items-center justify-center text-[14px] font-bold text-[#585858]">
                      {cat.orderCount.toLocaleString()}
                    </div>
                  </div>

                  {/* Col 9: V-Trend */}
                  <div
                    className={`text-[14px] font-bold ${
                      cat.isPositiveTrend ? "text-[#25D366]" : "text-[#FF3300]"
                    }`}
                  >
                    {cat.isPositiveTrend ? `+${cat.vTrend}` : cat.vTrend}%
                  </div>

                  {/* Col 10: Action */}
                  <div className="flex items-center justify-end self-stretch bg-white -my-2.5 -mr-4 pr-4 pl-2">
                    <button
                      type="button"
                      onClick={() => router.push("/products/categories")}
                      className="w-[30px] h-[30px] rounded-full bg-[#F1F4F7] hover:bg-[#E2EDF4] flex items-center justify-center text-[#777777] hover:text-[#1877F2] transition-colors cursor-pointer"
                      title={`Manage ${cat.name}`}
                    >
                      <SquarePen className="w-[15px] h-[15px]" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Section C: Summary Totals Strip */}
      <ProductAnalyticsSummary totals={summaryTotals} />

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
    </div>
  );
};
