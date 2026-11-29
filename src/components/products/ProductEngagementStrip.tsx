"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Eye,
  ThumbsUp,
  Heart,
  ShoppingCart,
  Package,
  MessageCircleQuestion,
  Star,
  Receipt,
  Share2,
  Phone,
  Clock,
  MoreVertical,
  Boxes,
  Copy,
  ExternalLink,
} from "lucide-react";
import { ProductItem } from "./types";

interface ProductEngagementStripProps {
  product: ProductItem;
  isSelected: boolean;
  onToggleSelect: (id: string) => void;
  onShare: (product: ProductItem) => void;
}

export const ProductEngagementStrip: React.FC<ProductEngagementStripProps> = ({
  product,
  isSelected,
  onToggleSelect,
  onShare,
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="h-[40px] bg-[#E2E8F0] rounded-[5px] px-[10px] flex items-center justify-between select-none">
      {/* Left: 30x30px white checkbox */}
      <div className="w-[30px] h-[30px] rounded-[3px] bg-white border border-[#9CA3AF] flex items-center justify-center shrink-0">
        <input
          type="checkbox"
          checked={isSelected}
          onChange={() => onToggleSelect(product.id)}
          className="w-4 h-4 rounded border-[#9CA3AF] text-[#1877F2] focus:ring-[#1877F2] cursor-pointer"
          aria-label={`Select product ${product.pId}`}
        />
      </div>

      {/* Center: 10 Engagement Metrics */}
      <div className="flex items-center gap-[18px] 2xl:gap-[26px] text-[12px] text-[#4D4D4D] font-medium">
        <div className="flex items-center gap-1" title="Total Views">
          <Eye className="w-3.5 h-3.5 text-[#1877F2]" />
          <span>{product.views.toLocaleString()}</span>
        </div>
        <div className="flex items-center gap-1" title="Total Likes">
          <ThumbsUp className="w-3.5 h-3.5 text-[#1877F2]" />
          <span>{product.likes.toLocaleString()}</span>
        </div>
        <div className="flex items-center gap-1" title="Wishlist Adds">
          <Heart className="w-3.5 h-3.5 text-[#FF3300]" />
          <span>{product.wishlist.toLocaleString()}</span>
        </div>
        <div className="flex items-center gap-1" title="Cart Adds">
          <ShoppingCart className="w-3.5 h-3.5 text-[#1877F2]" />
          <span>{product.cart.toLocaleString()}</span>
        </div>
        <div className="flex items-center gap-1" title="Total Orders">
          <Package className="w-3.5 h-3.5 text-[#10B981]" />
          <span>{product.orders.toLocaleString()}</span>
        </div>
        <div className="flex items-center gap-1" title="Q&A Inquiries">
          <MessageCircleQuestion className="w-3.5 h-3.5 text-[#6366F1]" />
          <span>{product.questions.toLocaleString()}</span>
        </div>
        <div className="flex items-center gap-1" title={`Rating ${product.rating} from ${product.reviews} reviews`}>
          <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
          <span className="font-bold text-[#1E293B]">{product.rating}</span>
          <span className="text-[#64748B]">/{product.reviews}</span>
        </div>
        <div className="flex items-center gap-1" title="Invoices Generated">
          <Receipt className="w-3.5 h-3.5 text-[#0EA5E9]" />
          <span>{product.invoices.toLocaleString()}</span>
        </div>
        <div className="flex items-center gap-1" title="Social Shares">
          <Share2 className="w-3.5 h-3.5 text-[#8B5CF6]" />
          <span>{product.shares.toLocaleString()}</span>
        </div>
        <div className="flex items-center gap-1" title="WhatsApp & Phone Inquiries">
          <Phone className="w-3.5 h-3.5 text-[#25D366]" />
          <span>{product.inquiries.toLocaleString()}</span>
        </div>
      </div>

      {/* Right: Timestamp + 3-Dot Quick Menu */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1.5 text-[11px] text-[#64748B]">
          <Clock className="w-3.5 h-3.5" />
          <span>{product.relativeTime}</span>
        </div>

        <div className="relative">
          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="w-[30px] h-[30px] rounded-full bg-white border border-[#9CA3AF] flex items-center justify-center text-[#4D4D4D] hover:bg-gray-100 transition-colors cursor-pointer"
            title="More actions"
          >
            <MoreVertical className="w-4 h-4" />
          </button>

          {isMenuOpen && (
            <div
              className="absolute right-0 top-8 z-30 w-44 bg-white border border-gray-200 rounded-md shadow-lg py-1 text-xs text-[#4D4D4D] animate-in fade-in"
              onMouseLeave={() => setIsMenuOpen(false)}
            >
              <Link
                href={`/products/details/${product.id}`}
                className="w-full px-3 py-1.5 hover:bg-gray-50 flex items-center gap-2"
              >
                <ExternalLink className="w-3.5 h-3.5 text-[#1877F2]" />
                <span>View Details</span>
              </Link>
              <button
                type="button"
                onClick={() => {
                  setIsMenuOpen(false);
                  onShare(product);
                }}
                className="w-full text-left px-3 py-1.5 hover:bg-gray-50 flex items-center gap-2 cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5 text-[#10B981]" />
                <span>Copy Product Link</span>
              </button>
              <Link
                href="/statistics/stock"
                className="w-full px-3 py-1.5 hover:bg-gray-50 flex items-center gap-2"
              >
                <Boxes className="w-3.5 h-3.5 text-[#D97706]" />
                <span>View Stock History</span>
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
