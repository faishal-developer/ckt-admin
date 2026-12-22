"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  Database,
  Globe,
  Image as ImageIcon,
  Layers,
  RefreshCw,
  Search,
  Trash2,
} from "lucide-react";

interface CacheBucket {
  id: string;
  name: string;
  description: string;
  sizeMb: number;
  itemsCount: number;
  lastClearedAt: string;
  iconKey: "catalog" | "banner" | "search" | "blog" | "media" | "route";
}

interface PurgeLog {
  id: string;
  scope: string;
  triggeredBy: string;
  timestamp: string;
  status: "Completed" | "Simulated";
}

// TODO: Replace local mock state with GET /api/admin/cache/status and POST /api/admin/cache/clear when backend is wired.
const INITIAL_BUCKETS: CacheBucket[] = [
  {
    id: "catalog",
    name: "Product & Category Cache",
    description: "Catalog listings, prices, stock badges, and 3-tier category trees.",
    sizeMb: 18.4,
    itemsCount: 2045,
    lastClearedAt: "Today, 08:15 AM",
    iconKey: "catalog",
  },
  {
    id: "banner",
    name: "Banner & Hot News Cache",
    description: "Homepage hero banners, videos, and topbar marquee headlines.",
    sizeMb: 2.1,
    itemsCount: 38,
    lastClearedAt: "Yesterday, 07:40 PM",
    iconKey: "banner",
  },
  {
    id: "search",
    name: "Search & Analytics Cache",
    description: "Cached search results, facets, and dashboard KPI rollups.",
    sizeMb: 12.7,
    itemsCount: 640,
    lastClearedAt: "Today, 09:00 AM",
    iconKey: "search",
  },
  {
    id: "blog",
    name: "Blog & Highlighted Products Cache",
    description: "Published articles and resolved linked product highlight cards.",
    sizeMb: 4.9,
    itemsCount: 112,
    lastClearedAt: "Oct 22, 2026",
    iconKey: "blog",
  },
  {
    id: "media",
    name: "Image & Media CDN Cache",
    description: "Optimized thumbnails and responsive image edge cache entries.",
    sizeMb: 64.2,
    itemsCount: 3810,
    lastClearedAt: "Oct 20, 2026",
    iconKey: "media",
  },
  {
    id: "route",
    name: "Storefront Route / ISR Cache",
    description: "Pre-rendered storefront pages and server revalidation tags.",
    sizeMb: 9.5,
    itemsCount: 420,
    lastClearedAt: "Today, 10:10 AM",
    iconKey: "route",
  },
];

const INITIAL_LOGS: PurgeLog[] = [
  {
    id: "log-1",
    scope: "Storefront Route / ISR Cache",
    triggeredBy: "MD Abdul Kuddus",
    timestamp: "Today, 10:10 AM",
    status: "Completed",
  },
  {
    id: "log-2",
    scope: "Product & Category Cache",
    triggeredBy: "Mainul Islam Tuhin",
    timestamp: "Today, 08:15 AM",
    status: "Completed",
  },
];

function renderBucketIcon(key: CacheBucket["iconKey"]) {
  switch (key) {
    case "catalog":
      return <Layers className="w-5 h-5 text-[#1877F2]" />;
    case "banner":
      return <Globe className="w-5 h-5 text-emerald-600" />;
    case "search":
      return <Search className="w-5 h-5 text-indigo-600" />;
    case "blog":
      return <Database className="w-5 h-5 text-amber-600" />;
    case "media":
      return <ImageIcon className="w-5 h-5 text-rose-600" />;
    case "route":
    default:
      return <RefreshCw className="w-5 h-5 text-sky-600" />;
  }
}

