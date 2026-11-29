"use client";

import React from "react";
import { Sparkles } from "lucide-react";
import { BundleDiscountType } from "./types";
import { ComputedComboFinancials } from "./comboEngine";

interface ComboFormPricingCardProps {
  financials: ComputedComboFinancials;
  bundleDiscountType: BundleDiscountType;
  onDiscountTypeChange: (type: BundleDiscountType) => void;
  bundleDiscountValue: number;
  onDiscountValueChange: (val: number) => void;
  manualStockCap: string;
  onManualStockCapChange: (val: string) => void;
}

export const ComboFormPricingCard: React.FC<ComboFormPricingCardProps> = ({
  financials,
  bundleDiscountType,
  onDiscountTypeChange,
  bundleDiscountValue,
  onDiscountValueChange,
  manualStockCap,
  onManualStockCapChange,
}) => {
  return (
    <div className="bg-white border-2 border-[#AFD8F0] rounded-[6px] p-5 shadow-xs sticky top-20 flex flex-col gap-4">
      <div className="flex items-center gap-2 border-b border-[#E2E8F0] pb-2.5">
        <Sparkles className="w-4 h-4 text-[#1877F2]" />
        <h2 className="text-sm font-bold text-[#1E293B]">
          Live Bundle Pricing Summary
        </h2>
      </div>

      {/* Regular Total */}
      <div className="flex items-center justify-between text-xs py-1">
        <span className="text-[#64748B] font-medium">Combo Regular Total:</span>
        <span className="text-base font-bold text-[#1E293B]">
          {financials.regularTotal.toLocaleString()} ৳
        </span>
      </div>

      {/* Discount Mode Selection */}
      <div>
        <label className="text-xs font-bold text-[#4D4D4D] block mb-1.5">
          Bundle Discount Type
        </label>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => onDiscountTypeChange("fixed")}
            className={`h-8 rounded-[4px] text-xs font-semibold border transition-colors cursor-pointer ${
              bundleDiscountType === "fixed"
                ? "bg-[#1877F2] text-white border-[#1877F2]"
                : "bg-[#F9FAFB] text-[#4D4D4D] border-[#9CA3AF] hover:bg-white"
            }`}
          >
            Fixed (৳)
          </button>
          <button
            type="button"
            onClick={() => onDiscountTypeChange("percentage")}
            className={`h-8 rounded-[4px] text-xs font-semibold border transition-colors cursor-pointer ${
              bundleDiscountType === "percentage"
                ? "bg-[#1877F2] text-white border-[#1877F2]"
                : "bg-[#F9FAFB] text-[#4D4D4D] border-[#9CA3AF] hover:bg-white"
            }`}
          >
            Percentage (%)
          </button>
        </div>
      </div>

      {/* Discount Value Input */}
      <div>
        <label className="text-xs font-bold text-[#4D4D4D] block mb-1">
          Discount Value ({bundleDiscountType === "fixed" ? "৳" : "%"})
        </label>
        <input
          type="number"
          min={0}
          max={bundleDiscountType === "percentage" ? 100 : financials.regularTotal}
          value={bundleDiscountValue}
          onChange={(e) => onDiscountValueChange(Math.max(0, Number(e.target.value)))}
          className="w-full h-9 px-3 rounded-[5px] border border-[#9CA3AF] bg-white text-sm font-bold text-[#1E293B] focus:outline-none focus:border-[#1877F2]"
        />
      </div>

      {/* Financial Breakdown Card */}
      <div className="bg-[#E2EDF4] border border-[#AFD8F0] p-3.5 rounded-[5px] flex flex-col gap-2 text-xs">
        <div className="flex justify-between">
          <span className="text-[#64748B]">Discount Deducted:</span>
          <span className="font-bold text-[#FF3300]">
            -{financials.bundleDiscountAmount.toLocaleString()} ৳
          </span>
        </div>

        <div className="flex justify-between items-baseline border-t border-[#AFD8F0] pt-2">
          <span className="font-bold text-[#1E293B]">Final Combo Price:</span>
          <span className="text-xl font-extrabold text-[#1877F2]">
            {financials.finalPrice.toLocaleString()} ৳
          </span>
        </div>
      </div>

      {/* Stock Breakdown */}
      <div className="border-t border-[#E2E8F0] pt-3 flex flex-col gap-2.5 text-xs">
        <div className="flex justify-between items-center">
          <span className="text-[#64748B]">Component Stock Availability:</span>
          <span className="font-bold text-[#1E293B]">
            {financials.availableStock} combos
          </span>
        </div>

        <div>
          <label className="text-xs font-bold text-[#4D4D4D] block mb-1">
            Manual Stock Cap (Optional Limit)
          </label>
          <input
            type="number"
            min={0}
            placeholder="No limit override"
            value={manualStockCap}
            onChange={(e) => onManualStockCapChange(e.target.value)}
            className="w-full h-8 px-3 rounded-[4px] border border-[#9CA3AF] bg-white text-xs text-[#1E293B] focus:outline-none focus:border-[#1877F2]"
          />
        </div>

        <div className="bg-[#F1F4F7] p-2.5 rounded-[4px] flex justify-between items-center">
          <span className="font-semibold text-[#4D4D4D]">Effective Stock:</span>
          <span className="font-bold text-sm text-[#25D366]">
            {financials.effectiveStock} combos
          </span>
        </div>
      </div>
    </div>
  );
};
