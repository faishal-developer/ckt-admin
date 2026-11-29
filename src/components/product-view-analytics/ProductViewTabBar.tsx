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
    <div className="w-full h-[75px] rounded-[5px] bg-white border border-[#9CA3AF] px-4 sm:px-8 lg:px-[55px] flex items-center justify-between gap-3 sm:gap-4 overflow-x-auto shadow-2xs select-none scrollbar-thin">
      {TABS.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onTabChange(tab.id)}
            className={`w-[180px] h-[45px] rounded-full border-[0.5px] border-[#4B5563] text-xs font-semibold shrink-0 transition-colors flex items-center justify-center cursor-pointer ${
              isActive
                ? "bg-[#1877F2] text-white shadow-xs border-[#1877F2]"
                : "bg-white text-[#4B5563] hover:bg-gray-50"
            }`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
};