export const ClearCacheContent: React.FC = () => {
  const [buckets, setBuckets] = useState<CacheBucket[]>(INITIAL_BUCKETS);
  const [logs, setLogs] = useState<PurgeLog[]>(INITIAL_LOGS);
  const [clearingId, setClearingId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  };

  const totalSizeMb = buckets
    .reduce((sum, b) => sum + b.sizeMb, 0)
    .toFixed(1);
  const totalItems = buckets.reduce((sum, b) => sum + b.itemsCount, 0);

  const handleClearBucket = (bucket: CacheBucket) => {
    setClearingId(bucket.id);
    // TODO: Wire POST /api/admin/cache/clear { scope: bucket.id }
    setTimeout(() => {
      setBuckets((prev) =>
        prev.map((b) =>
          b.id === bucket.id
            ? { ...b, sizeMb: 0, itemsCount: 0, lastClearedAt: "Just now" }
            : b
        )
      );
      setLogs((prev) => [
        {
          id: `log-${Date.now()}`,
          scope: bucket.name,
          triggeredBy: "MD Abdul Kuddus",
          timestamp: "Just now",
          status: "Simulated",
        },
        ...prev,
      ]);
      setClearingId(null);
      showToast(`Cleared ${bucket.name} (simulated).`);
    }, 500);
  };

  const handleClearAll = () => {
    setClearingId("all");
    // TODO: Wire POST /api/admin/cache/clear { scope: "all" }
    setTimeout(() => {
      setBuckets((prev) =>
        prev.map((b) => ({
          ...b,
          sizeMb: 0,
          itemsCount: 0,
          lastClearedAt: "Just now",
        }))
      );
      setLogs((prev) => [
        {
          id: `log-${Date.now()}`,
          scope: "All Cache Layers",
          triggeredBy: "MD Abdul Kuddus",
          timestamp: "Just now",
          status: "Simulated",
        },
        ...prev,
      ]);
      setClearingId(null);
      showToast("All cache layers cleared (simulated).");
    }, 700);
  };

  return (
    <div className="w-full max-w-[1344px] mx-auto space-y-5 pb-8">
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-[#0C3B79] text-white px-4 py-2 text-xs font-semibold shadow-lg">
          <CheckCircle2 className="w-4 h-4 text-emerald-300" />
          <span>{toast}</span>
        </div>
      )}

      {/* Header */}
      <div className="bg-white border border-[#E2E8F0] rounded-[6px] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 shadow-xs">
        <div>
          <div className="flex items-center gap-2 text-[11px] font-semibold text-[#64748B] uppercase tracking-wider">
            <span>System</span>
            <span>/</span>
            <span className="text-[#1877F2]">Clear Cache</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-[#0C3B79] tracking-tight mt-0.5 flex items-center gap-2">
            <RefreshCw className="w-6 h-6 text-[#1877F2]" />
            <span>Cache Management &amp; Purge</span>
          </h1>
          <p className="text-xs sm:text-sm text-[#64748B] mt-0.5">
            Purge individual cache layers or clear all cached data so storefront
            updates appear immediately. Total cached: <strong>{totalSizeMb} MB</strong> (
            {totalItems.toLocaleString("en-US")} entries).
          </p>
        </div>

        <button
          type="button"
          onClick={handleClearAll}
          disabled={clearingId !== null}
          className="h-[40px] px-5 rounded-full bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 shrink-0"
        >
          <Trash2 className="w-4 h-4" />
          <span>
            {clearingId === "all" ? "Clearing All..." : "Clear All Cache"}
          </span>
        </button>
      </div>

      {/* Cache Buckets Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {buckets.map((bucket) => (
          <div
            key={bucket.id}
            className="bg-white border border-[#CBD5E1] rounded-[6px] p-4 flex flex-col justify-between gap-4 shadow-xs"
          >
            <div className="space-y-2">
              <div className="flex items-start justify-between gap-2">
                <div className="w-10 h-10 rounded-[8px] bg-[#F1F5F9] border border-[#E2E8F0] flex items-center justify-center shrink-0">
                  {renderBucketIcon(bucket.iconKey)}
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-blue-50 border border-blue-200 text-[#1877F2] text-[11px] font-bold">
                  {bucket.sizeMb.toFixed(1)} MB
                </span>
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#0C3B79]">
                  {bucket.name}
                </h3>
                <p className="text-xs text-[#64748B] mt-0.5">
                  {bucket.description}
                </p>
              </div>
            </div>

            <div className="pt-3 border-t border-gray-100 flex items-center justify-between gap-2">
              <div className="text-[11px] text-[#64748B]">
                <div>{bucket.itemsCount.toLocaleString("en-US")} items</div>
                <div>Cleared: {bucket.lastClearedAt}</div>
              </div>

              <button
                type="button"
                onClick={() => handleClearBucket(bucket)}
                disabled={clearingId !== null}
                className="h-[32px] px-3.5 rounded-full bg-white border border-[#CBD5E1] hover:border-rose-400 hover:text-rose-600 text-xs font-bold text-[#334155] flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                <RefreshCw
                  className={`w-3.5 h-3.5 ${
                    clearingId === bucket.id ? "animate-spin" : ""
                  }`}
                />
                <span>Clear</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Purge Logs */}
      <div className="bg-white border border-[#CBD5E1] rounded-[6px] overflow-hidden shadow-xs">
        <div className="px-4 py-3 bg-[#F8FAFC] border-b border-[#E2E8F0]">
          <h2 className="text-sm font-extrabold text-[#0C3B79]">
            Recent Purge Activity
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-[#E2E8F0] text-[11px] font-bold text-[#64748B] uppercase bg-white">
                <th className="py-2.5 px-4">Cache Scope</th>
                <th className="py-2.5 px-4">Triggered By</th>
                <th className="py-2.5 px-4">Timestamp</th>
                <th className="py-2.5 px-4 text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {logs.map((log) => (
                <tr key={log.id}>
                  <td className="py-2.5 px-4 font-semibold text-[#1E293B]">
                    {log.scope}
                  </td>
                  <td className="py-2.5 px-4 text-[#475569]">
                    {log.triggeredBy}
                  </td>
                  <td className="py-2.5 px-4 text-[#64748B]">
                    {log.timestamp}
                  </td>
                  <td className="py-2.5 px-4 text-right">
                    <span className="px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-bold">
                      {log.status}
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
