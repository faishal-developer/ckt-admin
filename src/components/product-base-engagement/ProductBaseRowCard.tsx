"use client";

import React, { useState } from "react";
import { Check, ChevronRight, Pencil, CheckCircle2, X } from "lucide-react";
import { ProductBaseRowItem } from "@/types/productBaseEngagement";

interface ProductBaseRowCardProps {
  item: ProductBaseRowItem;
  isSelected: boolean;
  onToggleSelect: (id: string) => void;
  onUpdateItem: (updated: ProductBaseRowItem) => void;
}

export const ProductBaseRowCard: React.FC<ProductBaseRowCardProps> = ({
  item,
  isSelected,
  onToggleSelect,
  onUpdateItem,
}) => {
  const [isEditingPill, setIsEditingPill] = useState(false);
  const [editPrice, setEditPrice] = useState(item.currentPrice.toString());
  const [editOriginalPrice, setEditOriginalPrice] = useState(
    item.originalPrice.toString()
  );
  const [editActiveStock, setEditActiveStock] = useState(
    item.activeStock.toString()
  );
  const [editSecondaryStock, setEditSecondaryStock] = useState(
    item.secondaryStock.toString()
  );

  const handleSavePill = () => {
    onUpdateItem({
      ...item,
      currentPrice: Number(editPrice) || item.currentPrice,
      originalPrice: Number(editOriginalPrice) || item.originalPrice,
      activeStock: Number(editActiveStock) || item.activeStock,
      secondaryStock: Number(editSecondaryStock) || item.secondaryStock,
    });
    setIsEditingPill(false);
  };

  const handleCancelPill = () => {
    setEditPrice(item.currentPrice.toString());
    setEditOriginalPrice(item.originalPrice.toString());
    setEditActiveStock(item.activeStock.toString());
    setEditSecondaryStock(item.secondaryStock.toString());
    setIsEditingPill(false);
  };

  return (
    <div
      className={`w-full min-h-[119px] rounded-[5px] bg-white border px-5 py-3 transition-colors ${
        isSelected
          ? "border-[#1877F2] ring-1 ring-[#1877F2]/20"
          : "border-[#E2E8F0] hover:border-[#1877F2]/60"
      }`}
    >
      <div className="w-full grid grid-cols-[36px_36px_minmax(340px,1fr)_120px_85px_85px_75px_105px_105px] items-center gap-3">
        {/* Col 1: Checkbox (24px x 24px, rounded-[5px], border-[0.5px] border-[#777777]) */}
        <div className="flex items-center">
          <button
            type="button"
            onClick={() => onToggleSelect(item.id)}
            className={`w-[24px] h-[24px] rounded-[5px] border-[0.5px] border-[#777777] flex items-center justify-center transition-colors cursor-pointer ${
              isSelected ? "bg-[#1877F2] border-[#1877F2]" : "bg-white"
            }`}
            aria-label={`Select product ${item.sku}`}
          >
            {isSelected && <Check className="w-3.5 h-3.5 text-white stroke-[3]" />}
          </button>
        </div>

        {/* Col 2: Index badge (25px x 26px, rounded-[5px], bg-[#F1F4F7], centered text "1" in #777777) */}
        <div className="flex items-center justify-center">
          <div className="w-[25px] h-[26px] rounded-[5px] bg-[#F1F4F7] flex items-center justify-center text-[12px] font-semibold text-[#777777]">
            {item.sn}
          </div>
        </div>

        {/* Col 3: Product Thumbnail & SKU + Product Details Stack */}
        <div className="flex items-start gap-4">
          {/* Thumbnail & SKU Block */}
          <div className="flex flex-col items-center shrink-0">
            <div className="w-[69px] h-[69px] rounded-[5px] bg-[#F1F4F7] border border-[#777777] flex items-center justify-center overflow-hidden">
              <svg
                className="w-8 h-8 text-[#777777]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <polyline points="21 15 16 10 5 21" />
              </svg>
            </div>
            <span className="text-[13px] font-bold text-[#585858] mt-1">
              {item.sku}
            </span>
          </div>

          {/* Product Details Stack (Middle-Left) */}
          <div className="flex-1 min-w-0 space-y-0.5">
            {/* Line 1: Title */}
            <h4 className="text-[12px] font-semibold text-[#585858] truncate">
              {item.title}
            </h4>

            {/* Line 2: Breadcrumbs */}
            <p className="text-[12px] text-[#585858] truncate">
              {item.breadcrumbs}
            </p>

            {/* Line 3: Sub-specs */}
            <p className="text-[12px] text-[#BFBFBF] truncate">
              {item.subSpecs}
            </p>

            {/* Line 4: Category */}
            <p className="text-[12px] text-[#BFBFBF] truncate">
              {item.category}
            </p>

            {/* Line 5: Pricing & Stock Pill (w-[300px], h-[25px], rounded-full, bg-[#F1F4F7], px-3) */}
            {isEditingPill ? (
              <div className="w-full max-w-[320px] h-[28px] rounded-full bg-[#E2EDF4] px-2 flex items-center gap-1.5 border border-[#1877F2]">
                <input
                  type="number"
                  value={editPrice}
                  onChange={(e) => setEditPrice(e.target.value)}
                  className="w-12 h-[20px] bg-white rounded px-1 text-[11px] font-bold text-[#585858] border border-slate-200"
                  title="Current Price"
                />
                <input
                  type="number"
                  value={editOriginalPrice}
                  onChange={(e) => setEditOriginalPrice(e.target.value)}
                  className="w-12 h-[20px] bg-white rounded px-1 text-[11px] text-[#BFBFBF] border border-slate-200"
                  title="Original Price"
                />
                <input
                  type="number"
                  value={editActiveStock}
                  onChange={(e) => setEditActiveStock(e.target.value)}
                  className="w-10 h-[20px] bg-white rounded px-1 text-[11px] font-bold text-[#0059FF] border border-slate-200"
                  title="Active Stock"
                />
                <span className="text-[10px] text-[#BFBFBF]">&gt;</span>
                <input
                  type="number"
                  value={editSecondaryStock}
                  onChange={(e) => setEditSecondaryStock(e.target.value)}
                  className="w-10 h-[20px] bg-white rounded px-1 text-[11px] font-bold text-[#BFBFBF] border border-slate-200"
                  title="Secondary Stock"
                />
                <button
                  type="button"
                  onClick={handleSavePill}
                  className="p-0.5 text-emerald-600 hover:text-emerald-700"
                  title="Save"
                >
                  <CheckCircle2 className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleCancelPill}
                  className="p-0.5 text-rose-500 hover:text-rose-700"
                  title="Cancel"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="w-[300px] h-[25px] rounded-full bg-[#F1F4F7] px-3 flex items-center justify-between text-[11px]">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-[#585858]">
                    {item.currentPrice}
                  </span>
                  <span className="line-through text-[#BFBFBF]">
                    {item.originalPrice}
                  </span>
                  <span className="text-[#BFBFBF] font-normal">৳</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="font-bold text-[#0059FF]">
                    {item.activeStock}
                  </span>
                  <ChevronRight className="w-3 h-3 text-[#BFBFBF]" />
                  <span className="font-bold text-[#BFBFBF]">
                    {item.secondaryStock}
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsEditingPill(true)}
                    className="ml-1 p-0.5 text-[#777777] hover:text-[#1877F2] transition-colors cursor-pointer"
                    title="Edit Price & Stock"
                  >
                    <Pencil className="w-3 h-3" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Col 4: View / Full View ("350 / 250", text-[14px] font-semibold text-[#585858]) */}
        <div className="text-center text-[14px] font-semibold text-[#585858]">
          {item.viewFullView}
        </div>

        {/* Col 5: Rating ("1250", text-[14px] font-semibold text-[#585858]) */}
        <div className="text-center text-[14px] font-semibold text-[#585858]">
          {item.rating}
        </div>

        {/* Col 6: Review ("950", text-[14px] font-semibold text-[#585858]) */}
        <div className="text-center text-[14px] font-semibold text-[#585858]">
          {item.review}
        </div>

        {/* Col 7: Share ("125", text-[14px] font-semibold text-[#585858]) */}
        <div className="text-center text-[14px] font-semibold text-[#585858]">
          {item.share}
        </div>

        {/* Col 8: Message/Call ("105", text-[14px] font-semibold text-[#585858]) */}
        <div className="text-center text-[14px] font-semibold text-[#585858]">
          {item.messageCall}
        </div>

        {/* Col 9: Action (Two circular icon buttons: Pill badge "23" + Circular Edit button) */}
        <div className="flex items-center justify-center gap-2">
          {/* Pill badge containing "23" (w-[60px] h-[30px] rounded-full bg-[#F1F4F7]) */}
          <div className="w-[60px] h-[30px] rounded-full bg-[#F1F4F7] flex items-center justify-center text-[13px] font-semibold text-[#585858]">
            {item.actionCount}
          </div>

          {/* Circular Edit/Pencil icon button (30px x 30px, rounded-full, bg-[#F1F4F7], icon #777777) */}
          <button
            type="button"
            onClick={() => setIsEditingPill(true)}
            className="w-[30px] h-[30px] rounded-full bg-[#F1F4F7] flex items-center justify-center text-[#777777] hover:text-[#1877F2] hover:bg-[#E2EDF4] transition-colors cursor-pointer"
            title="Edit Row"
          >
            <Pencil className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
