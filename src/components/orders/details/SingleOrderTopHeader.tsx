"use client";

import React, { useState } from "react";
import {
  ShoppingBag,
  Copy,
  Check,
  Clock,
  Pencil,
  Download,
  Share2,
  MoreVertical,
  Printer,
  XCircle,
  CopyCheck,
} from "lucide-react";

interface SingleOrderTopHeaderProps {
  orderId: string;
  customerId: string;
  orderTimestamp: string;
  status: string;
  onStatusChange: (status: "Pending" | "Approved" | "Processing" | "Shipped" | "Delivered" | "Cancel" | "On Hold") => void;
  isEditMode: boolean;
  onToggleEditMode: () => void;
  onPrint?: () => void;
  onExport?: () => void;
  onShare?: () => void;
}

export function SingleOrderTopHeader({
  orderId,
  customerId,
  orderTimestamp,
  status,
  onStatusChange,
  isEditMode,
  onToggleEditMode,
  onPrint = () => window.print?.(),
  onExport = () => alert("Exporting order data..."),
  onShare = () => {
    if (navigator.share) {
      navigator.share({ title: `Order ${orderId}`, url: window.location.href }).catch(() => {});
    } else {
      navigator.clipboard?.writeText(window.location.href);
      alert("Order link copied to clipboard!");
    }
  },
}: SingleOrderTopHeaderProps) {
  const [copiedOrderId, setCopiedOrderId] = useState(false);
  const [copiedCustomerId, setCopiedCustomerId] = useState(false);
  const [showStatusMenu, setShowStatusMenu] = useState(false);
  const [showMoreMenu, setShowMoreMenu] = useState(false);

  const handleCopy = (text: string, type: "order" | "customer") => {
    navigator.clipboard?.writeText(text);
    if (type === "order") {
      setCopiedOrderId(true);
      setTimeout(() => setCopiedOrderId(false), 1500);
    } else {
      setCopiedCustomerId(true);
      setTimeout(() => setCopiedCustomerId(false), 1500);
    }
  };

  const STATUS_LIST: Array<"Pending" | "Approved" | "Processing" | "Shipped" | "Delivered" | "Cancel" | "On Hold"> = [
    "Pending",
    "Approved",
    "Processing",
    "Shipped",
    "Delivered",
    "Cancel",
    "On Hold",
  ];

  return (
    <div className="w-full min-h-[80px] rounded-[5px] bg-[#E2E8F0] p-3.5 flex flex-wrap items-center justify-between gap-3 shadow-xs">
      {/* 1. Left Cluster */}
      <div className="flex items-center flex-wrap gap-3">
        {/* Order Icon Box */}
        <div className="w-[60px] h-[60px] rounded-[5px] bg-[#1877F2] text-white flex items-center justify-center shrink-0 shadow-xs">
          <ShoppingBag className="w-7 h-7 stroke-[2]" />
        </div>

        {/* Order Identity & Customer ID */}
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold text-[#4D4D4D] tracking-tight">
              {orderId}
            </span>
            <button
              type="button"
              onClick={() => handleCopy(orderId, "order")}
              className="text-[#A8A7A7] hover:text-[#4D4D4D] transition-colors p-0.5"
              title="Copy Order ID"
            >
              {copiedOrderId ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4" />}
            </button>

            {/* Customer ID Badge */}
            <div className="h-[28px] rounded-[5px] bg-white px-2.5 flex items-center gap-1.5 shadow-2xs border border-[#CBD5E1]">
              <span className="text-xs font-bold text-[#4D4D4D]">
                C-ID: {customerId}
              </span>
              <button
                type="button"
                onClick={() => handleCopy(customerId, "customer")}
                className="text-[#A8A7A7] hover:text-[#4D4D4D] transition-colors"
                title="Copy Customer ID"
              >
                {copiedCustomerId ? <Check className="w-3.5 h-3.5 text-green-600" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          {/* Timestamp Metadata */}
          <div className="flex items-center gap-1.5 text-xs text-[#4D4D4D] font-medium">
            <Clock className="w-3.5 h-3.5 text-[#64748B]" />
            <span>{orderTimestamp}</span>
          </div>
        </div>
      </div>

      {/* 2. Center/Right Actions */}
      <div className="flex items-center flex-wrap gap-2.5 relative">
        {/* Order Status Pill */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setShowStatusMenu(!showStatusMenu)}
            className="h-[30px] px-4 rounded-[15px] bg-[#FF00FF] text-white font-bold text-xs flex items-center justify-center shadow-xs hover:brightness-105 transition-all"
          >
            {status}
          </button>

          {/* Status Dropdown */}
          {showStatusMenu && (
            <div className="absolute left-0 top-[36px] z-50 w-36 bg-white rounded-lg shadow-xl border border-gray-200 py-1 text-xs font-semibold animate-in fade-in">
              {STATUS_LIST.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => {
                    onStatusChange(s);
                    setShowStatusMenu(false);
                  }}
                  className={`w-full px-3 py-1.5 text-left hover:bg-gray-100 flex items-center justify-between ${
                    status === s ? "text-[#1877F2] font-bold bg-blue-50/50" : "text-[#4D4D4D]"
                  }`}
                >
                  <span>{s}</span>
                  {status === s && <Check className="w-3.5 h-3.5" />}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Primary CTA: Edit Order */}
        <button
          type="button"
          onClick={onToggleEditMode}
          className={`h-[32px] px-4 rounded-[5px] font-bold text-xs flex items-center gap-1.5 transition-all shadow-xs ${
            isEditMode
              ? "bg-[#22B573] text-white ring-2 ring-[#22B573]/30"
              : "bg-[#1877F2] text-white hover:bg-[#1664D9]"
          }`}
        >
          <Pencil className="w-3.5 h-3.5" />
          <span>{isEditMode ? "Finish Editing" : "Edit Order"}</span>
        </button>

        {/* Utility Icon 1: Export Image / Receipt */}
        <button
          type="button"
          onClick={onExport}
          className="w-[30px] h-[30px] rounded-[5px] bg-[#F9FAFB] border border-[#CBD5E1] text-[#4D4D4D] hover:bg-white flex items-center justify-center shadow-2xs transition-colors"
          title="Export / Download Receipt"
        >
          <Download className="w-4 h-4 text-[#4D4D4D]" />
        </button>

        {/* Utility Icon 2: Share Order Link */}
        <button
          type="button"
          onClick={onShare}
          className="w-[30px] h-[30px] rounded-[5px] bg-[#F9FAFB] border border-[#CBD5E1] text-[#4D4D4D] hover:bg-white flex items-center justify-center shadow-2xs transition-colors"
          title="Share Order Link"
        >
          <Share2 className="w-4 h-4 text-[#4D4D4D]" />
        </button>

        {/* Utility Icon 3: More Actions */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setShowMoreMenu(!showMoreMenu)}
            className="w-[30px] h-[30px] rounded-[5px] bg-[#F9FAFB] border border-[#CBD5E1] text-[#4D4D4D] hover:bg-white flex items-center justify-center shadow-2xs transition-colors"
            title="More Options"
          >
            <MoreVertical className="w-4 h-4 text-[#4D4D4D]" />
          </button>

          {showMoreMenu && (
            <div className="absolute right-0 top-[36px] z-50 w-44 bg-white rounded-lg shadow-xl border border-gray-200 py-1 text-xs font-medium animate-in fade-in text-[#4D4D4D]">
              <button
                type="button"
                onClick={() => {
                  setShowMoreMenu(false);
                  onPrint();
                }}
                className="w-full px-3 py-2 text-left hover:bg-gray-100 flex items-center gap-2"
              >
                <Printer className="w-3.5 h-3.5 text-[#1877F2]" />
                <span>Print Invoice</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowMoreMenu(false);
                  onStatusChange("Cancel");
                }}
                className="w-full px-3 py-2 text-left hover:bg-gray-100 flex items-center gap-2 text-rose-600"
              >
                <XCircle className="w-3.5 h-3.5" />
                <span>Cancel Order</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowMoreMenu(false);
                  alert("Order duplicated as draft O-126!");
                }}
                className="w-full px-3 py-2 text-left hover:bg-gray-100 flex items-center gap-2"
              >
                <CopyCheck className="w-3.5 h-3.5 text-gray-500" />
                <span>Duplicate Order</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
