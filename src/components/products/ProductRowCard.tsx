"use client";

import React from "react";
import Link from "next/link";
import {
  Pencil,
  Trash2,
  SquarePen,
  Share2,
  ArrowUpRight,
  ArrowDownRight,
  Truck,
  Zap,
  Boxes,
  TicketPercent,
  Award,
  Package,
} from "lucide-react";
import { ProductItem, MarketingBadgeKey } from "./types";
import { ProductEngagementStrip } from "./ProductEngagementStrip";

interface ProductRowCardProps {
  product: ProductItem;
  isSelected: boolean;
  onToggleSelect: (id: string) => void;
  onToggleStatus: (id: string) => void;
  onQuickEdit: (product: ProductItem) => void;
  onDelete: (id: string) => void;
  onShare: (product: ProductItem) => void;
}

export const ProductRowCard: React.FC<ProductRowCardProps> = ({
  product,
  isSelected,
  onToggleSelect,
  onToggleStatus,
  onQuickEdit,
  onDelete,
  onShare,
}) => {
  const isLowStock = product.stock <= 10;
  const isActive = product.status === "ACTIVE";

  const hasBadge = (key: MarketingBadgeKey) => product.marketingBadges.includes(key);

  return (
    <div
      className={`w-full min-w-[1340px] bg-white border-2 rounded-[4px] p-[9px] mb-3 space-y-2.5 transition-all ${
        isSelected ? "border-[#1877F2] shadow-xs" : "border-[#E2E8F0] hover:border-[#CBD5E1]"
      }`}
    >
      {/* 1. TOP ENGAGEMENT & AUDIT STRIP */}
      <ProductEngagementStrip
        product={product}
        isSelected={isSelected}
        onToggleSelect={onToggleSelect}
        onShare={onShare}
      />

      {/* 2. MAIN PRODUCT DATA ROW */}
      <div className="min-h-[92px] grid grid-cols-[48px_75px_95px_minmax(300px,1fr)_250px_80px_80px_100px_110px_80px_120px] gap-2 items-center text-xs text-[#4D4D4D]">
        {/* Col 1: Empty Spacer (aligns with Checkbox in header and top strip) */}
        <div className="w-[48px]" />

        {/* Col 2: P.ID */}
        <div className="font-mono text-[13px] font-bold text-[#1877F2] pl-1">
          {product.pId}
        </div>

        {/* Col 3: Img (69x69px rounded thumbnail) */}
        <div className="w-[69px] h-[69px] rounded-[4px] border border-gray-200 bg-gray-50 overflow-hidden flex items-center justify-center relative">
          <div className="w-full h-full bg-linear-to-br from-[#1877F2]/10 to-[#822DFF]/10 flex flex-col items-center justify-center p-1 text-center">
            <Package className="w-5 h-5 text-[#1877F2]" />
            <span className="text-[9px] font-bold text-[#1877F2] mt-0.5">IMG</span>
          </div>
        </div>

        {/* Col 4: Name (Title, SKU, Breadcrumb) */}
        <div className="pr-2">
          <Link
            href={`/products/details/${product.id}`}
            className="text-xs font-bold text-[#1E293B] hover:text-[#1877F2] transition-colors line-clamp-2 leading-snug cursor-pointer"
            title={product.title}
          >
            {product.title}
          </Link>
          <span className="font-mono text-[11px] text-[#64748B] block mt-0.5">
            SKU: {product.sku}
          </span>
          <span className="text-[11px] text-[#64748B] block mt-0.5">
            Category: {product.parentCategory} &gt; {product.category}
          </span>
        </div>

        {/* Col 5: Price Pill (200x34px) + Quick Edit Pencil (30x30px) */}
        <div className="flex items-center gap-1.5 pl-1">
          <div className="w-[195px] h-[34px] rounded-[17px] bg-[#E2E8F0] p-[2px] flex items-center justify-between">
            <div className="w-[125px] h-[30px] rounded-full bg-white flex items-center justify-center gap-1.5 px-2">
              <span className="line-through text-gray-400 text-[11px]">
                ৳{product.regularPrice.toLocaleString()}
              </span>
              <span className="font-bold text-[#1877F2] text-[12px]">
                ৳{product.sellingPrice.toLocaleString()}
              </span>
            </div>
            <span className="font-bold text-[#25D366] text-[11px] pr-2">
              +{product.marginTk}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onQuickEdit(product)}
            className="w-[30px] h-[30px] rounded-full bg-white border border-[#9CA3AF] flex items-center justify-center text-[#4D4D4D] hover:text-[#1877F2] hover:border-[#1877F2] transition-colors cursor-pointer shrink-0"
            title="Quick price edit"
          >
            <Pencil className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Col 6: Stock */}
        <div className="text-center font-bold text-xs">
          <span className={isLowStock ? "text-[#FF3300]" : "text-[#1E293B]"}>
            {product.stock}
          </span>
        </div>

        {/* Col 7: T-Sold */}
        <div className="text-center font-medium text-xs text-[#4D4D4D]">
          {product.totalSold}
        </div>

        {/* Col 8: Status Switch (75x30px) */}
        <div className="flex justify-center">
          <button
            type="button"
            onClick={() => onToggleStatus(product.id)}
            className={`w-[75px] h-[30px] rounded-full relative cursor-pointer transition-colors p-0.5 border flex items-center px-1.5 ${
              isActive
                ? "bg-[#E8FFEA] border-[#25D366] justify-end"
                : "bg-[#FFEAE8] border-[#FF3300] justify-start"
            }`}
            title={`Status: ${product.status}. Click to toggle.`}
          >
            <span
              className={`text-[10px] font-bold ${
                isActive ? "text-[#25D366] mr-auto pl-1" : "text-[#FF3300] ml-auto pr-1"
              }`}
            >
              {isActive ? "ON" : "OFF"}
            </span>
            <div
              className={`w-5 h-5 rounded-full shadow-xs ${
                isActive ? "bg-[#25D366]" : "bg-[#FF3300]"
              }`}
            />
          </button>
        </div>

        {/* Col 9: Marketing Badges (2-row grid: 3 top / 2 bottom) */}
        <div className="flex flex-col items-center justify-center gap-1">
          <div className="flex items-center gap-1">
            <span
              title="Free Shipping"
              className={`w-[22px] h-[22px] rounded-full flex items-center justify-center transition-all ${
                hasBadge("free_shipping")
                  ? "bg-[#DBE5FF] text-[#0059FF]"
                  : "bg-[#F1F4F7] text-[#9CA3AF] opacity-40"
              }`}
            >
              <Truck className="w-3 h-3" />
            </span>
            <span
              title="Flash Sale"
              className={`w-[22px] h-[22px] rounded-full flex items-center justify-center transition-all ${
                hasBadge("flash_sale")
                  ? "bg-[#FFEAE8] text-[#FF3300]"
                  : "bg-[#F1F4F7] text-[#9CA3AF] opacity-40"
              }`}
            >
              <Zap className="w-3 h-3" />
            </span>
            <span
              title="Wholesale Pricing"
              className={`w-[22px] h-[22px] rounded-full flex items-center justify-center transition-all ${
                hasBadge("wholesale")
                  ? "bg-[#E8FFEA] text-[#25D366]"
                  : "bg-[#F1F4F7] text-[#9CA3AF] opacity-40"
              }`}
            >
              <Boxes className="w-3 h-3" />
            </span>
          </div>

          <div className="flex items-center gap-1">
            <span
              title="Coupon Discount"
              className={`w-[22px] h-[22px] rounded-full flex items-center justify-center transition-all ${
                hasBadge("coupon")
                  ? "bg-[#F3E8FF] text-[#9333EA]"
                  : "bg-[#F1F4F7] text-[#9CA3AF] opacity-40"
              }`}
            >
              <TicketPercent className="w-3 h-3" />
            </span>
            <span
              title="Featured Item"
              className={`w-[22px] h-[22px] rounded-full flex items-center justify-center transition-all ${
                hasBadge("featured")
                  ? "bg-[#FEF3C7] text-[#D97706]"
                  : "bg-[#F1F4F7] text-[#9CA3AF] opacity-40"
              }`}
            >
              <Award className="w-3 h-3" />
            </span>
          </div>
        </div>

        {/* Col 10: Trend */}
        <div className="text-center">
          <div
            className={`inline-flex items-center justify-center gap-0.5 font-bold text-xs ${
              product.trendDirection === "up" ? "text-[#25D366]" : "text-[#FF3300]"
            }`}
          >
            {product.trendDirection === "up" ? (
              <ArrowUpRight className="w-3.5 h-3.5" />
            ) : (
              <ArrowDownRight className="w-3.5 h-3.5" />
            )}
            <span>{product.trend}%</span>
          </div>
        </div>

        {/* Col 11: Action (Delete, Share, Edit) */}
        <div className="flex items-center justify-center gap-1.5">
          <button
            type="button"
            onClick={() => onDelete(product.id)}
            className="w-7 h-7 rounded-full flex items-center justify-center text-[#FF3300] hover:bg-[#FFEAE8] transition-colors cursor-pointer"
            title="Delete product"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onShare(product)}
            className="w-7 h-7 rounded-full flex items-center justify-center text-[#1877F2] hover:bg-[#DBE5FF] transition-colors cursor-pointer"
            title="Share / copy product link"
          >
            <Share2 className="w-3.5 h-3.5" />
          </button>
          <Link
            href={`/products/edit/${product.id}`}
            className="w-7 h-7 rounded-full flex items-center justify-center text-[#4D4D4D] hover:bg-gray-100 transition-colors"
            title="Edit product"
          >
            <SquarePen className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
};
