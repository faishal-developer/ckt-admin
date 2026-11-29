"use client";

import React from "react";
import { ArrowUpRight, Calendar, Download, RefreshCw } from "lucide-react";

interface StatisticDetailProps {
  title: string;
  subtitle: string;
  category: string;
  metrics: Array<{
    label: string;
    value: string;
    change: string;
    positive: boolean;
  }>;
  summaryText: string;
}

export const StatisticDetailView: React.FC<StatisticDetailProps> = ({
  title,
  subtitle,
  category,
  metrics,
  summaryText,
}) => {
  return (
    <div className="space-y-6">
      {/* Breadcrumb Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold text-[#64748B] uppercase tracking-wider">
            <span>{category}</span>
            <span>/</span>
            <span className="text-[#1877F2]">{title}</span>
          </div>
          <h1 className="text-2xl lg:text-3xl font-extrabold text-[#0C3B79] tracking-tight mt-1">
            {title}
          </h1>
          <p className="text-sm text-[#64748B] mt-0.5">{subtitle}</p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            className="flex items-center gap-1.5 bg-white border border-[#E7EBF2] text-[#0C3B79] px-3.5 py-2 rounded-xl text-xs font-semibold hover:bg-slate-50 transition-colors shadow-xs"
          >
            <Calendar size={14} className="text-[#1877F2]" />
            <span>Past 30 Days</span>
          </button>
          <button
            type="button"
            className="flex items-center gap-1.5 bg-[#1877F2] text-white px-4 py-2 rounded-xl text-xs font-semibold hover:bg-blue-600 transition-colors shadow-xs"
          >
            <Download size={14} />
            <span>Export Data</span>
          </button>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {metrics.map((m, idx) => (
          <div
            key={idx}
            className="bg-white rounded-2xl p-5 border border-[#E7EBF2] shadow-xs hover:shadow-md transition-shadow"
          >
            <span className="text-xs font-semibold text-[#64748B] uppercase tracking-wider">
              {m.label}
            </span>
            <div className="mt-3 flex items-baseline gap-2">
              <span className="text-2xl font-black text-[#0C3B79]">{m.value}</span>
              <span
                className={`inline-flex items-center text-xs font-bold ${
                  m.positive ? "text-emerald-600" : "text-rose-600"
                }`}
              >
                <ArrowUpRight size={14} />
                {m.change}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Information & Activity Canvas */}
      <div className="bg-white rounded-2xl p-6 border border-[#E7EBF2] shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-[#E7EBF2] pb-4">
          <h2 className="text-base font-bold text-[#0C3B79]">Module Overview & Telemetry</h2>
          <button
            type="button"
            className="flex items-center gap-1 text-xs text-[#1877F2] font-semibold hover:underline"
          >
            <RefreshCw size={12} />
            <span>Sync Realtime</span>
          </button>
        </div>

        <p className="text-sm text-[#475569] leading-relaxed">{summaryText}</p>

        <div className="rounded-xl bg-[#F8FAFC] border border-[#E7EBF2] p-4 text-xs text-[#64748B] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
            <span className="font-semibold text-[#0C3B79]">Circuit Point Telemetry Engine</span>
            <span>— All tracking parameters synced successfully.</span>
          </div>
          <span className="font-mono text-[11px]">Next sync in 5m</span>
        </div>
      </div>
    </div>
  );
};
