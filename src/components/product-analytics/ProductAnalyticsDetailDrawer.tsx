"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import {
  X,
  ExternalLink,
  Eye,
  Users,
  ShoppingCart,
  TrendingUp,
  TrendingDown,
  Package,
  Layers,
  ArrowRight,
} from "lucide-react";
import { ProductAnalyticsItem } from "@/types/productAnalytics";

interface ProductAnalyticsDetailDrawerProps {
  item: ProductAnalyticsItem | null;
  isOpen: boolean;
  onClose: () => void;
}

export const ProductAnalyticsDetailDrawer: React.FC<
  ProductAnalyticsDetailDrawerProps
> = ({ item, isOpen, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !item) return null;

  const isTrendUp = item.trendDirection === "up";

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-xs transition-opacity"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-title"
    >
      {/* Backdrop click area */}
      <div
        className="fixed inset-0 -z-10 cursor-pointer"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer Surface */}
      <div className="w-full max-w-[460px] bg-white h-full shadow-2xl flex flex-col justify-between overflow-y-auto animate-in slide-in-from-right duration-200">
        {/* Top Header */}
        <div className="p-5 border-b border-[#E2E8F0] flex items-center justify-between bg-[#F9FAFB]">
          <div className="flex items-center gap-3">
            <div className="w-[44px] h-[44px] bg-[#F1F4F7] border border-[#CBD5E1] rounded-[6px] flex items-center justify-center shrink-0">
              <Package className="w-6 h-6 text-[#1877F2]" />
            </div>
            <div>
              <span className="text-[11px] font-bold text-[#1877F2] uppercase tracking-wider">
                {item.tag}
              </span>
              <h2
                id="drawer-title"
                className="text-[17px] font-bold text-[#1E293B] leading-tight"
              >
                {item.title}
              </h2>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close drawer"
            className="w-[32px] h-[32px] rounded-full hover:bg-gray-200 flex items-center justify-center text-[#777777] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-5 flex-1 space-y-5">
          {/* Brand & Stock Status Card */}
          <div className="p-3.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-[8px] flex items-center justify-between">
            <div>
              <span className="text-[11px] text-[#64748B] font-medium block">
                Brand & Category
              </span>
              <span className="text-[13px] font-bold text-[#1E293B]">
                {item.brand} • {item.category}
              </span>
              <span className="text-[12px] text-[#64748B] block mt-0.5">
                Sku: {item.sku}
              </span>
            </div>
            <div className="text-right">
              <span className="text-[11px] text-[#64748B] font-medium block">
                Stock Available
              </span>
              <span className="text-[15px] font-bold text-[#1E293B]">
                {item.stock.toLocaleString()} units
              </span>
              <span
                className={`inline-block text-[11px] font-bold px-2 py-0.5 rounded-full mt-0.5 ${
                  item.isActive
                    ? "bg-green-100 text-green-700"
                    : "bg-gray-100 text-gray-600"
                }`}
              >
                {item.isActive ? "Active Listing" : "Archived"}
              </span>
            </div>
          </div>

          {/* Metric Tiles Grid */}
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3.5 bg-white border border-[#E2E8F0] rounded-[8px] shadow-2xs">
              <div className="flex items-center gap-2 text-[#64748B] text-[12px] font-medium">
                <Eye className="w-4 h-4 text-[#1877F2]" />
                <span>Total Views</span>
              </div>
              <div className="text-[20px] font-bold text-[#1E293B] mt-1.5">
                {item.totalViews.toLocaleString()}
              </div>
            </div>

            <div className="p-3.5 bg-white border border-[#E2E8F0] rounded-[8px] shadow-2xs">
              <div className="flex items-center gap-2 text-[#64748B] text-[12px] font-medium">
                <Users className="w-4 h-4 text-[#1877F2]" />
                <span>Unique Visitors</span>
              </div>
              <div className="text-[20px] font-bold text-[#1E293B] mt-1.5">
                {item.uniqueVisitors.toLocaleString()}
              </div>
            </div>

            <div className="p-3.5 bg-white border border-[#E2E8F0] rounded-[8px] shadow-2xs">
              <div className="flex items-center gap-2 text-[#64748B] text-[12px] font-medium">
                <ShoppingCart className="w-4 h-4 text-[#1877F2]" />
                <span>Sales Completed</span>
              </div>
              <div className="text-[20px] font-bold text-[#1E293B] mt-1.5">
                {item.salesCount.toLocaleString()}
              </div>
            </div>

            <div className="p-3.5 bg-white border border-[#E2E8F0] rounded-[8px] shadow-2xs">
              <div className="flex items-center gap-2 text-[#64748B] text-[12px] font-medium">
                <Layers className="w-4 h-4 text-[#1877F2]" />
                <span>Order Ratio</span>
              </div>
              <div className="flex items-center gap-2 mt-1.5">
                <span className="text-[20px] font-bold text-[#1E293B]">
                  {item.orderRatio}%
                </span>
                <span
                  className={`flex items-center text-[11px] font-bold ${
                    isTrendUp ? "text-[#25D366]" : "text-[#FF3300]"
                  }`}
                >
                  {isTrendUp ? (
                    <TrendingUp className="w-3.5 h-3.5 mr-0.5" />
                  ) : (
                    <TrendingDown className="w-3.5 h-3.5 mr-0.5" />
                  )}
                  {item.trendPercent}%
                </span>
              </div>
            </div>
          </div>

          {/* Variants and Bundles Section */}
          <div className="p-4 bg-[#F8FAFC] border border-[#E2E8F0] rounded-[8px] space-y-2">
            <span className="text-[12px] font-bold text-[#1E293B] block">
              Associated Catalog Bundles & Variants
            </span>
            <p className="text-[12px] text-[#64748B] leading-relaxed">
              This SKU has {item.badgeCount ?? 11} child variations mapped
              under {item.category} / {item.subcategory}. Conversion velocity is
              tracked at the SKU parent root.
            </p>
          </div>
        </div>

        {/* Footer Navigation Actions */}
        <div className="p-5 border-t border-[#E2E8F0] bg-[#F9FAFB] space-y-2.5">
          <Link
            href={`/dashboard/product-view-analytics?productId=${item.id}`}
            className="w-full h-[42px] rounded-full bg-[#1877F2] hover:bg-[#166FE5] text-white font-bold text-[13px] flex items-center justify-center gap-2 shadow-xs transition-colors"
          >
            <span>Open Deep Spline Analytics</span>
            <ExternalLink className="w-4 h-4" />
          </Link>

          <button
            type="button"
            onClick={onClose}
            className="w-full h-[38px] rounded-full bg-white hover:bg-gray-100 border border-[#CBD5E1] text-[#4D4D4D] font-bold text-[13px] flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
          >
            <span>Close Overview</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
