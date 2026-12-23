"use client";

import React from "react";
import {
  Check,
  ChevronRight,
  TrendingUp,
  TrendingDown,
  Package,
} from "lucide-react";
import { ProductAnalyticsItem } from "@/types/productAnalytics";

interface ProductAnalyticsRowCardProps {
  item: ProductAnalyticsItem;
  index: number;
  isSelected: boolean;
  onToggleSelect: (id: string) => void;
  onOpenDetails: (item: ProductAnalyticsItem) => void;
}

export const ProductAnalyticsRowCard: React.FC<ProductAnalyticsRowCardProps> = ({
  item,
  index,
  isSelected,
  onToggleSelect,
  onOpenDetails,
}) => {
  const isTrendUp = item.trendDirection === "up";

  return (
    <div
      className={`w-full bg-white border rounded-[5px] transition-all duration-150 p-3 sm:px-4 sm:py-3.5 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 ${
        isSelected
          ? "border-[#1877F2] ring-1 ring-[#1877F2]/20 bg-[#1877F2]/[0.02]"
          : "border-[#E2E8F0] hover:border-[#1877F2]/40 hover:shadow-xs"
      }`}
    >
      {/* Left Block: Index, Checkbox, Thumbnail, Identity */}
      <div className="flex items-start sm:items-center gap-3 sm:gap-4 flex-1 min-w-0 w-full lg:w-auto">
        {/* Row Selection & Index */}
        <div className="flex items-center gap-2 shrink-0 pt-1 sm:pt-0">
          <button
            type="button"
            onClick={() => onToggleSelect(item.id)}
            aria-label={`Select product ${item.title}`}
            className={`w-[24.5px] h-[25.7px] rounded-[5px] border flex items-center justify-center transition-colors cursor-pointer ${
              isSelected
                ? "bg-[#1877F2] border-[#1877F2] text-white"
                : "bg-white border-[#CBD5E1] hover:border-[#94A3B8]"
            }`}
          >
            {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
          </button>

          <div className="w-[25px] h-[26.2px] bg-[#F1F4F7] rounded-[5px] flex items-center justify-center text-[13px] font-bold text-[#777777] shrink-0">
            {index}
          </div>
        </div>

        {/* Thumbnail Box & Tag */}
        <div className="flex flex-col items-center shrink-0">
          <div className="w-[69px] h-[69px] bg-[#F2F2F2] border border-slate-300 rounded-[5px] flex items-center justify-center overflow-hidden shrink-0 relative shadow-inner">
            <Package className="w-8 h-8 text-[#777777] stroke-[1.5]" />
          </div>
          <span className="text-[11px] font-bold text-[#4D4D4D] text-center mt-1 tracking-tight">
            {item.tag}
          </span>
        </div>

        {/* Identity & Metadata Details */}
        <div className="flex-1 min-w-0 pr-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onOpenDetails(item)}
              className="text-left font-bold text-[15px] text-[#4D4D4D] hover:text-[#1877F2] transition-colors truncate cursor-pointer leading-tight"
            >
              {item.title}
            </button>
            {!item.isActive && (
              <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-gray-100 text-gray-500 border border-gray-200">
                Inactive
              </span>
            )}
            {item.stock === 0 && (
              <span className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-red-50 text-red-600 border border-red-200">
                Out of Stock
              </span>
            )}
          </div>

          <p className="text-[13px] font-medium text-[#585858] mt-0.5 truncate">
            {item.brand}
          </p>

          <div className="flex items-center gap-3 text-[12px] text-[#777777] font-medium mt-1">
            <span>
              Sku: <strong className="text-[#585858] font-semibold">{item.sku}</strong>
            </span>
            <span>•</span>
            <span>
              Stock:{" "}
              <strong className="text-[#585858] font-semibold">
                {item.stock.toLocaleString()}
              </strong>
            </span>
          </div>

          {/* Sub-category / Variant pill matching Figma */}
          <div className="w-full max-w-[300px] h-[25px] rounded-full bg-[#F1F4F7] border border-[#E2E8F0] flex items-center justify-between px-2.5 mt-2">
            <div className="flex items-center gap-2 min-w-0">
              <span className="w-[18px] h-[18px] rounded-full bg-[#0059FF] text-white text-[10px] font-bold flex items-center justify-center shrink-0">
                {item.badgeCount ?? 11}
              </span>
              <span className="text-[11px] font-medium text-[#777777] truncate">
                {item.category} / {item.subcategory}
              </span>
            </div>
            <ChevronRight className="w-3.5 h-3.5 text-[#777777] shrink-0" />
          </div>
        </div>
      </div>

      {/* Right Block: Engagement Metrics, Order Ratio, Action */}
      <div className="flex items-center justify-between lg:justify-end gap-6 sm:gap-8 w-full lg:w-auto pt-3 lg:pt-0 border-t lg:border-t-0 border-[#F1F4F7] shrink-0">
        {/* Engagement Metric: View / Unique */}
        <div className="text-left sm:text-center min-w-[90px]">
          <span className="block text-[11px] font-medium text-[#777777] uppercase tracking-wider">
            View / Unique
          </span>
          <span className="block text-[15px] font-bold text-[#4D4D4D] mt-0.5">
            {item.totalViews.toLocaleString()} /{" "}
            {item.uniqueVisitors.toLocaleString()}
          </span>
        </div>

        {/* Engagement Metric: Sales / View */}
        <div className="text-left sm:text-center min-w-[90px]">
          <span className="block text-[11px] font-medium text-[#777777] uppercase tracking-wider">
            Sales / View
          </span>
          <span className="block text-[15px] font-bold text-[#4D4D4D] mt-0.5">
            {item.salesCount.toLocaleString()} /{" "}
            {item.totalViews.toLocaleString()}
          </span>
        </div>

        {/* Conversion Metric: Order Ratio + Trend Pill */}
        <div className="flex flex-col items-start sm:items-center min-w-[120px]">
          <span className="block text-[11px] font-medium text-[#777777] uppercase tracking-wider">
            Order Ratio
          </span>
          <div className="flex items-center gap-2 mt-0.5">
            <span className="text-[17px] font-bold text-[#4D4D4D]">
              {item.orderRatio}
            </span>
            <div
              className={`h-[26px] rounded-full bg-[#F1F4F7] border border-[#E2E8F0] flex items-center justify-center gap-1 px-2.5 text-[11px] font-bold ${
                isTrendUp ? "text-[#25D366]" : "text-[#FF3300]"
              }`}
            >
              {isTrendUp ? (
                <TrendingUp className="w-3.5 h-3.5 stroke-[2.5]" />
              ) : (
                <TrendingDown className="w-3.5 h-3.5 stroke-[2.5]" />
              )}
              <span>{item.trendPercent}%</span>
            </div>
          </div>
        </div>

        {/* Action Trigger Button */}
        <button
          type="button"
          onClick={() => onOpenDetails(item)}
          aria-label={`View analytics for ${item.title}`}
          className="w-[30px] h-[30px] rounded-full bg-[#F1F4F7] hover:bg-[#1877F2] hover:text-white border border-[#E2E8F0] flex items-center justify-center text-[#777777] transition-all cursor-pointer shrink-0 shadow-2xs"
        >
          <ChevronRight className="w-4 h-4 stroke-[2.5]" />
        </button>
      </div>
    </div>
  );
};
