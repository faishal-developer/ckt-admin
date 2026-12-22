"use client";

import React from "react";
import Image from "next/image";
import { ChevronDown, ChevronUp, Eye, Trash2 } from "lucide-react";
import { ComboBuilderItem, ComboVariantItem } from "./types";

interface ComboVariableProductRowProps {
  item: ComboBuilderItem;
  index: number;
  onToggleExpand: (itemId: string) => void;
  onToggleVariantActive: (itemId: string, variantId: string) => void;
  onUpdateVariantQty: (itemId: string, variantId: string, delta: number) => void;
  onRemove: (itemId: string) => void;
  onQuickView: (productId: string) => void;
}

export const ComboVariableProductRow: React.FC<ComboVariableProductRowProps> = ({
  item,
  index,
  onToggleExpand,
  onToggleVariantActive,
  onUpdateVariantQty,
  onRemove,
  onQuickView,
}) => {
  const isExpanded = item.isExpanded ?? true;
  const variants = item.variants || [];

  return (
    <div className="w-full bg-white border-2 border-slate-200 rounded-[4px] p-3 sm:p-4 space-y-3 transition-all">
      {/* Parent Header Row */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-3.5">
        <div className="flex items-start gap-3 flex-1 min-w-0">
          {/* Index Box (30x30px) */}
          <div className="w-[30px] h-[30px] rounded-[5px] border border-slate-300 flex items-center justify-center text-sm font-bold text-[#4D4D4D] shrink-0 bg-white">
            {index}
          </div>

          {/* Product Code */}
          <div className="w-[75px] shrink-0">
            <span className="text-sm font-bold text-[#4D4D4D] block truncate">
              {item.code}
            </span>
          </div>

          {/* Blue Expand/Collapse Pill Button (w-[60px] h-[30px]) */}
          <button
            type="button"
            onClick={() => onToggleExpand(item.id)}
            className="w-[60px] h-[30px] rounded-full bg-[#1877F2] hover:bg-[#166FE5] text-white text-xs font-semibold flex items-center justify-center gap-1 shrink-0 transition-colors cursor-pointer shadow-2xs"
            title={isExpanded ? "Collapse Variants" : "Expand Variants"}
          >
            <span>{variants.length}V</span>
            {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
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

        {/* Right: Parent Thumbnail + Action Icons */}
        <div className="flex items-center gap-3 w-full lg:w-auto justify-between lg:justify-end shrink-0 pt-2 lg:pt-0 border-t lg:border-t-0 border-slate-100">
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
              title="Remove Variable Product"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Variant Sub-Rows (when expanded) */}
      {isExpanded && (
        <div className="pl-4 sm:pl-8 border-l-2 border-slate-200 space-y-2.5 pt-1">
          {variants.map((v: ComboVariantItem) => {
            const isVarIncluded = v.isActive;
            const isDiscounted = v.effectiveUnitPrice < v.originalPrice;
            const attrText = Object.entries(v.attributes)
              .map(([k, val]) => `${k}: ${val}`)
              .join(" | ");

            return (
              <div
                key={v.id}
                className={`bg-[#F9FAFB] border border-slate-200 rounded-[4px] p-2.5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 ${
                  !isVarIncluded ? "opacity-60" : ""
                }`}
              >
                {/* Variant Code + Toggle + Details */}
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <span className="text-xs font-bold text-[#1877F2] font-mono shrink-0">
                    {v.code}
                  </span>

                  {/* Individual Active/Inactive Toggle Switch */}
                  <button
                    type="button"
                    role="switch"
                    aria-checked={isVarIncluded}
                    onClick={() => onToggleVariantActive(item.id, v.id)}
                    className="w-[60px] h-[26px] rounded-full border border-slate-300 bg-white relative cursor-pointer p-0.5 shrink-0 transition-colors focus:outline-none"
                    title={isVarIncluded ? "Active Variant" : "Inactive Variant"}
                  >
                    <span
                      className={`block w-[20px] h-[20px] rounded-full transform transition-transform ${
                        isVarIncluded
                          ? "translate-x-[34px] bg-[#25D366]"
                          : "translate-x-0 bg-[#FF3300]"
                      }`}
                    />
                  </button>

                  <div className="min-w-0 flex-1">
                    <span className="text-xs font-semibold text-[#1E293B] block truncate">
                      {v.title}
                    </span>
                    <span className="text-[11px] text-[#64748B] block truncate">
                      {attrText} • SKU: {v.sku}
                    </span>
                  </div>
                </div>

                {/* Right: Variant Thumbnail + Price/Stock Pill */}
                <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end shrink-0">
                  <div className="w-[50px] h-[50px] rounded-[4px] border border-slate-200 overflow-hidden relative shrink-0">
                    {v.thumbnailUrl ? (
                      <Image
                        src={v.thumbnailUrl}
                        alt={v.title}
                        fill
                        sizes="50px"
                        className="object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-[10px] text-gray-400">
                        CKT
                      </div>
                    )}
                  </div>

                  {/* Variant Price & Stock/Quantity Pill */}
                  <div className="h-[34px] rounded-full bg-slate-200 p-[2px] flex items-center shrink-0">
                    <div className="h-[30px] rounded-full bg-white px-3 flex items-center gap-2">
                      {isDiscounted && (
                        <span className="text-xs text-[#BFBFBF] line-through font-medium">
                          {v.originalPrice}
                        </span>
                      )}
                      <span className="text-xs font-bold text-[#4D4D4D]">
                        {v.effectiveUnitPrice}
                      </span>
                      <span className="text-xs text-[#BFBFBF]">৳</span>
                    </div>

                    <div className="px-2 flex items-center gap-1.5">
                      <span className="text-xs font-bold text-[#25D366]">
                        {v.stock}
                      </span>

                      <div className="inline-flex items-center bg-white rounded-full border border-slate-200 px-1 py-0.5 text-xs">
                        <button
                          type="button"
                          disabled={v.quantity <= 1}
                          onClick={() => onUpdateVariantQty(item.id, v.id, -1)}
                          className="w-3.5 h-3.5 flex items-center justify-center text-[#4D4D4D] hover:bg-gray-100 rounded-full font-bold disabled:opacity-40"
                        >
                          -
                        </button>
                        <span className="w-4 text-center font-bold text-[#1E293B] text-[11px]">
                          {v.quantity}
                        </span>
                        <button
                          type="button"
                          disabled={v.quantity >= v.stock}
                          onClick={() => onUpdateVariantQty(item.id, v.id, 1)}
                          className="w-3.5 h-3.5 flex items-center justify-center text-[#4D4D4D] hover:bg-gray-100 rounded-full font-bold disabled:opacity-40"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
