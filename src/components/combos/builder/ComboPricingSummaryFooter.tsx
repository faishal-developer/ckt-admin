"use client";

import React from "react";
import { Loader2 } from "lucide-react";
import { ComboBuilderFinancials } from "./types";

interface ComboPricingSummaryFooterProps {
  financials: ComboBuilderFinancials;
  isSaving: boolean;
  onSaveAsDraft: () => void;
  onSaveAndPublish: () => void;
}

export const ComboPricingSummaryFooter: React.FC<ComboPricingSummaryFooterProps> = ({
  financials,
  isSaving,
  onSaveAsDraft,
  onSaveAndPublish,
}) => {
  const discountLabel =
    financials.discountType === "PERCENTAGE"
      ? `Discount(Percentage ${financials.discountAmountInput}%):`
      : "Discount(Flat):";

  return (
    <div className="w-full space-y-4 pt-2">
      {/* Top 3px Solid Divider Bar */}
      <div className="w-full border-t-[3px] border-[#4D4D4D]" />

      {/* Right-Aligned Summary Table */}
      <div className="flex flex-col items-end text-[#4D4D4D] space-y-1.5 px-2">
        {/* Row 1: Total */}
        <div className="flex items-center justify-end gap-4 text-sm sm:text-base">
          <span className="font-semibold">Total:</span>
          {financials.effectiveDiscount > 0 && (
            <span className="text-[#BFBFBF] line-through">
              {financials.originalTotal.toLocaleString()}
            </span>
          )}
          <span className="font-bold text-[#1E293B]">
            {financials.discountedSubtotal.toLocaleString()} ৳
          </span>
        </div>

        {/* Row 2: Discount */}
        <div className="flex items-center justify-end gap-4 text-sm sm:text-base">
          <span className="font-semibold">{discountLabel}</span>
          <span className="font-bold text-[#FF3300]">
            -{financials.effectiveDiscount.toLocaleString()} ৳
          </span>
        </div>
      </div>

      {/* Second 3px Solid Divider Bar */}
      <div className="w-full border-t-[3px] border-[#4D4D4D]" />

      {/* Row 3: Grand Total Price */}
      <div className="flex items-center justify-end gap-4 px-2 text-[#4D4D4D]">
        <span className="text-base sm:text-[18px] font-bold">
          Grand Total Price:
        </span>
        <span className="text-base sm:text-[18px] font-extrabold text-[#1877F2]">
          {financials.grandTotal.toLocaleString()} ৳
        </span>
      </div>

      {/* Bottom Action Buttons (Dual Centered Submit) */}
      <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 pt-6">
        <button
          type="button"
          disabled={isSaving}
          onClick={onSaveAsDraft}
          className="w-full sm:w-[250px] h-[50px] rounded-full bg-[#1877F2] hover:bg-[#166FE5] disabled:opacity-50 text-white font-bold text-base flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-xs"
        >
          {isSaving ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>Saving...</span>
            </>
          ) : (
            <span>Save as Draft</span>
          )}
        </button>

        <button
          type="button"
          disabled={isSaving}
          onClick={onSaveAndPublish}
          className="w-full sm:w-[250px] h-[50px] rounded-full bg-[#1877F2] hover:bg-[#166FE5] disabled:opacity-50 text-white font-bold text-base flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-xs"
        >
          {isSaving ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span>Publishing...</span>
            </>
          ) : (
            <span>Save and Publish</span>
          )}
        </button>
      </div>
    </div>
  );
};
