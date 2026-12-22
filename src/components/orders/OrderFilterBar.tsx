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
  "All Types",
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
    <div className="bg-white border border-slate-200 rounded-md p-3 sm:p-4 shadow-xs flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
      {/* 1. Search Input */}
      <div className="relative flex-1 min-w-0 sm:min-w-[220px] max-w-xl">
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search By Name, Number, ID, Keyword"
          className="w-full h-10 rounded-full bg-[#F9FAFB] border border-slate-200 pl-4 pr-10 text-xs sm:text-sm text-[#4D4D4D] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#1877F2] transition-colors hover:border-[#1877F2]/70"
        />
        <Search className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#4D4D4D] pointer-events-none" />
      </div>

      {/* 2. Order Status Dropdown (or Locked Status Indicator) */}
      {lockedStatus ? (
        <div className="h-10 rounded-full bg-amber-50 border border-amber-300 px-4 text-xs sm:text-sm font-semibold text-amber-800 flex items-center justify-center gap-2 shadow-2xs shrink-0">
          <Lock className="w-3.5 h-3.5 text-amber-600" />
          <span>Status: {lockedStatus}</span>
        </div>
      ) : (
        <div className="relative w-full sm:w-auto">
          <select
            value={selectedStatus}
            onChange={(e) => onStatusChange(e.target.value as OrderStatus)}
            className="w-full sm:w-auto appearance-none h-10 rounded-full bg-[#F9FAFB] border border-slate-200 pl-4 pr-9 text-xs sm:text-sm text-[#4D4D4D] font-medium focus:outline-none focus:border-[#1877F2] cursor-pointer hover:bg-gray-100 transition-colors hover:border-[#1877F2]/70"
          >
            {STATUS_OPTIONS.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
          <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#4D4D4D] pointer-events-none" />
        </div>
      )}

      {/* 3. Payment / Delivery Type Dropdown */}
      <div className="relative w-full sm:w-auto">
        <select
          value={selectedPaymentType}
          onChange={(e) => onPaymentTypeChange(e.target.value as PaymentTypeFilter)}
          className="w-full sm:w-auto appearance-none h-10 rounded-full bg-[#F9FAFB] border border-slate-200 pl-4 pr-9 text-xs sm:text-sm text-[#4D4D4D] font-medium focus:outline-none focus:border-[#1877F2] cursor-pointer hover:bg-gray-100 transition-colors hover:border-[#1877F2]/70"
        >
          {PAYMENT_TYPE_OPTIONS.map((type) => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#4D4D4D] pointer-events-none" />
      </div>

      {/* 4. Sort By Dropdown */}
      <div className="relative w-full sm:w-auto">
        <select
          value={selectedSort}
          onChange={(e) => onSortChange(e.target.value as OrderSortOption)}
          className="w-full sm:w-auto appearance-none h-10 rounded-full bg-[#F9FAFB] border border-slate-200 pl-4 pr-9 text-xs sm:text-sm text-[#4D4D4D] font-medium focus:outline-none focus:border-[#1877F2] cursor-pointer hover:bg-gray-100 transition-colors hover:border-[#1877F2]/70"
        >
          {SORT_OPTIONS.map((sort) => (
            <option key={sort} value={sort}>
              {sort}
            </option>
          ))}
        </select>
        <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#4D4D4D] pointer-events-none" />
      </div>

      {/* 5. Export Button */}
      <button
        type="button"
        onClick={onExport}
        className="w-full sm:w-auto h-10 rounded-full bg-[#F9FAFB] border border-slate-200 px-5 text-xs sm:text-sm font-medium text-[#4D4D4D] hover:bg-gray-100 flex items-center justify-center gap-2 transition-colors cursor-pointer sm:ml-auto hover:border-[#1877F2]/70 focus-within:border-[#1877F2]"
      >
        <Download className="w-4 h-4 text-[#9CA3AF]" />
        <span>Export</span>
      </button>
    </div>
  );
}
