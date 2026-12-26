"use client";

import React from "react";
import { StockKpiStats } from "@/types/stockReport";

interface StockHeroBannerProps {
  stats: StockKpiStats;
  belowQty: string;
  onBelowQtyChange: (val: string) => void;
  aboveQty: string;
  onAboveQtyChange: (val: string) => void;
  statusFilter?: string | null;
  onStatusFilterChange?: (status: string | null) => void;
}

export const StockHeroBanner: React.FC<StockHeroBannerProps> = ({
  stats,
  belowQty,
  onBelowQtyChange,
  aboveQty,
  onAboveQtyChange,
  statusFilter,
  onStatusFilterChange,
}) => {
  return (
    <div className="w-full mx-auto rounded-[10px] bg-gradient-to-br from-[#1877F2] to-[#822DFF] px-5 py-3 shadow-sm text-white flex flex-col justify-between">
      {/* Top Header Bar inside Banner */}
      <div className="relative flex flex-col sm:flex-row items-center justify-between gap-3">
        {/* Left Metadata Pills */}
        <div className="flex items-center gap-2">
          <div className="w-[150px] h-[20px] rounded-[9px] bg-white/20 flex items-center justify-center text-[11px] font-medium text-white shadow-xs backdrop-blur-xs">
            Total Product: {stats.totalProducts}
          </div>
          <div className="w-[150px] h-[20px] rounded-[9px] bg-white/20 flex items-center justify-center text-[11px] font-medium text-white shadow-xs backdrop-blur-xs">
            Inactive Product: {stats.inactiveProducts}
          </div>
        </div>

        {/* Center Title Block */}
        <div className="sm:absolute sm:left-1/2 sm:-translate-x-1/2 text-center">
          <h1 className="text-[22px] font-bold text-white tracking-tight leading-tight">
            Product Stock Report
          </h1>
          <p className="text-[12px] text-[#CCFFFF] font-normal">
            Real-time management &amp; tracking
          </p>
        </div>

        {/* Right spacing anchor */}
        <div className="hidden sm:block w-[150px]" />
      </div>

      {/* 6 KPI Cards Row */}
      <div className="mt-4 overflow-x-auto pb-1.5 pt-1 scrollbar-none">
        <div className="flex items-center justify-between gap-[25px] min-w-[980px] px-1">
          {/* Card 1: Active Product */}
          <button
            type="button"
            aria-pressed={statusFilter === null}
            onClick={() => onStatusFilterChange?.(null)}
            className={`relative w-[150px] h-[64px] rounded-[10px] p-2.5 flex flex-col items-center justify-between transition-all cursor-pointer ${
              statusFilter === null
                ? "bg-white ring-[3px] ring-amber-300 shadow-lg -translate-y-0.5"
                : "bg-white/80 opacity-85 hover:opacity-100 hover:bg-white hover:-translate-y-0.5 shadow-xs"
            }`}
          >
            {statusFilter === null && (
              <span className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 rounded-full bg-amber-300 border-2 border-[#4F46E5] shadow-xs" />
            )}
            <span className="text-[14px] font-semibold text-[#585858]">
              Active Product
            </span>
            <div className="w-[130px] h-[30px] rounded-[14px] bg-[#EEEEEE] flex items-center justify-center text-[18px] font-bold text-[#585858]">
              {stats.activeProducts}
            </div>
          </button>

          {/* Card 2: In Stock */}
          <button
            type="button"
            aria-pressed={statusFilter === "in-stock"}
            onClick={() =>
              onStatusFilterChange?.(
                statusFilter === "in-stock" ? null : "in-stock"
              )
            }
            className={`relative w-[150px] h-[64px] rounded-[10px] p-2.5 flex flex-col items-center justify-between transition-all cursor-pointer ${
              statusFilter === "in-stock"
                ? "bg-white ring-[3px] ring-[#25D366] shadow-lg -translate-y-0.5"
                : "bg-white/80 opacity-85 hover:opacity-100 hover:bg-white hover:-translate-y-0.5 shadow-xs"
            }`}
          >
            {statusFilter === "in-stock" && (
              <span className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 rounded-full bg-[#25D366] border-2 border-white shadow-xs" />
            )}
            <span className="text-[14px] font-semibold text-[#585858]">
              In Stock
            </span>
            <div className="w-[130px] h-[30px] rounded-[14px] bg-[#E8FFEA] flex items-center justify-center text-[18px] font-bold text-[#25D366]">
              {stats.inStockCount}
            </div>
          </button>

          {/* Card 3: Low Stock */}
          <button
            type="button"
            aria-pressed={statusFilter === "low-stock"}
            onClick={() =>
              onStatusFilterChange?.(
                statusFilter === "low-stock" ? null : "low-stock"
              )
            }
            className={`relative w-[150px] h-[64px] rounded-[10px] p-2.5 flex flex-col items-center justify-between transition-all cursor-pointer ${
              statusFilter === "low-stock"
                ? "bg-white ring-[3px] ring-[#0059FF] shadow-lg -translate-y-0.5"
                : "bg-white/80 opacity-85 hover:opacity-100 hover:bg-white hover:-translate-y-0.5 shadow-xs"
            }`}
          >
            {statusFilter === "low-stock" && (
              <span className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 rounded-full bg-[#0059FF] border-2 border-white shadow-xs" />
            )}
            <span className="text-[14px] font-semibold text-[#585858]">
              Low Stock
            </span>
            <div className="w-[130px] h-[30px] rounded-[14px] bg-[#DBE5FF] flex items-center justify-center text-[18px] font-bold text-[#0059FF]">
              {stats.lowStockCount}
            </div>
          </button>

          {/* Card 4: Stock Out */}
          <button
            type="button"
            aria-pressed={statusFilter === "stock-out"}
            onClick={() =>
              onStatusFilterChange?.(
                statusFilter === "stock-out" ? null : "stock-out"
              )
            }
            className={`relative w-[150px] h-[64px] rounded-[10px] p-2.5 flex flex-col items-center justify-between transition-all cursor-pointer ${
              statusFilter === "stock-out"
                ? "bg-white ring-[3px] ring-[#FF3300] shadow-lg -translate-y-0.5"
                : "bg-white/80 opacity-85 hover:opacity-100 hover:bg-white hover:-translate-y-0.5 shadow-xs"
            }`}
          >
            {statusFilter === "stock-out" && (
              <span className="absolute -top-1.5 -right-1.5 w-3.5 h-3.5 rounded-full bg-[#FF3300] border-2 border-white shadow-xs" />
            )}
            <span className="text-[14px] font-semibold text-[#585858]">
              Stock Out
            </span>
            <div className="w-[130px] h-[30px] rounded-[14px] bg-[#FFEAE8] flex items-center justify-center text-[18px] font-bold text-[#FF3300]">
              {stats.stockOutCount}
            </div>
          </button>

          {/* Card 5: Below Qty */}
          <div className="w-[150px] h-[62px] rounded-[10px] bg-white/75 border border-dashed border-white p-2.5 flex flex-col items-center justify-between shadow-xs backdrop-blur-xs">
            <span className="text-[14px] font-semibold text-[#585858]">
              Below Qty
            </span>
            <div className="w-[130px] h-[30px] rounded-[14px] bg-white border-[0.5px] border-[#1877F2] px-2 flex items-center justify-center shadow-xs">
              <input
                type="number"
                min={0}
                value={belowQty}
                onChange={(e) => onBelowQtyChange(e.target.value)}
                placeholder="Input"
                className="w-full text-center text-sm font-bold text-[#585858] placeholder-[#D9D9D9] focus:outline-none"
              />
            </div>
          </div>

          {/* Card 6: Above Qty */}
          <div className="w-[150px] h-[62px] rounded-[10px] bg-white/75 border border-dashed border-white p-2.5 flex flex-col items-center justify-between shadow-xs backdrop-blur-xs">
            <span className="text-[14px] font-semibold text-[#585858]">
              Above Qty
            </span>
            <div className="w-[130px] h-[30px] rounded-[14px] bg-white border-[0.5px] border-[#1877F2] px-2 flex items-center justify-center shadow-xs">
              <input
                type="number"
                min={0}
                value={aboveQty}
                onChange={(e) => onAboveQtyChange(e.target.value)}
                placeholder="Input"
                className="w-full text-center text-sm font-bold text-[#585858] placeholder-[#D9D9D9] focus:outline-none"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
