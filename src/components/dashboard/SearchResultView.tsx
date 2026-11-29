"use client";

import React, { useState } from "react";
import {
  Search,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
  Filter,
  Download,
  Calendar,
  ShoppingCart,
  Percent,
} from "lucide-react";

interface SearchMetric {
  title: string;
  value: string;
  change: string;
  isPositive: boolean;
  subtext: string;
  icon: React.ReactNode;
}

const METRICS: SearchMetric[] = [
  {
    title: "Total Search Volume",
    value: "142,850",
    change: "+14.2%",
    isPositive: true,
    subtext: "vs previous 30 days",
    icon: <Search className="text-[#1877F2]" size={22} />,
  },
  {
    title: "Unique Searchers",
    value: "89,420",
    change: "+8.7%",
    isPositive: true,
    subtext: "verified customer sessions",
    icon: <TrendingUp className="text-[#0C3B79]" size={22} />,
  },
  {
    title: "Search-to-Cart Conversion",
    value: "18.4%",
    change: "+2.1%",
    isPositive: true,
    subtext: "direct item additions",
    icon: <ShoppingCart className="text-emerald-600" size={22} />,
  },
  {
    title: "Zero-Result Query Rate",
    value: "1.8%",
    change: "-0.6%",
    isPositive: true,
    subtext: "low failure tolerance",
    icon: <Percent className="text-amber-600" size={22} />,
  },
];

interface QueryItem {
  rank: number;
  keyword: string;
  category: string;
  count: number;
  ctr: string;
  topProduct: string;
  status: "High Demand" | "Trending" | "Low Stock";
}

const TOP_QUERIES: QueryItem[] = [
  {
    rank: 1,
    keyword: "Arduino Uno R3 SMD",
    category: "Microcontrollers",
    count: 14890,
    ctr: "32.4%",
    topProduct: "Arduino Uno Rev 3 Board (ATmega328P)",
    status: "High Demand",
  },
  {
    rank: 2,
    keyword: "ESP32 WiFi Bluetooth Board",
    category: "Wireless & IoT",
    count: 12430,
    ctr: "28.1%",
    topProduct: "NodeMCU ESP-32S Dual Core Development",
    status: "High Demand",
  },
  {
    rank: 3,
    keyword: "Raspberry Pi 5 8GB",
    category: "Single Board Computers",
    count: 9840,
    ctr: "24.9%",
    topProduct: "Official Raspberry Pi 5 Active Cooler Kit",
    status: "Low Stock",
  },
  {
    rank: 4,
    keyword: "Soldering Station 60W Digital",
    category: "Tools & Equipment",
    count: 8120,
    ctr: "19.5%",
    topProduct: "Yihua 936 Constant Temp Soldering Iron",
    status: "Trending",
  },
  {
    rank: 5,
    keyword: "Step-Down Buck Converter LM2596",
    category: "Power Modules",
    count: 7650,
    ctr: "35.2%",
    topProduct: "LM2596 DC-DC Adjustable Power Supply",
    status: "High Demand",
  },
  {
    rank: 6,
    keyword: "SG90 Micro Servo Motor 9g",
    category: "Motors & Robotics",
    count: 6520,
    ctr: "22.7%",
    topProduct: "TowerPro SG90 180 Degree Servo",
    status: "Trending",
  },
];

