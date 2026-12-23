"use client";

import React from "react";
import { Plus, Search, Trash2 } from "lucide-react";
import { ProjectProductStatusFilter } from "./types";

interface AssignedProductsToolbarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  statusFilter: ProjectProductStatusFilter;
  onCycleStatus: () => void;
  selectedCount: number;
  onBulkRemove: () => void;
  onAddProductClick: () => void;
  disabled?: boolean;
}

export const AssignedProductsToolbar: React.FC<AssignedProductsToolbarProps> = ({
  searchQuery,
  onSearchChange,
  statusFilter,
  onCycleStatus,
  selectedCount,
  onBulkRemove,
  onAddProductClick,
  disabled = false,
}) => {
  const statusLabel =
    statusFilter === "all" ? "Status: All" : statusFilter === "active" ? "Status: Active" : "Status: Inactive";

  return (
    <div className="w-full min-h-[60px] border border-slate-200 rounded-[5px] bg-white px-3 py-2 flex flex-wrap items-center justify-between gap-3">
      <div className="flex flex-wrap items-center gap-2.5 flex-1 min-w-[260px]">
        {/* Search Input */}
        <div className="relative flex-1 min-w-[220px] max-w-[380px]">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search By ID or Name or SKU"
            disabled={disabled}
            className="w-full h-[34px] rounded-full bg-[#F9FAFB] border border-slate-200 pl-4 pr-10 text-xs text-[#4D4D4D] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#1877F2] hover:border-[#1877F2]/70 transition-colors"
          />
          <Search className="w-4 h-4 text-[#9CA3AF] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>

        {/* Status Filter Toggle */}
        <button
          type="button"
          onClick={onCycleStatus}
          disabled={disabled}
          className={`h-[40px] px-4 rounded-full border text-xs font-semibold transition-colors cursor-pointer ${
            statusFilter === "active"
              ? "bg-[#25D366]/10 border-[#25D366] text-[#25D366]"
              : statusFilter === "inactive"
              ? "bg-[#FF3300]/10 border-[#FF3300] text-[#FF3300]"
              : "bg-[#F9FAFB] border-slate-200 text-[#4D4D4D] hover:border-[#1877F2]"
          }`}
        >
          {statusLabel}
        </button>

        {/* Bulk Remove */}
        <button
          type="button"
          onClick={onBulkRemove}
          disabled={disabled || selectedCount === 0}
          className="h-[40px] px-4 rounded-full bg-[#F9FAFB] border border-slate-200 text-xs font-semibold text-[#4D4D4D] hover:border-[#FF3300] hover:text-[#FF3300] disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Remove</span>
        </button>

        {/* Selection Counter Box */}
        <div className="h-[40px] px-3.5 rounded-[5px] bg-white border border-slate-200 flex items-center justify-center text-xs font-semibold text-[#4D4D4D]">
          {selectedCount} Select
        </div>
      </div>

      {/* Primary CTA + Add Product */}
      <button
        type="button"
        onClick={onAddProductClick}
        disabled={disabled}
        className="h-[40px] px-5 rounded-[5px] bg-[#1877F2] hover:bg-[#1565D8] disabled:opacity-50 text-white text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
      >
        <Plus className="w-4 h-4" />
        <span>Add Product</span>
      </button>
    </div>
  );
};
