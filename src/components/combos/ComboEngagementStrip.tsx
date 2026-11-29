"use client";

import React from "react";
import {
  Eye,
  ThumbsUp,
  Heart,
  ShoppingCart,
  Bookmark,
  MessageSquare,
  Star,
  Receipt,
  Share2,
  Phone,
  Clock,
} from "lucide-react";
import { ComboEngagementMetrics } from "./types";

interface ComboEngagementStripProps {
  metrics: ComboEngagementMetrics;
  isSelected: boolean;
  onToggleSelect: () => void;
  cId: string;
  updatedAt: string;
}

export const ComboEngagementStrip: React.FC<ComboEngagementStripProps> = ({
  metrics,
  isSelected,
  onToggleSelect,
  cId,
  updatedAt,
}) => {
  return (
    <div className="w-full min-h-[40px] bg-[#E2E8F0] rounded-t-[5px] px-2.5 py-1.5 flex flex-wrap items-center justify-between gap-2 select-none">
      {/* Left: 30x30px white checkbox */}
      <div className="flex items-center gap-2">
        <div className="w-[30px] h-[30px] rounded-[3px] bg-white border border-[#9CA3AF] flex items-center justify-center shrink-0 shadow-2xs">
          <input
            type="checkbox"
            checked={isSelected}
            onChange={onToggleSelect}
            className="w-4 h-4 rounded border-[#9CA3AF] text-[#1877F2] focus:ring-[#1877F2] cursor-pointer"
            aria-label={`Select combo ${cId}`}
          />
        </div>
      </div>

      {/* Center: 10 Engagement Metrics */}
      <div className="flex items-center flex-wrap gap-x-3.5 gap-y-1 text-[11px] md:text-[12px] text-[#4D4D4D] font-medium">
        <div className="flex items-center gap-1" title="Views">
          <Eye className="w-3.5 h-3.5 text-[#1877F2]" />
          <span>{metrics.views.toLocaleString()}</span>
        </div>

        <div className="flex items-center gap-1" title="Likes">
          <ThumbsUp className="w-3.5 h-3.5 text-[#1877F2]" />
          <span>{metrics.likes.toLocaleString()}</span>
        </div>

        <div className="flex items-center gap-1" title="Wishlist Adds">
          <Heart className="w-3.5 h-3.5 text-[#FF3300]" />
          <span>{metrics.wishlist.toLocaleString()}</span>
        </div>

        <div className="flex items-center gap-1" title="Cart Adds">
          <ShoppingCart className="w-3.5 h-3.5 text-[#1877F2]" />
          <span>{metrics.cartAdds.toLocaleString()}</span>
        </div>

        <div className="flex items-center gap-1" title="Bookmarks">
          <Bookmark className="w-3.5 h-3.5 text-[#8B5CF6]" />
          <span>{metrics.bookmarks.toLocaleString()}</span>
        </div>

        <div className="flex items-center gap-1" title="Comments">
          <MessageSquare className="w-3.5 h-3.5 text-[#6366F1]" />
          <span>{metrics.comments.toLocaleString()}</span>
        </div>

        <div
          className="flex items-center gap-1"
          title={`Rating ${metrics.ratingScore} (${metrics.reviewCount} reviews)`}
        >
          <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
          <span className="font-bold text-[#1E293B]">{metrics.ratingScore}</span>
          <span className="text-[#64748B]">/{metrics.reviewCount}</span>
        </div>

        <div className="flex items-center gap-1" title="Invoices / Orders">
          <Receipt className="w-3.5 h-3.5 text-[#0EA5E9]" />
          <span>{metrics.orders.toLocaleString()}</span>
        </div>

        <div className="flex items-center gap-1" title="Social Shares">
          <Share2 className="w-3.5 h-3.5 text-[#8B5CF6]" />
          <span>{metrics.shares.toLocaleString()}</span>
        </div>

        <div className="flex items-center gap-1" title="Inquiries / Calls">
          <Phone className="w-3.5 h-3.5 text-[#25D366]" />
          <span>{metrics.inquiries.toLocaleString()}</span>
        </div>
      </div>

      {/* Right: Timestamp */}
      <div className="flex items-center gap-1 text-[11px] text-[#64748B]">
        <Clock className="w-3.5 h-3.5" />
        <span>{new Date(updatedAt).toLocaleDateString()}</span>
      </div>
    </div>
  );
};
