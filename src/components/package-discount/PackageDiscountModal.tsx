"use client";

import React from "react";
import { X, Package } from "lucide-react";
import { PackageDiscountRow } from "./types";

interface PackageDiscountModalProps {
  packageItem: PackageDiscountRow | null;
  onClose: () => void;
  onToggleStatus?: (id: string) => void;
}

export const PackageDiscountModal: React.FC<PackageDiscountModalProps> = ({
  packageItem,
  onClose,
  onToggleStatus,
}) => {
  if (!packageItem) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-[10px] w-full max-w-[560px] shadow-2xl border border-[#E2E8F0] overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-[#1877F2] to-[#822DFF] p-5 text-white flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs uppercase tracking-wider font-bold bg-white/20 px-2 py-0.5 rounded">
                {packageItem.packageCode}
              </span>
              <span className="w-[28px] h-[18px] rounded-[9px] bg-[#DBE5FF] text-[11px] font-bold text-[#0059FF] flex items-center justify-center">
                {packageItem.bundleCount}
              </span>
            </div>
            <h2 className="text-lg font-bold mt-1">{packageItem.packageName}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-4 text-sm max-h-[70vh] overflow-y-auto">
          {/* Status & Discount Banner */}
          <div className="flex items-center justify-between bg-[#F9FAFB] p-3 rounded-[6px] border border-[#E2E8F0]">
            <div>
              <span className="text-xs text-[#808080] block font-medium">Status</span>
              <span
                className={`inline-block mt-0.5 px-3 py-1 rounded-full text-xs font-bold ${
                  packageItem.isActive
                    ? "bg-[#E8FFEA] text-[#25D366]"
                    : "bg-[#FFEAE8] text-[#FF3300]"
                }`}
              >
                {packageItem.isActive ? "Active Bundle" : "Inactive"}
              </span>
            </div>
            <div className="text-right">
              <span className="text-xs text-[#808080] block font-medium">Discount Scheme</span>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="px-2.5 py-0.5 rounded-full bg-[#DBE5FF] text-[#0059FF] text-xs font-bold">
                  {packageItem.discountTypeLabel}
                </span>
                <span className="font-bold text-[#4D4D4D] text-sm">
                  {packageItem.discountValue} ৳ Off
                </span>
              </div>
            </div>
          </div>

          {/* Pricing Box */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-[#FFEAE8]/30 p-3 rounded-[6px] border border-[#FF3300]/20">
              <span className="text-xs text-[#808080] block">Regular / Original Price</span>
              <span className="text-lg font-bold text-[#FF3300] mt-0.5 block">
                {packageItem.regularPrice.toLocaleString()} <span className="text-xs text-[#BFBFBF]">৳</span>
              </span>
            </div>
            <div className="bg-[#E8FFEA]/30 p-3 rounded-[6px] border border-[#25D366]/20">
              <span className="text-xs text-[#808080] block">Bundle Package Price</span>
              <span className="text-lg font-bold text-[#4D4D4D] mt-0.5 block">
                {packageItem.packagePrice.toLocaleString()} <span className="text-xs text-[#BFBFBF]">৳</span>
              </span>
            </div>
          </div>

          {/* Bundled Products List */}
          <div>
            <span className="text-xs font-bold text-[#4D4D4D] uppercase tracking-wide flex items-center gap-1.5 mb-2">
              <Package className="w-4 h-4 text-[#1877F2]" /> Products in this Package ({packageItem.bundleCount})
            </span>
            <div className="space-y-2">
              {packageItem.bundledProducts.map((p, idx) => (
                <div
                  key={p.id}
                  className="bg-[#F9FAFB] p-2.5 rounded-[6px] border border-[#E2E8F0] flex items-center justify-between text-xs"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-6 h-6 rounded bg-[#F1F4F7] text-[#4D4D4D] font-bold flex items-center justify-center text-[11px]">
                      {idx + 1}
                    </div>
                    <div>
                      <span className="font-semibold text-[#4D4D4D] block">{p.name}</span>
                      <span className="text-[11px] text-[#808080] block">{p.sku}</span>
                    </div>
                  </div>
                  <span className="font-bold text-[#4D4D4D]">
                    {p.price} <span className="text-[#BFBFBF]">৳</span>
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-[#F9FAFB] px-6 py-3.5 border-t border-[#E2E8F0] flex items-center justify-between">
          {onToggleStatus ? (
            <button
              type="button"
              onClick={() => onToggleStatus(packageItem.id)}
              className="text-xs font-bold text-[#1877F2] hover:underline cursor-pointer"
            >
              Toggle Active Status
            </button>
          ) : (
            <span className="text-xs text-[#808080]">ID: {packageItem.id}</span>
          )}
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-full bg-[#1877F2] text-white font-semibold text-xs hover:bg-[#1877F2]/90 transition-colors shadow-sm cursor-pointer"
          >
            Close Details
          </button>
        </div>
      </div>
    </div>
  );
};
