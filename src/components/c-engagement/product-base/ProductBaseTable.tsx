"use client";

import React, { useState } from "react";
import { Check, X, MessageSquare, Phone, Info } from "lucide-react";
import { ProductEngagementItem } from "./types";
import { ProductBaseRow } from "./ProductBaseRow";

interface ProductBaseTableProps {
  items: ProductEngagementItem[];
  selectedIds: string[];
  onToggleSelectAll: () => void;
  onToggleSelectRow: (id: string) => void;
  onUpdateItem: (updated: ProductEngagementItem) => void;
}

export const ProductBaseTable: React.FC<ProductBaseTableProps> = ({
  items,
  selectedIds,
  onToggleSelectAll,
  onToggleSelectRow,
  onUpdateItem,
}) => {
  const [activeMessageItem, setActiveMessageItem] = useState<ProductEngagementItem | null>(null);
  const [activeActionItem, setActiveActionItem] = useState<ProductEngagementItem | null>(null);

  const isAllSelected = items.length > 0 && items.every((item) => selectedIds.includes(item.id));
  const isPartiallySelected =
    items.length > 0 &&
    items.some((item) => selectedIds.includes(item.id)) &&
    !isAllSelected;

  return (
    <div className="w-full mt-3 overflow-x-auto">
      <div className="w-full min-w-[1200px] border border-slate-200 rounded-[5px] bg-white overflow-hidden divide-y divide-slate-200">
        {/* Table Header Bar */}
        <div className="w-full h-[42px] bg-[#F9FAFB] px-1 flex items-center">
          {/* 1. Checkbox Column */}
          <div className="w-[48px] shrink-0 flex items-center justify-center">
            <button
              type="button"
              onClick={onToggleSelectAll}
              className={`w-[24px] h-[26px] bg-white border border-slate-300 rounded-[5px] flex items-center justify-center cursor-pointer transition-colors ${
                isAllSelected || isPartiallySelected ? "bg-[#1877F2] border-[#1877F2] text-white" : ""
              }`}
              aria-label="Select all products"
            >
              {isAllSelected && <Check size={16} strokeWidth={3} />}
              {isPartiallySelected && <div className="w-2.5 h-0.5 bg-white rounded-xs" />}
            </button>
          </div>

          {/* 2. SN */}
          <div className="w-[45px] shrink-0 text-center text-[13px] font-medium text-[#4D4D4D]">
            SN
          </div>

          {/* 3. Img */}
          <div className="w-[95px] shrink-0 text-center text-[13px] font-medium text-[#4D4D4D]">
            Img
          </div>

          {/* 4. Name & Metadata */}
          <div className="flex-1 min-w-[330px] px-3 text-[13px] font-medium text-[#4D4D4D]">
            Name (Category + SKU + Price + Stock)
          </div>

          {/* 5. View / Full View */}
          <div className="w-[130px] shrink-0 text-center text-[13px] font-medium text-[#4D4D4D]">
            View / Full View
          </div>

          {/* 6. Love */}
          <div className="w-[80px] shrink-0 text-center text-[13px] font-medium text-[#4D4D4D]">
            Love
          </div>

          {/* 7. Question */}
          <div className="w-[90px] shrink-0 text-center text-[13px] font-medium text-[#4D4D4D]">
            Question
          </div>

          {/* 8. Rating */}
          <div className="w-[85px] shrink-0 text-center text-[13px] font-medium text-[#4D4D4D]">
            Rating
          </div>

          {/* 9. Review */}
          <div className="w-[85px] shrink-0 text-center text-[13px] font-medium text-[#4D4D4D]">
            Review
          </div>

          {/* 10. Share */}
          <div className="w-[80px] shrink-0 text-center text-[13px] font-medium text-[#4D4D4D]">
            Share
          </div>

          {/* 11. Message/Call */}
          <div className="w-[110px] shrink-0 text-center text-[13px] font-medium text-[#4D4D4D]">
            Message/Call
          </div>

          {/* 12. Action */}
          <div className="w-[70px] shrink-0 text-center text-[13px] font-medium text-[#4D4D4D]">
            Action
          </div>
        </div>

        {/* Product Row Cards Stack */}
        <div className="divide-y divide-slate-200">
          {items.map((item) => (
            <ProductBaseRow
              key={item.id}
              item={item}
              isSelected={selectedIds.includes(item.id)}
              onToggleSelect={onToggleSelectRow}
              onUpdateItem={onUpdateItem}
              onOpenMessageModal={setActiveMessageItem}
              onOpenActionModal={setActiveActionItem}
            />
          ))}

          {items.length === 0 && (
            <div className="w-full bg-white border border-[#E2E8F0] rounded-[5px] p-8 text-center text-[#808080]">
              No products found matching your active filter criteria.
            </div>
          )}
        </div>
      </div>

      {/* Message/Call Details Modal */}
      {activeMessageItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4 animate-in fade-in duration-150">
          <div className="bg-white rounded-[8px] border border-slate-200 max-w-md w-full p-5 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0]">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-[#1877F2]/10 text-[#1877F2] flex items-center justify-center">
                  <MessageSquare size={16} />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-[#4D4D4D]">Inquiry Communications</h3>
                  <span className="text-[11px] text-[#808080] font-mono">{activeMessageItem.pid}</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveMessageItem(null)}
                className="text-[#808080] hover:text-[#4D4D4D]"
              >
                <X size={18} />
              </button>
            </div>

            <p className="text-xs text-[#585858] font-medium line-clamp-2">
              {activeMessageItem.title}
            </p>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-[#F9FAFB] rounded-[5px] border border-[#E2E8F0] space-y-1">
                <div className="flex items-center gap-1.5 text-[#1877F2] font-semibold">
                  <MessageSquare size={14} />
                  <span>Direct Messages</span>
                </div>
                <div className="text-xl font-bold text-[#4D4D4D]">
                  {Math.round(activeMessageItem.messageCallCount * 0.65)}
                </div>
                <p className="text-[10px] text-[#808080]">Chat inquiries via web/app</p>
              </div>

              <div className="p-3 bg-[#F9FAFB] rounded-[5px] border border-[#E2E8F0] space-y-1">
                <div className="flex items-center gap-1.5 text-[#25D366] font-semibold">
                  <Phone size={14} />
                  <span>Call Inquiries</span>
                </div>
                <div className="text-xl font-bold text-[#4D4D4D]">
                  {Math.round(activeMessageItem.messageCallCount * 0.35)}
                </div>
                <p className="text-[10px] text-[#808080]">Direct hotline clicks</p>
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setActiveMessageItem(null)}
                className="px-4 py-2 bg-[#1877F2] text-white text-xs font-semibold rounded hover:bg-[#166fe5]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Action / Full Details Modal */}
      {activeActionItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4 animate-in fade-in duration-150">
          <div className="bg-white rounded-[8px] border border-slate-200 max-w-lg w-full p-5 shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-[#E2E8F0]">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-[#1877F2]/10 text-[#1877F2] flex items-center justify-center">
                  <Info size={16} />
                </div>
                <div>
                  <h3 className="font-bold text-sm text-[#4D4D4D]">Product Engagement Details</h3>
                  <span className="text-[11px] text-[#1877F2] font-mono">{activeActionItem.pid}</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveActionItem(null)}
                className="text-[#808080] hover:text-[#4D4D4D]"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-1">
              <h4 className="text-xs font-bold text-[#4D4D4D]">{activeActionItem.title}</h4>
              <p className="text-[11px] text-[#808080]">{activeActionItem.sku}</p>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center text-xs">
              <div className="bg-[#F9FAFB] p-2.5 rounded border border-[#E2E8F0]">
                <span className="text-[10px] text-[#808080] block">Views / Full</span>
                <span className="font-bold text-[#4D4D4D]">
                  {activeActionItem.viewCount} / {activeActionItem.fullViewCount}
                </span>
              </div>
              <div className="bg-[#F9FAFB] p-2.5 rounded border border-[#E2E8F0]">
                <span className="text-[10px] text-[#808080] block">Love / Like</span>
                <span className="font-bold text-[#1877F2]">{activeActionItem.loveCount}</span>
              </div>
              <div className="bg-[#F9FAFB] p-2.5 rounded border border-[#E2E8F0]">
                <span className="text-[10px] text-[#808080] block">Questions</span>
                <span className="font-bold text-[#4D4D4D]">{activeActionItem.questionCount}</span>
              </div>
              <div className="bg-[#F9FAFB] p-2.5 rounded border border-[#E2E8F0]">
                <span className="text-[10px] text-[#808080] block">Rating Count</span>
                <span className="font-bold text-[#4D4D4D]">{activeActionItem.ratingCount}</span>
              </div>
              <div className="bg-[#F9FAFB] p-2.5 rounded border border-[#E2E8F0]">
                <span className="text-[10px] text-[#808080] block">Reviews</span>
                <span className="font-bold text-[#4D4D4D]">{activeActionItem.reviewCount}</span>
              </div>
              <div className="bg-[#F9FAFB] p-2.5 rounded border border-[#E2E8F0]">
                <span className="text-[10px] text-[#808080] block">Shares</span>
                <span className="font-bold text-[#4D4D4D]">{activeActionItem.shareCount}</span>
              </div>
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setActiveActionItem(null)}
                className="px-4 py-2 bg-[#1877F2] text-white text-xs font-semibold rounded hover:bg-[#166fe5]"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
