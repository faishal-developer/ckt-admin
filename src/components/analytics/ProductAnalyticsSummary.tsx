"use client";

import React from "react";
import { ProductAnalyticsSummaryTotals } from "@/types/product-analytics";

interface ProductAnalyticsSummaryProps {
  totals: ProductAnalyticsSummaryTotals;
}

export const ProductAnalyticsSummary: React.FC<ProductAnalyticsSummaryProps> = ({
  totals,
}) => {
  return (
    <div className="w-full max-w-[1080px] mx-auto mt-6 bg-[#F9FAFB] rounded-[5px] shadow-[0_1px_2px_rgba(0,0,0,0.2)] px-5 py-3 border border-[#E2EDF4]">
      {/* Header Labels Row */}
      <div className="border-b border-[#4D4D4D] pb-2 mb-2.5 flex items-center justify-between text-center overflow-x-auto gap-4">
        {/* Label 1: Total View */}
        <div className="w-[101px] shrink-0 text-center">
          <span className="text-[12px] font-bold text-[#4D4D4D] tracking-tight">
            Total View
          </span>
        </div>

        {/* Label 2: All View */}
        <div className="w-[101px] shrink-0 text-center">
          <span className="text-[12px] font-bold text-[#4D4D4D] tracking-tight">
            All View
          </span>
        </div>

        {/* Label 3: Visitor/Avg Eng (Spanning two boxes) */}
        <div className="w-[210px] shrink-0 text-center">
          <span className="text-[12px] font-bold text-[#4D4D4D] tracking-tight">
            Visitor/Avg Eng
          </span>
        </div>

        {/* Label 4: Add to Wish */}
        <div className="w-[101px] shrink-0 text-center">
          <span className="text-[12px] font-bold text-[#4D4D4D] tracking-tight">
            Add to Wish
          </span>
        </div>

        {/* Label 5: Add to Cart */}
        <div className="w-[101px] shrink-0 text-center">
          <span className="text-[12px] font-bold text-[#4D4D4D] tracking-tight">
            Add to Cart
          </span>
        </div>

        {/* Label 6: Order Value */}
        <div className="w-[101px] shrink-0 text-center">
          <span className="text-[12px] font-bold text-[#4D4D4D] tracking-tight">
            Order Value
          </span>
        </div>
      </div>

      {/* Metric Value Boxes Row */}
      <div className="flex items-center justify-between overflow-x-auto gap-4">
        {/* Box 1: Total View */}
        <div className="w-[101px] h-[34px] rounded-[5px] bg-white flex items-center justify-center text-[20px] font-bold text-[#4D4D4D] shrink-0 shadow-2xs">
          {totals.totalView}
        </div>

        {/* Box 2: All View */}
        <div className="w-[101px] h-[34px] rounded-[5px] bg-white flex items-center justify-center text-[20px] font-bold text-[#4D4D4D] shrink-0 shadow-2xs">
          {totals.allView}
        </div>

        {/* Box 3 & 4: Visitor / Avg Eng (Side-by-side) */}
        <div className="w-[210px] flex items-center justify-between gap-2 shrink-0">
          <div className="w-[101px] h-[34px] rounded-[5px] bg-white flex items-center justify-center text-[20px] font-bold text-[#4D4D4D] shadow-2xs">
            {totals.visitorEngage1}
          </div>
          <div className="w-[101px] h-[34px] rounded-[5px] bg-white flex items-center justify-center text-[20px] font-bold text-[#4D4D4D] shadow-2xs">
            {totals.visitorEngage2}
          </div>
        </div>

        {/* Box 5: Add to Wish */}
        <div className="w-[101px] h-[34px] rounded-[5px] bg-white flex items-center justify-center text-[20px] font-bold text-[#4D4D4D] shrink-0 shadow-2xs">
          {totals.addToWish}
        </div>

        {/* Box 6: Add to Cart */}
        <div className="w-[101px] h-[34px] rounded-[5px] bg-white flex items-center justify-center text-[20px] font-bold text-[#4D4D4D] shrink-0 shadow-2xs">
          {totals.addToCart}
        </div>

        {/* Box 7: Order Value */}
        <div className="w-[101px] h-[34px] rounded-[5px] bg-white flex items-center justify-center text-[20px] font-bold text-[#4D4D4D] shrink-0 shadow-2xs">
          {totals.orderValue}
        </div>
      </div>
    </div>
  );
};
