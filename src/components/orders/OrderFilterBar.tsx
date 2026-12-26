"use client";

import React from "react";
import { Search, ChevronDown, Download, Lock } from "lucide-react";
import { OrderStatus, PaymentTypeFilter, OrderSortOption } from "./orderDetailsTypes";

interface OrderFilterBarProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedStatus: OrderStatus;
  onStatusChange: (status: OrderStatus) => void;
  selectedPaymentType: PaymentTypeFilter;
  onPaymentTypeChange: (type: PaymentTypeFilter) => void;
  selectedSort: OrderSortOption;
  onSortChange: (sort: OrderSortOption) => void;
  onExport: () => void;
  lockedStatus?: OrderStatus;
}

const STATUS_OPTIONS: OrderStatus[] = [
  "All Orders",
  "Pending",
  "Approved",
  "On Hold",
  "Processing",
  "Shipped",
  "Delivered",
  "Partial",
  "Cancel",
  "Returned",
  "Lost & Damage",
  "Refund / Warranty",
];

const PAYMENT_TYPE_OPTIONS: PaymentTypeFilter[] = [
  "Full COD",
  "Delivery",
  "Partial",
  "Pre-Paid",
];

const SORT_OPTIONS: OrderSortOption[] = [
  "Newest First",
  "Oldest First",
  "Highest Amount",
  "Lowest Amount",
];

export function OrderFilterBar({
  searchQuery,
  onSearchChange,
  selectedStatus,
  onStatusChange,
  selectedPaymentType,
  onPaymentTypeChange,
  selectedSort,
  onSortChange,
  onExport,
  lockedStatus,
}: OrderFilterBarProps) {
  return (
    <div className="w-full bg-white border border-slate-200 rounded-[5px] p-2.5 sm:p-3 space-y-2.5 shadow-xs">
      {/* Row 1: Search | Sort By | Export */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2.5">
        {/* Search Input */}
        <div className="relative flex-1 min-w-0 max-w-[660px]">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search By Name, Number, ID, Keyword"
            className="w-full h-[38px] rounded-full bg-[#F9FAFB] border border-slate-200 pl-4 pr-10 text-xs sm:text-sm text-[#4D4D4D] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#1877F2] transition-colors hover:border-[#1877F2]/70"
          />
          <Search className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#4D4D4D] pointer-events-none" />
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          {/* Sort By Select */}
          <div className="relative flex-1 sm:flex-none sm:min-w-[200px]">
            <select
              value={selectedSort}
              onChange={(e) => onSortChange(e.target.value as OrderSortOption)}
              aria-label="Sort orders"
              className="w-full appearance-none h-[38px] rounded-full bg-[#F9FAFB] border border-slate-200 pl-4 pr-9 text-xs sm:text-sm text-[#4D4D4D] font-medium focus:outline-none focus:border-[#1877F2] cursor-pointer hover:bg-gray-100 transition-colors hover:border-[#1877F2]/70"
            >
              {SORT_OPTIONS.map((sort) => (
                <option key={sort} value={sort}>
                  {sort}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#4D4D4D] pointer-events-none" />
          </div>

          {/* Export Button */}
          <button
            type="button"
            onClick={onExport}
            className="h-[38px] rounded-full bg-[#F9FAFB] border border-slate-200 px-5 text-xs sm:text-sm font-medium text-[#4D4D4D] hover:bg-gray-100 flex items-center justify-center gap-2 transition-colors cursor-pointer hover:border-[#1877F2]/70 shrink-0"
          >
            <span>Export</span>
            <Download className="w-4 h-4 text-[#9CA3AF]" />
          </button>
        </div>
      </div>

      {/* Row 2: Status Pill Grid (replaces dropdown) */}
      {lockedStatus ? (
        <div className="w-full rounded-[5px] bg-[#F9FAFB] px-3 py-2 flex items-center">
          <div className="h-[34px] rounded-full bg-amber-50 border border-amber-300 px-4 text-xs sm:text-sm font-semibold text-amber-800 flex items-center justify-center gap-2 shadow-2xs">
            <Lock className="w-3.5 h-3.5 text-amber-600" />
            <span>Status: {lockedStatus}</span>
          </div>
        </div>
      ) : (
        <div className="w-full rounded-[5px] bg-[#F9FAFB] p-2.5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
          {STATUS_OPTIONS.map((status) => {
            const isActive = selectedStatus === status;
            return (
              <button
                key={status}
                type="button"
                onClick={() => onStatusChange(status)}
                className={`h-[36px] px-3 rounded-full text-xs sm:text-[13px] font-semibold transition-colors cursor-pointer border truncate flex items-center justify-center ${
                  isActive
                    ? "bg-[#1877F2] text-white border-[#1877F2] shadow-2xs"
                    : "bg-white text-[#4D4D4D] border-slate-200 hover:bg-slate-50 hover:border-[#1877F2]/60"
                }`}
              >
                {status}
              </button>
            );
          })}
        </div>
      )}

      {/* Row 3: Payment Type Pills (replaces dropdown; click active again to reset to All Types) */}
      <div className="w-full px-1 pt-0.5 grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-5">
        {PAYMENT_TYPE_OPTIONS.map((type) => {
          const isActive = selectedPaymentType === type;
          return (
            <button
              key={type}
              type="button"
              onClick={() =>
                onPaymentTypeChange(isActive ? "All Types" : type)
              }
              className={`h-[34px] px-4 rounded-full text-xs sm:text-[13px] font-semibold transition-colors cursor-pointer border flex items-center justify-center ${
                isActive
                  ? "bg-[#1877F2] text-white border-[#1877F2] shadow-2xs"
                  : "bg-[#F9FAFB] text-[#4D4D4D] border-slate-200 hover:bg-slate-100 hover:border-[#1877F2]/60"
              }`}
            >
              {type}
            </button>
          );
        })}
      </div>
    </div>
  );
}