export const SearchResultView: React.FC = () => {
  const [filterText, setFilterText] = useState("");
  const [timeRange, setTimeRange] = useState("Last 30 Days");

  const filteredQueries = TOP_QUERIES.filter(
    (q) =>
      q.keyword.toLowerCase().includes(filterText.toLowerCase()) ||
      q.category.toLowerCase().includes(filterText.toLowerCase()) ||
      q.topProduct.toLowerCase().includes(filterText.toLowerCase())
  );

  return (
    <div className="space-y-6">
      {/* Header & Breadcrumb */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-[#64748B] uppercase tracking-wider">
            <span>Statistics</span>
            <span>/</span>
            <span className="text-[#1877F2]">Search Result</span>
          </div>
          <h1 className="text-2xl lg:text-3xl font-extrabold text-[#0C3B79] tracking-tight mt-1">
            Search Result Analytics
          </h1>
          <p className="text-sm text-[#64748B] mt-0.5">
            Real-time keyword intent, zero-result diagnostics, and customer conversion telemetry.
          </p>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-white px-3.5 py-2 rounded-xl border border-[#E7EBF2] shadow-xs text-xs font-semibold text-[#0C3B79]">
            <Calendar size={14} className="text-[#1877F2]" />
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="bg-transparent focus:outline-none cursor-pointer"
            >
              <option>Today</option>
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
              <option>Quarter to Date</option>
            </select>
          </div>

          <button
            type="button"
            className="flex items-center gap-2 bg-[#1877F2] text-white px-4 py-2 rounded-xl text-xs font-semibold hover:bg-blue-600 transition-colors shadow-xs"
          >
            <Download size={14} />
            <span>Export Report</span>
          </button>
        </div>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {METRICS.map((metric, idx) => (
          <div
            key={idx}
            className="bg-white rounded-2xl p-5 border border-[#E7EBF2] shadow-xs hover:shadow-md transition-shadow"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#64748B] uppercase tracking-wide">
                {metric.title}
              </span>
              <div className="w-10 h-10 rounded-xl bg-[#F1F4F7] flex items-center justify-center">
                {metric.icon}
              </div>
            </div>

            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-2xl font-black text-[#0C3B79] tracking-tight">
                {metric.value}
              </span>
              <span
                className={`inline-flex items-center text-xs font-bold ${
                  metric.isPositive ? "text-emerald-600" : "text-rose-600"
                }`}
              >
                {metric.isPositive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                {metric.change}
              </span>
            </div>
            <p className="text-[11px] text-[#64748B] mt-1">{metric.subtext}</p>
          </div>
        ))}
      </div>

      {/* Main Table Card */}
      <div className="bg-white rounded-2xl border border-[#E7EBF2] shadow-xs overflow-hidden">
        {/* Table Filter Bar */}
        <div className="p-5 border-b border-[#E7EBF2] flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center gap-2">
            <h2 className="text-base font-bold text-[#0C3B79]">Top Customer Search Queries</h2>
            <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 font-bold text-xs">
              {filteredQueries.length} Recorded
            </span>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative w-full sm:w-64">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#64748B]"
              />
              <input
                type="text"
                placeholder="Filter table records..."
                value={filterText}
                onChange={(e) => setFilterText(e.target.value)}
                className="w-full bg-[#F1F4F7] rounded-xl pl-9 pr-3 py-1.5 text-xs text-[#0C3B79] placeholder:text-[#64748B] focus:outline-none focus:ring-1 focus:ring-[#1877F2]"
              />
            </div>
            <button
              type="button"
              className="p-2 rounded-xl bg-[#F1F4F7] text-[#0C3B79] hover:bg-slate-200 transition-colors"
              title="Apply filters"
            >
              <Filter size={16} />
            </button>
          </div>
        </div>

        {/* Data Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F8FAFC] border-b border-[#E7EBF2] text-[11px] font-bold text-[#64748B] uppercase tracking-wider">
                <th className="py-3 px-5">Rank</th>
                <th className="py-3 px-5">Search Term</th>
                <th className="py-3 px-5">Category</th>
                <th className="py-3 px-5 text-right">Search Volume</th>
                <th className="py-3 px-5 text-right">CTR</th>
                <th className="py-3 px-5">Top Matched Product</th>
                <th className="py-3 px-5 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E7EBF2] text-xs">
              {filteredQueries.map((item) => (
                <tr key={item.rank} className="hover:bg-slate-50 transition-colors">
                  <td className="py-3.5 px-5 font-bold text-[#0C3B79]">#{item.rank}</td>
                  <td className="py-3.5 px-5 font-semibold text-[#1877F2]">{item.keyword}</td>
                  <td className="py-3.5 px-5 text-[#64748B]">{item.category}</td>
                  <td className="py-3.5 px-5 text-right font-bold text-[#0C3B79]">
                    {item.count.toLocaleString()}
                  </td>
                  <td className="py-3.5 px-5 text-right font-semibold text-emerald-600">
                    {item.ctr}
                  </td>
                  <td className="py-3.5 px-5 text-[#334155] max-w-xs truncate">
                    {item.topProduct}
                  </td>
                  <td className="py-3.5 px-5 text-center">
                    <span
                      className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-bold ${
                        item.status === "High Demand"
                          ? "bg-blue-100 text-[#1877F2]"
                          : item.status === "Trending"
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-amber-100 text-amber-700"
                      }`}
                    >
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
