"use client";

import React from "react";
import { ProductViewTabId } from "@/types/productViewAnalytics";
import {
  MOCK_CATEGORY_BASE_ROWS,
} from "@/data/mockProductViewAnalyticsData";
import { ProductBaseTab } from "@/components/analytics/ProductBaseTab";

interface ProductViewSubViewsProps {
  activeTab: ProductViewTabId;
}

export const ProductViewSubViews: React.FC<ProductViewSubViewsProps> = ({
  activeTab,
}) => {
  if (activeTab === "product-base") {
    return <ProductBaseTab />;
  }

  if (activeTab === "category-base") {
    return (
      <div className="w-full bg-white rounded-[10px] border border-slate-200/40 p-5 shadow-xs overflow-x-auto">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-base font-bold text-[#0C3B79]">
            Category Engagement Distribution
          </h3>
          <span className="text-xs text-[#808080]">
            Catalog Hierarchy Performance
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {MOCK_CATEGORY_BASE_ROWS.map((cat) => (
            <div key={cat.id} className="p-4 rounded-[8px] bg-[#F9FAFB] border border-[#E2EDF4] flex flex-col justify-between">
              <div>
                <span className="text-[11px] font-semibold text-[#808080] uppercase tracking-wider">{cat.productCount} SKUs</span>
                <h4 className="text-sm font-bold text-[#0C3B79] mt-1">{cat.category}</h4>
              </div>
              <div className="mt-4 pt-3 border-t border-[#E2EDF4] grid grid-cols-2 gap-2 text-xs">
                <div>
                  <span className="text-[#808080]">Views:</span>
                  <div className="font-bold text-[#1877F2]">{cat.views.toLocaleString()}</div>
                </div>
                <div>
                  <span className="text-[#808080]">Cart Share:</span>
                  <div className="font-bold text-[#3CC3DF]">{cat.cartShare}</div>
                </div>
                <div>
                  <span className="text-[#808080]">Visitors:</span>
                  <div className="font-semibold text-[#4D4D4D]">{cat.visitors.toLocaleString()}</div>
                </div>
                <div>
                  <span className="text-[#808080]">Growth:</span>
                  <div className="font-semibold text-[#25D366]">{cat.growth}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (activeTab === "comparison-base") {
    return (
      <div className="w-full bg-white rounded-[10px] border border-slate-200/40 p-6 shadow-xs">
        <h3 className="text-base font-bold text-[#0C3B79] mb-4">
          Product Comparison & Cohort Performance
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 rounded-[8px] bg-[#F9FAFB] border border-[#E2EDF4]">
            <span className="text-xs text-[#808080] font-medium">Top Tier vs Average Views</span>
            <div className="text-2xl font-bold text-[#1877F2] mt-1">+248%</div>
            <p className="text-[11px] text-[#25D366] mt-0.5">Microcontroller catalog leads impressions</p>
          </div>
          <div className="p-4 rounded-[8px] bg-[#F9FAFB] border border-[#E2EDF4]">
            <span className="text-xs text-[#808080] font-medium">Cart Conversion Divergence</span>
            <div className="text-2xl font-bold text-[#3CC3DF] mt-1">14.2% vs 8.4%</div>
            <p className="text-[11px] text-[#4D4D4D] mt-0.5">High documentation pages drive higher checkout</p>
          </div>
          <div className="p-4 rounded-[8px] bg-[#F9FAFB] border border-[#E2EDF4]">
            <span className="text-xs text-[#808080] font-medium">Underperforming SKU Outliers</span>
            <div className="text-2xl font-bold text-[#FF3300] mt-1">32 Items</div>
            <p className="text-[11px] text-[#808080] mt-0.5">High views with zero cart adds in 14 days</p>
          </div>
        </div>
      </div>
    );
  }

  // visitor-base
  return (
    <div className="w-full bg-white rounded-[10px] border border-slate-200/40 p-6 shadow-xs">
      <h3 className="text-base font-bold text-[#0C3B79] mb-4">
        Visitor Device & Audience Segments
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="p-4 rounded-[8px] bg-[#F9FAFB] border border-[#E2EDF4] text-center">
          <span className="text-xs text-[#808080] font-medium">Mobile Traffic</span>
          <div className="text-xl font-bold text-[#1877F2] mt-1">58.4%</div>
          <p className="text-[11px] text-[#808080] mt-0.5">2,130 users</p>
        </div>
        <div className="p-4 rounded-[8px] bg-[#F9FAFB] border border-[#E2EDF4] text-center">
          <span className="text-xs text-[#808080] font-medium">Desktop Traffic</span>
          <div className="text-xl font-bold text-[#0C3B79] mt-1">36.2%</div>
          <p className="text-[11px] text-[#808080] mt-0.5">1,321 users</p>
        </div>
        <div className="p-4 rounded-[8px] bg-[#F9FAFB] border border-[#E2EDF4] text-center">
          <span className="text-xs text-[#808080] font-medium">Tablet & Other</span>
          <div className="text-xl font-bold text-[#4D4D4D] mt-1">5.4%</div>
          <p className="text-[11px] text-[#808080] mt-0.5">199 users</p>
        </div>
        <div className="p-4 rounded-[8px] bg-[#F9FAFB] border border-[#E2EDF4] text-center">
          <span className="text-xs text-[#808080] font-medium">Returning Buyers</span>
          <div className="text-xl font-bold text-[#25D366] mt-1">42.8%</div>
          <p className="text-[11px] text-[#25D366] mt-0.5">+4.1% vs last period</p>
        </div>
      </div>
    </div>
  );
};
