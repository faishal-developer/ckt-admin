"use client";

import React from "react";
import Link from "next/link";
import {
  Package,
  AlertTriangle,
  FileEdit,
  Ban,
  Boxes,
  Plus,
} from "lucide-react";
import { ProductFilterTab, ProductStatusKpi } from "./types";

interface ProductStatusCardsProps {
  activeTab: ProductFilterTab;
  onSelectTab: (tab: ProductFilterTab) => void;
  kpiCounts: ProductStatusKpi;
  onAddProductClick?: () => void;
  children?: React.ReactNode;
}

export const ProductStatusCards: React.FC<ProductStatusCardsProps> = ({
  activeTab,
  onSelectTab,
  kpiCounts,
  onAddProductClick,
  children,
}) => {
  return (
    <div className="w-full flex flex-col xl:flex-row items-stretch xl:items-start justify-between gap-4">
      {/* Left/Main Panel (max-w-[1080px]) */}
      <div className="w-full xl:max-w-[1080px] bg-white border border-slate-200 rounded-[5px] p-2.5 shadow-xs space-y-2.5">
        {/* Status KPI Filter Bar */}
        <div className="w-full bg-[#F9FAFB] rounded-[5px] p-2.5 flex items-center gap-3 sm:gap-4 overflow-x-auto no-scrollbar">
          {/* 1. All Product (Default Active) */}
          <button
            type="button"
            onClick={() => onSelectTab("ALL")}
            className={`w-[150px] h-[80px] rounded-[5px] p-3 flex flex-col justify-between shrink-0 transition-all text-left cursor-pointer ${
              activeTab === "ALL"
                ? "bg-[#1877F2] text-white border border-white shadow-xs"
                : "bg-white text-[#4D4D4D] border border-slate-200 hover:border-[#1877F2]"
            }`}
          >
            <div className="flex items-center gap-2">
              <Package className={`w-4 h-4 ${activeTab === "ALL" ? "text-white" : "text-[#1877F2]"}`} />
              <span className={`text-[13px] font-semibold ${activeTab === "ALL" ? "text-white" : "text-[#4D4D4D]"}`}>
                All Product
              </span>
            </div>
            <span className={`text-xl font-bold tracking-tight ${activeTab === "ALL" ? "text-white" : "text-[#4D4D4D]"}`}>
              {kpiCounts.all}
            </span>
          </button>

          {/* 2. Active */}
          <button
            type="button"
            onClick={() => onSelectTab("ACTIVE")}
            className={`w-[150px] h-[80px] rounded-[5px] p-3 flex flex-col justify-between shrink-0 transition-all text-left cursor-pointer ${
              activeTab === "ACTIVE"
                ? "bg-[#1877F2] text-white border border-white shadow-xs"
                : "bg-white text-[#4D4D4D] border border-slate-200 hover:border-[#1877F2]"
            }`}
          >
            <div className="flex items-center gap-2">
              <Package className={`w-4 h-4 ${activeTab === "ACTIVE" ? "text-white" : "text-[#1877F2]"}`} />
              <span className={`text-[13px] font-semibold ${activeTab === "ACTIVE" ? "text-white" : "text-[#4D4D4D]"}`}>
                Active
              </span>
            </div>
            <span className={`text-xl font-bold tracking-tight ${activeTab === "ACTIVE" ? "text-white" : "text-[#4D4D4D]"}`}>
              {kpiCounts.active}
            </span>
          </button>

          {/* 3. In-Active */}
          <button
            type="button"
            onClick={() => onSelectTab("INACTIVE")}
            className={`w-[150px] h-[80px] rounded-[5px] p-3 flex flex-col justify-between shrink-0 transition-all text-left cursor-pointer ${
              activeTab === "INACTIVE"
                ? "bg-[#1877F2] text-white border border-white shadow-xs"
                : "bg-white text-[#4D4D4D] border border-slate-200 hover:border-[#1877F2]"
            }`}
          >
            <div className="flex items-center gap-2">
              <AlertTriangle className={`w-4 h-4 ${activeTab === "INACTIVE" ? "text-white" : "text-[#D97706]"}`} />
              <span className={`text-[13px] font-semibold ${activeTab === "INACTIVE" ? "text-white" : "text-[#4D4D4D]"}`}>
                In-Active
              </span>
            </div>
            <span className={`text-xl font-bold tracking-tight ${activeTab === "INACTIVE" ? "text-white" : "text-[#4D4D4D]"}`}>
              {kpiCounts.inactive}
            </span>
          </button>

          {/* 4. Draft */}
          <button
            type="button"
            onClick={() => onSelectTab("DRAFT")}
            className={`w-[150px] h-[80px] rounded-[5px] p-3 flex flex-col justify-between shrink-0 transition-all text-left cursor-pointer ${
              activeTab === "DRAFT"
                ? "bg-[#1877F2] text-white border border-white shadow-xs"
                : "bg-white text-[#4D4D4D] border border-slate-200 hover:border-[#1877F2]"
            }`}
          >
            <div className="flex items-center gap-2">
              <FileEdit className={`w-4 h-4 ${activeTab === "DRAFT" ? "text-white" : "text-[#4D4D4D]"}`} />
              <span className={`text-[13px] font-semibold ${activeTab === "DRAFT" ? "text-white" : "text-[#4D4D4D]"}`}>
                Draft
              </span>
            </div>
            <span className={`text-xl font-bold tracking-tight ${activeTab === "DRAFT" ? "text-white" : "text-[#4D4D4D]"}`}>
              {kpiCounts.draft}
            </span>
          </button>

          {/* 5. Delete */}
          <button
            type="button"
            onClick={() => onSelectTab("DELETE")}
            className={`w-[150px] h-[80px] rounded-[5px] p-3 flex flex-col justify-between shrink-0 transition-all text-left cursor-pointer ${
              activeTab === "DELETE"
                ? "bg-[#1877F2] text-white border border-white shadow-xs"
                : "bg-white text-[#4D4D4D] border border-slate-200 hover:border-[#1877F2]"
            }`}
          >
            <div className="flex items-center gap-2">
              <Ban className={`w-4 h-4 ${activeTab === "DELETE" ? "text-white" : "text-[#FF3300]"}`} />
              <span className={`text-[13px] font-semibold ${activeTab === "DELETE" ? "text-white" : "text-[#4D4D4D]"}`}>
                Delete
              </span>
            </div>
            <span className={`text-xl font-bold tracking-tight ${activeTab === "DELETE" ? "text-white" : "text-[#4D4D4D]"}`}>
              {kpiCounts.deleted}
            </span>
          </button>

          {/* 6. View Stock */}
          <button
            type="button"
            onClick={() => onSelectTab("VIEW_STOCK")}
            className={`w-[150px] h-[80px] rounded-[5px] p-3 flex flex-col items-center justify-center shrink-0 transition-all text-center cursor-pointer ${
              activeTab === "VIEW_STOCK"
                ? "bg-[#1877F2] text-white border border-white shadow-xs"
                : "bg-white text-[#4D4D4D] border border-slate-200 hover:border-[#1877F2]"
            }`}
          >
            <span className={`text-[13px] font-semibold ${activeTab === "VIEW_STOCK" ? "text-white" : "text-[#4D4D4D]"}`}>
              View Stock
            </span>
            <Boxes className={`w-5 h-5 mt-1.5 ${activeTab === "VIEW_STOCK" ? "text-white" : "text-[#4D4D4D]"}`} />
          </button>
        </div>

        {/* Search, Filter & Export Toolbar inside Left/Main Panel */}
        {children}
      </div>

      {/* Right Header Action Area (Aligning to 1340px grid) */}
      <div className="w-full xl:w-auto xl:flex-1 flex justify-start sm:justify-end shrink-0 self-center xl:self-start pt-1">
        {onAddProductClick ? (
          <button
            type="button"
            onClick={onAddProductClick}
            className="h-[44px] px-5 rounded-[6px] bg-[#1877F2] hover:bg-[#1565D8] text-white font-semibold flex items-center gap-2 shadow-sm transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            <span>+ Add Product</span>
          </button>
        ) : (
          <Link
            href="/products/add"
            className="h-[44px] px-5 rounded-[6px] bg-[#1877F2] hover:bg-[#1565D8] text-white font-semibold flex items-center gap-2 shadow-sm transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            <span>+ Add Product</span>
          </Link>
        )}
      </div>
    </div>
  );
};
