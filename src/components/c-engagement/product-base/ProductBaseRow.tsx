"use client";

import React, { useState, useRef, useEffect } from "react";
import { Check, SquarePen, Image as ImageIcon, ChevronRight } from "lucide-react";
import { ProductEngagementItem } from "./types";

interface ProductBaseRowProps {
  item: ProductEngagementItem;
  isSelected: boolean;
  onToggleSelect: (id: string) => void;
  onUpdateItem: (updated: ProductEngagementItem) => void;
  onOpenMessageModal: (item: ProductEngagementItem) => void;
  onOpenActionModal: (item: ProductEngagementItem) => void;
}

export const ProductBaseRow: React.FC<ProductBaseRowProps> = ({
  item,
  isSelected,
  onToggleSelect,
  onUpdateItem,
  onOpenMessageModal,
  onOpenActionModal,
}) => {
  const [isQuickEditOpen, setIsQuickEditOpen] = useState(false);
  const [tempPrice, setTempPrice] = useState(item.currentPrice);
  const [tempOriginalPrice, setTempOriginalPrice] = useState(item.originalPrice);
  const [tempActiveStock, setTempActiveStock] = useState(item.activeStock);
  const [tempReservedStock, setTempReservedStock] = useState(item.reservedStock);
  const popoverRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (popoverRef.current && !popoverRef.current.contains(e.target as Node)) {
        setIsQuickEditOpen(false);
      }
    }
    if (isQuickEditOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isQuickEditOpen]);

  const handleSaveQuickEdit = () => {
    onUpdateItem({
      ...item,
      currentPrice: Number(tempPrice) || 0,
      originalPrice: Number(tempOriginalPrice) || 0,
      activeStock: Number(tempActiveStock) || 0,
      reservedStock: Number(tempReservedStock) || 0,
    });
    setIsQuickEditOpen(false);
  };

  return (
    <div className="w-full min-h-[119px] bg-white border border-[#E2E8F0] rounded-[5px] py-2.5 px-1 flex items-center hover:border-slate-200 transition-colors relative">
      {/* 1. Checkbox Column */}
      <div className="w-[48px] shrink-0 flex items-center justify-center">
        <button
          type="button"
          onClick={() => onToggleSelect(item.id)}
          className={`w-[24px] h-[26px] rounded-[5px] border flex items-center justify-center cursor-pointer transition-colors ${
            isSelected
              ? "bg-[#1877F2] border-[#1877F2] text-white"
              : "bg-white border-[#777777] hover:border-[#1877F2]"
          }`}
          aria-label={`Select product ${item.title}`}
        >
          {isSelected && <Check size={16} strokeWidth={3} />}
        </button>
      </div>

      {/* 2. SN Badge */}
      <div className="w-[45px] shrink-0 flex items-center justify-center">
        <div className="w-[25px] h-[26px] bg-[#F1F4F7] rounded-[5px] text-[#777777] text-[13px] font-semibold flex items-center justify-center">
          {item.sn}
        </div>
      </div>

      {/* 3. Product Image + Code */}
      <div className="w-[95px] shrink-0 flex flex-col items-center justify-center px-1">
        <div className="w-[69px] h-[69px] bg-[#F1F4F7] border border-[#777777] rounded-[5px] flex items-center justify-center overflow-hidden">
          {item.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={item.image}
              alt={item.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="flex flex-col items-center justify-center text-[#777777]">
              <ImageIcon size={28} strokeWidth={1.5} />
            </div>
          )}
        </div>
        <span className="text-[12px] font-semibold text-[#585858] mt-1.5 text-center">
          {item.pid}
        </span>
      </div>

      {/* 4. Name + Category + SKU + Price + Stock Stack */}
      <div className="flex-1 min-w-[330px] px-3 flex flex-col justify-center">
        {/* Title (2 lines max, truncated) */}
        <h4 className="text-[12px] leading-[15px] font-semibold text-[#585858] line-clamp-2">
          {item.title}
        </h4>

        {/* SKU Line */}
        <p className="text-[11px] text-[#BFBFBF] mt-1 font-mono">{item.sku}</p>

        {/* Category Line */}
        <p className="text-[11px] text-[#BFBFBF] flex items-center gap-0.5 mt-0.5">
          <span>{item.category}</span>
          <ChevronRight size={12} className="text-[#BFBFBF]" />
        </p>

        {/* Inline Price & Stock Pill */}
        <div className="relative mt-1.5">
          <div className="w-[300px] h-[25px] bg-[#F1F4F7] rounded-full px-3.5 flex items-center justify-between">
            {/* Left: Price group */}
            <div className="flex items-center">
              <span className="text-[12px] font-bold text-[#585858]">
                {item.currentPrice}
              </span>
              <span className="text-[11px] text-[#BFBFBF] line-through ml-2">
                {item.originalPrice}
              </span>
              <span className="text-[12px] text-[#BFBFBF] ml-1.5 font-bold">৳</span>
            </div>

            {/* Center: Stock group */}
            <div className="flex items-center">
              <span className="text-[12px] font-bold text-[#0059FF]">
                {item.activeStock}
              </span>
              <span className="text-[12px] font-bold text-[#BFBFBF] ml-8">
                {item.reservedStock}
              </span>
            </div>

            {/* Right: Quick Edit trigger */}
            <button
              type="button"
              onClick={() => {
                setTempPrice(item.currentPrice);
                setTempOriginalPrice(item.originalPrice);
                setTempActiveStock(item.activeStock);
                setTempReservedStock(item.reservedStock);
                setIsQuickEditOpen(true);
              }}
              className="text-[#777777] hover:text-[#1877F2] transition-colors p-0.5 cursor-pointer"
              title="Quick edit price & stock"
            >
              <SquarePen size={13} />
            </button>
          </div>

          {/* Quick Edit Popover */}
          {isQuickEditOpen && (
            <div
              ref={popoverRef}
              className="absolute left-0 top-8 z-40 bg-white border border-slate-200 rounded-[6px] shadow-xl p-3 w-[290px] animate-in fade-in zoom-in-95 duration-150"
            >
              <div className="text-xs font-bold text-[#4D4D4D] pb-1.5 border-b border-[#E2E8F0] mb-2 flex justify-between items-center">
                <span>Quick Update: Price & Stock</span>
                <span className="text-[11px] text-[#1877F2] font-mono">{item.pid}</span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <div>
                  <label className="text-[10px] text-[#808080] block mb-0.5">Price (৳)</label>
                  <input
                    type="number"
                    value={tempPrice}
                    onChange={(e) => setTempPrice(Number(e.target.value))}
                    className="w-full h-7 px-2 border border-slate-200 rounded text-xs outline-none focus:border-[#1877F2]"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-[#808080] block mb-0.5">Original (৳)</label>
                  <input
                    type="number"
                    value={tempOriginalPrice}
                    onChange={(e) => setTempOriginalPrice(Number(e.target.value))}
                    className="w-full h-7 px-2 border border-slate-200 rounded text-xs outline-none focus:border-[#1877F2]"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-[#808080] block mb-0.5">Active Stock</label>
                  <input
                    type="number"
                    value={tempActiveStock}
                    onChange={(e) => setTempActiveStock(Number(e.target.value))}
                    className="w-full h-7 px-2 border border-slate-200 rounded text-xs outline-none focus:border-[#1877F2] text-[#0059FF] font-bold"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-[#808080] block mb-0.5">Reserved Stock</label>
                  <input
                    type="number"
                    value={tempReservedStock}
                    onChange={(e) => setTempReservedStock(Number(e.target.value))}
                    className="w-full h-7 px-2 border border-slate-200 rounded text-xs outline-none focus:border-[#1877F2]"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 mt-3 pt-2 border-t border-[#E2E8F0]">
                <button
                  type="button"
                  onClick={() => setIsQuickEditOpen(false)}
                  className="px-2.5 py-1 text-[11px] text-[#4D4D4D] hover:bg-gray-100 rounded"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSaveQuickEdit}
                  className="px-3 py-1 text-[11px] font-semibold bg-[#1877F2] text-white rounded hover:bg-[#166fe5]"
                >
                  Save
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 5. View / Full View */}
      <div className="w-[130px] shrink-0 text-center text-[13px] font-semibold text-[#585858]">
        {item.viewCount} / {item.fullViewCount}
      </div>

      {/* 6. Love */}
      <div className="w-[80px] shrink-0 text-center text-[13px] font-semibold text-[#585858]">
        {item.loveCount}
      </div>

      {/* 7. Question */}
      <div className="w-[90px] shrink-0 text-center text-[13px] font-semibold text-[#585858]">
        {item.questionCount}
      </div>

      {/* 8. Rating */}
      <div className="w-[85px] shrink-0 text-center text-[13px] font-semibold text-[#585858]">
        {item.ratingCount}
      </div>

      {/* 9. Review */}
      <div className="w-[85px] shrink-0 text-center text-[13px] font-semibold text-[#585858]">
        {item.reviewCount}
      </div>

      {/* 10. Share */}
      <div className="w-[80px] shrink-0 text-center text-[13px] font-semibold text-[#585858]">
        {item.shareCount}
      </div>

      {/* 11. Message/Call Pill */}
      <div className="w-[110px] shrink-0 text-center">
        <button
          type="button"
          onClick={() => onOpenMessageModal(item)}
          className="w-[60px] h-[30px] mx-auto bg-[#F1F4F7] rounded-full flex items-center justify-center text-[13px] font-semibold text-[#585858] hover:bg-[#1877F2]/10 hover:text-[#1877F2] transition-colors cursor-pointer"
        >
          {item.messageCallCount}
        </button>
      </div>

      {/* 12. Action Button */}
      <div className="w-[70px] shrink-0 text-center">
        <button
          type="button"
          onClick={() => onOpenActionModal(item)}
          className="w-[30px] h-[30px] mx-auto bg-[#F1F4F7] rounded-full flex items-center justify-center text-[#777777] hover:bg-gray-200 transition-colors cursor-pointer"
          title="Product action & details"
        >
          <SquarePen size={14} />
        </button>
      </div>
    </div>
  );
};
