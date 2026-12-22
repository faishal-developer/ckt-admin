"use client";

import React, { useState } from "react";
import { X, Copy, Check, Truck } from "lucide-react";
import { OrderRecord } from "./orderDetailsTypes";

interface OrderShareModalProps {
  order: OrderRecord | null;
  onClose: () => void;
}

export function OrderShareModal({ order, onClose }: OrderShareModalProps) {
  const [copied, setCopied] = useState(false);

  if (!order) return null;

  const trackingUrl = `https://track.circuitpointbd.com/orders/${order.orderNumber}?cid=${order.consignmentId.replace("#", "")}`;

  const handleCopyLink = () => {
    navigator.clipboard?.writeText(trackingUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/40 backdrop-blur-2xs flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-lg shadow-xl border border-gray-200 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="px-5 py-4 bg-[#F8FAFC] border-b border-gray-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Truck className="w-4 h-4 text-[#1877F2]" />
            <h3 className="text-base font-bold text-[#0C3B79]">
              Consignment & Tracking Link
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-gray-500 hover:bg-gray-200"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 space-y-4 text-xs text-[#4D4D4D]">
          <div>
            <label className="block font-semibold text-[#4D4D4D] mb-1">
              Consignment Tracking ID
            </label>
            <div className="p-2.5 rounded bg-gray-50 border border-gray-200 flex items-center justify-between font-bold text-[#1877F2]">
              <span>{order.consignmentId}</span>
              <span className="text-[11px] font-semibold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">
                Active Courier
              </span>
            </div>
          </div>

          <div>
            <label className="block font-semibold text-[#4D4D4D] mb-1">
              Shareable Customer Tracking URL
            </label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                readOnly
                value={trackingUrl}
                className="w-full h-9 px-3 rounded border border-slate-200 text-xs bg-gray-50 text-gray-600 focus:outline-none"
              />
              <button
                type="button"
                onClick={handleCopyLink}
                className="h-9 px-3 rounded bg-[#1877F2] text-white font-bold text-xs hover:bg-[#1664D9] flex items-center gap-1 shrink-0"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
          </div>

          <p className="text-[11px] text-gray-500">
            Customers can follow live delivery updates and courier dispatch stages via this tracking link.
          </p>

          <div className="pt-2 flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded text-xs font-semibold text-gray-600 hover:bg-gray-100"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
