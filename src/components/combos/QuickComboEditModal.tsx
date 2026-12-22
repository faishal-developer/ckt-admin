"use client";

import React, { useState } from "react";
import { X, Check } from "lucide-react";
import { BundleDiscountType, ComboPackage } from "./types";
import { computeComboPricing } from "./comboEngine";

interface QuickComboEditModalProps {
  combo: ComboPackage | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (
    comboId: string,
    discountType: BundleDiscountType,
    discountValue: number,
    manualStockCap: number | null
  ) => void;
}

export const QuickComboEditModal: React.FC<QuickComboEditModalProps> = ({
  combo,
  isOpen,
  onClose,
  onSave,
}) => {
  const [discountType, setDiscountType] = useState<BundleDiscountType>(
    combo?.bundleDiscountType || "fixed"
  );
  const [discountValue, setDiscountValue] = useState<number>(
    combo?.bundleDiscountValue ?? 0
  );
  const [manualStockCap, setManualStockCap] = useState<string>(
    combo?.manualStockCap !== null && combo?.manualStockCap !== undefined
      ? String(combo.manualStockCap)
      : ""
  );

  if (!isOpen || !combo) return null;

  const parsedStockCap =
    manualStockCap.trim() === "" ? null : Math.max(0, parseInt(manualStockCap, 10) || 0);

  const preview = computeComboPricing(
    combo.items,
    discountType,
    discountValue,
    parsedStockCap
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(combo.id, discountType, discountValue, parsedStockCap);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-2xs p-4">
      <div className="bg-white w-full max-w-md rounded-[8px] border border-[#E2E8F0] shadow-xl overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Modal Header */}
        <div className="bg-[#F9FAFB] border-b border-[#E2E8F0] px-5 py-3.5 flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-[#1E293B]">
              Quick Price & Stock Edit
            </h3>
            <p className="text-xs text-[#64748B]">
              {combo.cId} — {combo.title}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-7 h-7 rounded-full bg-gray-100 hover:bg-gray-200 text-[#4D4D4D] flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Body */}
        <form onSubmit={handleSubmit} className="p-5 flex flex-col gap-4">
          {/* Bundle Regular Total (Locked Sum) */}
          <div className="bg-[#F1F4F7] p-3 rounded-[5px] flex items-center justify-between text-xs">
            <span className="text-[#64748B] font-medium">Combo Regular Total:</span>
            <span className="font-bold text-[#1E293B]">
              {preview.regularTotal.toLocaleString()} ৳
            </span>
          </div>

          {/* Discount Type Toggle */}
          <div>
            <label className="text-xs font-bold text-[#4D4D4D] block mb-1.5">
              Bundle Discount Mode
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setDiscountType("fixed")}
                className={`h-9 rounded-[5px] text-xs font-semibold border transition-colors cursor-pointer ${
                  discountType === "fixed"
                    ? "bg-[#1877F2] text-white border-[#1877F2]"
                    : "bg-white text-[#4D4D4D] border-slate-200 hover:bg-gray-50"
                }`}
              >
                Fixed Amount (৳)
              </button>
              <button
                type="button"
                onClick={() => setDiscountType("percentage")}
                className={`h-9 rounded-[5px] text-xs font-semibold border transition-colors cursor-pointer ${
                  discountType === "percentage"
                    ? "bg-[#1877F2] text-white border-[#1877F2]"
                    : "bg-white text-[#4D4D4D] border-slate-200 hover:bg-gray-50"
                }`}
              >
                Percentage (%)
              </button>
            </div>
          </div>

          {/* Discount Value Input */}
          <div>
            <label className="text-xs font-bold text-[#4D4D4D] block mb-1">
              {discountType === "fixed" ? "Discount Value (৳)" : "Discount Percentage (%)"}
            </label>
            <input
              type="number"
              min={0}
              max={discountType === "percentage" ? 100 : preview.regularTotal}
              value={discountValue}
              onChange={(e) => setDiscountValue(Math.max(0, Number(e.target.value)))}
              className="w-full h-10 px-3 rounded-[5px] border border-slate-200 bg-white text-sm font-semibold text-[#1E293B] focus:outline-none focus:border-[#1877F2]"
            />
          </div>

          {/* Manual Stock Cap Input */}
          <div>
            <label className="text-xs font-bold text-[#4D4D4D] block mb-1">
              Manual Stock Cap (Optional)
            </label>
            <input
              type="number"
              min={0}
              placeholder={`Default calculated: ${preview.availableStock}`}
              value={manualStockCap}
              onChange={(e) => setManualStockCap(e.target.value)}
              className="w-full h-10 px-3 rounded-[5px] border border-slate-200 bg-white text-sm text-[#1E293B] focus:outline-none focus:border-[#1877F2]"
            />
            <p className="text-[10px] text-[#64748B] mt-1">
              Component stock limits availability to {preview.availableStock} combos.
            </p>
          </div>

          {/* Live Recalculated Summary Card */}
          <div className="bg-[#E2EDF4] border border-[#AFD8F0] p-3 rounded-[5px] text-xs flex flex-col gap-1.5">
            <div className="flex justify-between">
              <span className="text-[#64748B]">Discount Deducted:</span>
              <span className="font-bold text-[#FF3300]">
                -{preview.bundleDiscountAmount.toLocaleString()} ৳
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#64748B]">Final Selling Price:</span>
              <span className="font-extrabold text-[#1877F2] text-sm">
                {preview.finalPrice.toLocaleString()} ৳
              </span>
            </div>
            <div className="flex justify-between border-t border-[#AFD8F0] pt-1">
              <span className="text-[#64748B]">Effective Stock:</span>
              <span className="font-bold text-[#25D366]">
                {preview.effectiveStock} combos
              </span>
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="h-9 px-4 rounded-[5px] border border-slate-200 text-xs font-semibold text-[#4D4D4D] hover:bg-gray-50 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="h-9 px-4 rounded-[5px] bg-[#1877F2] hover:bg-[#1664d9] text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer shadow-xs"
            >
              <Check className="w-3.5 h-3.5" />
              <span>Apply Changes</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
