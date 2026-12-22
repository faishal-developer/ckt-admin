"use client";

import React from "react";
import { ProductViewTabId, ProductViewTab } from "@/types/productViewAnalytics";

interface ProductViewTabBarProps {
  activeTab: ProductViewTabId;
  onTabChange: (tabId: ProductViewTabId) => void;
}

const TABS: ProductViewTab[] = [
  { id: "time-graph", label: "Time Graph" },
  { id: "product-base", label: "Product Base" },
  { id: "category-base", label: "Category Base" },
  { id: "comparison-base", label: "Comparison Base" },
  { id: "visitor-base", label: "Visitor Base" },
];

export const ProductViewTabBar: React.FC<ProductViewTabBarProps> = ({
  activeTab,
  onTabChange,
}) => {
  return (
    <div className="w-full h-[56px] rounded-[5px] bg-white border border-slate-200 px-3 sm:px-5 lg:px-6 flex items-center justify-between gap-2.5 sm:gap-3.5 overflow-x-auto shadow-2xs select-none scrollbar-thin">
      {TABS.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onTabChange(tab.id)}
            className={`flex-1 min-w-[115px] max-w-[180px] h-[36px] px-3 rounded-full border text-xs font-semibold whitespace-nowrap transition-colors flex items-center justify-center cursor-pointer ${
              isActive
                ? "bg-[#1877F2] text-white shadow-xs border-[#1877F2]"
                : "bg-white text-[#4B5563] border-slate-200 hover:border-[#1877F2]/70 hover:text-[#1877F2] hover:bg-blue-50/40"
            }`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
};
