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
    <div className="w-full max-w-[1080px] mx-auto min-h-[180px] rounded-[10px] bg-gradient-to-br from-[#1877F2] to-[#822DFF] px-7 py-5 shadow-sm text-white flex flex-col justify-between">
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
      <div className="mt-4 overflow-x-auto pb-1 scrollbar-none">
        <div className="flex items-center justify-between gap-[25px] min-w-[980px]">
          {/* Card 1: Active Product */}
          <button
            type="button"
            onClick={() => onStatusFilterChange?.(null)}
            className={`w-[150px] h-[80px] rounded-[10px] bg-white p-2.5 flex flex-col items-center justify-between shadow-xs transition-transform hover:-translate-y-0.5 cursor-pointer ${
              statusFilter === null ? "ring-2 ring-white/80" : ""
            }`}
          >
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
            onClick={() =>
              onStatusFilterChange?.(
                statusFilter === "in-stock" ? null : "in-stock"
              )
            }
            className={`w-[150px] h-[80px] rounded-[10px] bg-white p-2.5 flex flex-col items-center justify-between shadow-xs transition-transform hover:-translate-y-0.5 cursor-pointer ${
              statusFilter === "in-stock" ? "ring-2 ring-[#25D366]" : ""
            }`}
          >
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
            onClick={() =>
              onStatusFilterChange?.(
                statusFilter === "low-stock" ? null : "low-stock"
              )
            }
            className={`w-[150px] h-[80px] rounded-[10px] bg-white p-2.5 flex flex-col items-center justify-between shadow-xs transition-transform hover:-translate-y-0.5 cursor-pointer ${
              statusFilter === "low-stock" ? "ring-2 ring-[#0059FF]" : ""
            }`}
          >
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
            onClick={() =>
              onStatusFilterChange?.(
                statusFilter === "stock-out" ? null : "stock-out"
              )
            }
            className={`w-[150px] h-[80px] rounded-[10px] bg-white p-2.5 flex flex-col items-center justify-between shadow-xs transition-transform hover:-translate-y-0.5 cursor-pointer ${
              statusFilter === "stock-out" ? "ring-2 ring-[#FF3300]" : ""
            }`}
          >
            <span className="text-[14px] font-semibold text-[#585858]">
              Stock Out
            </span>
            <div className="w-[130px] h-[30px] rounded-[14px] bg-[#FFEAE8] flex items-center justify-center text-[18px] font-bold text-[#FF3300]">
              {stats.stockOutCount}
            </div>
          </button>

          {/* Card 5: Below Qty */}
          <div className="w-[150px] h-[80px] rounded-[10px] bg-white/75 border border-dashed border-white p-2.5 flex flex-col items-center justify-between shadow-xs backdrop-blur-xs">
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
          <div className="w-[150px] h-[80px] rounded-[10px] bg-white/75 border border-dashed border-white p-2.5 flex flex-col items-center justify-between shadow-xs backdrop-blur-xs">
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
