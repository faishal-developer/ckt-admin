"use client";

import React, { useState } from "react";
import {
  Copy,
  Check,
  Percent,
  Truck,
  Zap,
  Package,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { OrderRecord } from "./orderDetailsTypes";

interface OrderCardFinancialBarProps {
  order: OrderRecord;
}

export function OrderCardFinancialBar({ order }: OrderCardFinancialBarProps) {
  const [copiedTracking, setCopiedTracking] = useState(false);

  const handleCopy = (text: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedTracking(true);
    setTimeout(() => setCopiedTracking(false), 1500);
  };

  return (
    <div className="min-h-[39px] rounded-[5px] bg-[#E2E8F0] px-3 py-1.5 flex items-center justify-between flex-wrap gap-2.5">
      {/* Consignment ID Pill */}
      <div className="h-[30px] rounded-[5px] bg-white px-3 flex items-center gap-2 shadow-2xs">
        <span className="text-[#585858]/50 text-xs font-medium">C-ID:</span>
        <span className="text-[#4D4D4D] text-xs font-bold">{order.consignmentId}</span>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handleCopy(order.consignmentId);
          }}
          className="text-[#A8A7A7] hover:text-[#4D4D4D]"
          title="Copy Consignment ID"
        >
          {copiedTracking ? <Check className="w-3.5 h-3.5 text-green-600" /> : <Copy className="w-3.5 h-3.5" />}
        </button>
      </div>

      {/* Delivery & Fraud Metrics Cluster */}
      <div className="text-xs font-medium text-[#4D4D4D] flex items-center divide-x divide-[#4D4D4D]/40">
        <span className="px-2.5 font-semibold text-rose-600">Fraud : 5</span>
        <span className="px-2.5">4 (80%)</span>
        <span className="px-2.5">1 (20%)</span>
        <span className="px-2.5">5 (75%)</span>
        <span className="px-2.5">3</span>
      </div>

      {/* Discount & Subtotal Summary */}
      <div className="flex items-center gap-2 text-xs font-medium text-[#4D4D4D]">
        <span>Discount: {order.discountTk}৳</span>
        <div className="h-[30px] rounded-[5px] bg-white px-3 flex items-center font-semibold text-[#4D4D4D] shadow-2xs">
          {order.subtotalTk}৳
        </div>
      </div>

      {/* 6 Circular Fulfillment Badges */}
      <div className="flex items-center gap-1.5">
        <div className="w-[25px] h-[25px] rounded-full bg-white border border-[#1877F2]/60 text-[#1877F2] flex items-center justify-center shadow-2xs" title="Discount Applied">
          <Percent className="w-3 h-3" />
        </div>
        <div className="w-[25px] h-[25px] rounded-full bg-white border border-[#1877F2]/60 text-[#1877F2] flex items-center justify-center shadow-2xs" title="Courier Handover">
          <Truck className="w-3 h-3" />
        </div>
        <div className="w-[25px] h-[25px] rounded-full bg-white border border-[#1877F2]/60 text-[#1877F2] flex items-center justify-center shadow-2xs" title="Express Delivery">
          <Zap className="w-3 h-3" />
        </div>
        <div className="w-[25px] h-[25px] rounded-full bg-white border border-[#1877F2]/60 text-[#1877F2] flex items-center justify-center shadow-2xs" title="Packaging Ready">
          <Package className="w-3 h-3" />
        </div>
        <div className="w-[25px] h-[25px] rounded-full bg-white border border-[#1877F2]/60 text-[#1877F2] flex items-center justify-center shadow-2xs" title="Warranty Verified">
          <ShieldCheck className="w-3 h-3" />
        </div>
        <div className="w-[25px] h-[25px] rounded-full bg-white border border-[#1877F2]/60 text-[#1877F2] flex items-center justify-center shadow-2xs" title="Assigned Agent">
          <UserCheck className="w-3 h-3" />
        </div>
      </div>
    </div>
  );
}
