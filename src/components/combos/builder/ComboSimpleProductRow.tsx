"use client";

import React from "react";
import Image from "next/image";
import { Eye, Trash2 } from "lucide-react";
import { ComboBuilderItem } from "./types";

interface ComboSimpleProductRowProps {
  item: ComboBuilderItem;
  index: number;
  onToggleActive: (itemId: string) => void;
  onUpdateQty: (itemId: string, delta: number) => void;
  onRemove: (itemId: string) => void;
  onQuickView: (productId: string) => void;
}

export const ComboSimpleProductRow: React.FC<ComboSimpleProductRowProps> = ({
  item,
  index,
  onToggleActive,
  onUpdateQty,
  onRemove,
  onQuickView,
}) => {
  const isIncluded = item.isActive;
  const isDiscounted = item.effectiveUnitPrice < item.originalPrice;

  return (
    <div
      className={`w-full bg-white border-2 border-slate-200 rounded-[4px] p-3 sm:p-4 min-h-[118px] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-3.5 transition-all ${
        !isIncluded ? "opacity-60 bg-gray-50/50" : ""
      }`}
    >
      {/* Left Block: Index + Code + Toggle + Info */}
      <div className="flex items-start gap-3 flex-1 min-w-0">
        {/* Index Box (30x30px) */}
        <div className="w-[30px] h-[30px] rounded-[5px] border border-slate-300 flex items-center justify-center text-sm font-bold text-[#4D4D4D] shrink-0 bg-white">
          {index}
        </div>

        {/* Product Code / SKU */}
        <div className="w-[75px] shrink-0">
          <span className="text-sm font-bold text-[#4D4D4D] block truncate">
            {item.code}
          </span>
        </div>

        {/* Include / Exclude Toggle Pill (75x30px) */}
        <button
          type="button"
          role="switch"
          aria-checked={isIncluded}
          onClick={() => onToggleActive(item.id)}
          className="w-[75px] h-[30px] rounded-full border border-slate-300 bg-white relative cursor-pointer p-0.5 shrink-0 transition-colors focus:outline-none"
          title={isIncluded ? "Included in Combo (Click to Exclude)" : "Excluded from Combo (Click to Include)"}
        >
          <span
            className={`block w-[24px] h-[24px] rounded-full transform transition-transform ${
              isIncluded
                ? "translate-x-[44px] bg-[#25D366]"
                : "translate-x-0 bg-[#FF3300]"
            }`}
          />
        </button>

        {/* Product Info Block */}
        <div className="flex-1 min-w-0 pr-2">
          <h3
            className="text-xs sm:text-sm font-medium text-[#4D4D4D] line-clamp-2 leading-snug cursor-pointer hover:text-[#1877F2]"
            onClick={() => onQuickView(item.productId)}
            title={item.title}
          >
            {item.title}
          </h3>
          <p className="text-xs text-[#BFBFBF] truncate mt-0.5">
            SKU: {item.sku}
          </p>
          <p className="text-xs text-[#BFBFBF] truncate">
            Category: {item.category} &gt;
          </p>
        </div>
      </div>

      {/* Right Block: Thumbnail + Price/Stock/Qty Pill + Action Icons */}
      <div className="flex items-center gap-3 w-full lg:w-auto justify-between lg:justify-end shrink-0 pt-2 lg:pt-0 border-t lg:border-t-0 border-slate-100">
        {/* Thumbnail (70x70px) */}
        <div
          className="w-[70px] h-[70px] rounded-[5px] bg-[#F9FAFB] border border-slate-300 overflow-hidden relative shrink-0 cursor-pointer"
          onClick={() => onQuickView(item.productId)}
          title="View product details"
        >
          {item.thumbnailUrl ? (
            <Image
              src={item.thumbnailUrl}
              alt={item.title}
              fill
              sizes="70px"
              className="object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-xs text-gray-400 font-bold">
              CKT
            </div>
          )}
        </div>

        {/* Price & Stock/Quantity Pill (h-[34px]) */}
        <div className="h-[34px] rounded-full bg-slate-200 p-[2px] flex items-center shrink-0 shadow-2xs">
          {/* Inner white pill */}
          <div className="h-[30px] rounded-full bg-white px-3 flex items-center gap-2">
            {isDiscounted && (
              <span className="text-sm text-[#BFBFBF] line-through font-medium">
                {item.originalPrice}
              </span>
            )}
            <span className="text-sm font-bold text-[#4D4D4D]">
              {item.effectiveUnitPrice}
            </span>
            <span className="text-sm text-[#BFBFBF]">৳</span>
          </div>

          {/* Right badge: Stock count & compact quantity stepper */}
          <div className="px-2 flex items-center gap-1.5">
            <span
              className="text-sm font-bold text-[#25D366] shrink-0"
              title={`Available Stock: ${item.stock}`}
            >
              {item.stock}
            </span>

            {/* Stepper */}
            <div className="inline-flex items-center bg-white rounded-full border border-slate-200 px-1 py-0.5 text-xs">
              <button
                type="button"
                disabled={item.quantity <= 1}
                onClick={() => onUpdateQty(item.id, -1)}
                className="w-4 h-4 flex items-center justify-center text-[#4D4D4D] hover:bg-gray-100 rounded-full font-bold disabled:opacity-40"
              >
                -
              </button>
              <span className="w-5 text-center font-bold text-[#1E293B] text-xs">
                {item.quantity}
              </span>
              <button
                type="button"
                disabled={item.quantity >= item.stock}
                onClick={() => onUpdateQty(item.id, 1)}
                className="w-4 h-4 flex items-center justify-center text-[#4D4D4D] hover:bg-gray-100 rounded-full font-bold disabled:opacity-40"
              >
                +
              </button>
            </div>
          </div>
        </div>

        {/* Action Icon Buttons (30x30px) */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => onQuickView(item.productId)}
            className="w-[30px] h-[30px] rounded-[5px] bg-[#F9FAFB] border border-slate-200 hover:bg-gray-100 text-[#4D4D4D] hover:text-[#1877F2] flex items-center justify-center transition-colors cursor-pointer"
            title="Product Details Preview"
          >
            <Eye className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => onRemove(item.id)}
            className="w-[30px] h-[30px] rounded-[5px] bg-[#F9FAFB] border border-slate-200 hover:bg-red-50 text-[#4D4D4D] hover:text-[#FF3300] flex items-center justify-center transition-colors cursor-pointer"
            title="Remove from Combo"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
