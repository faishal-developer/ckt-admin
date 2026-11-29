"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Edit, Pencil, Trash2 } from "lucide-react";
import { ComboPackage } from "./types";
import { ComboEngagementStrip } from "./ComboEngagementStrip";

interface ComboRowCardProps {
  combo: ComboPackage;
  isSelected: boolean;
  onToggleSelect: (id: string) => void;
  onToggleStatus: (id: string) => void;
  onOpenQuickEdit: (combo: ComboPackage) => void;
  onDelete: (id: string) => void;
}

export const ComboRowCard: React.FC<ComboRowCardProps> = ({
  combo,
  isSelected,
  onToggleSelect,
  onToggleStatus,
  onOpenQuickEdit,
  onDelete,
}) => {
  const isDiscounted = combo.bundleDiscountAmount > 0;
  const displayedItems = combo.items.slice(0, 4);
  const overflowCount = combo.items.length - 4;
  const isActive = combo.status === "ACTIVE";

  return (
    <div
      className={`w-full bg-white border-2 rounded-[6px] shadow-2xs transition-all ${
        isSelected ? "border-[#1877F2]" : "border-[#E2E8F0] hover:border-[#CBD5E1]"
      }`}
    >
      {/* Band 1: Top Engagement Strip */}
      <ComboEngagementStrip
        metrics={combo.metrics}
        isSelected={isSelected}
        onToggleSelect={() => onToggleSelect(combo.id)}
        cId={combo.cId}
        updatedAt={combo.updatedAt}
      />

      {/* Band 2: Main Card Content */}
      <div className="p-3.5 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
        {/* Left: C.ID + Details */}
        <div className="flex items-start gap-3 w-full lg:w-[320px] shrink-0">
          <div className="w-[85px] shrink-0">
            <span className="text-sm font-bold text-[#1877F2] bg-[#E2EDF4] px-2.5 py-1 rounded-[4px] block text-center">
              {combo.cId}
            </span>
            <span className="text-[10px] text-[#64748B] block text-center mt-1">
              {combo.items.length} Products
            </span>
          </div>

          <div className="flex-1 min-w-0">
            <Link
              href={`/products/combos/${combo.id}/edit`}
              className="text-sm font-bold text-[#1E293B] hover:text-[#1877F2] transition-colors line-clamp-1 block"
              title={combo.title}
            >
              {combo.title}
            </Link>
            <p className="text-xs text-[#64748B] line-clamp-1 mt-0.5" title={combo.subtitle}>
              {combo.subtitle}
            </p>
            <div className="flex items-center gap-2 mt-1.5 flex-wrap">
              <span className="text-[11px] font-mono text-[#4D4D4D] bg-[#F1F4F7] px-2 py-0.5 rounded">
                SKU: {combo.sku}
              </span>
              <span className="text-[11px] font-medium text-[#1877F2] bg-[#E2EDF4] px-2 py-0.5 rounded-full">
                {combo.category}
              </span>
            </div>
          </div>
        </div>

        {/* Center-Left: Price & Stock Pill */}
        <div className="w-full lg:w-[240px] shrink-0">
          <div className="bg-[#E2E8F0] p-1.5 rounded-[6px] flex items-center justify-between gap-2 shadow-2xs">
            <div className="bg-white px-2.5 py-1.5 rounded-[4px] flex-1 min-w-0 shadow-2xs">
              <div className="flex items-baseline gap-1.5 flex-wrap">
                {isDiscounted && (
                  <span className="text-[11px] text-[#9CA3AF] line-through font-medium">
                    {combo.regularTotal.toLocaleString()}৳
                  </span>
                )}
                <span className="text-sm font-extrabold text-[#1E293B]">
                  {combo.finalPrice.toLocaleString()}৳
                </span>
                {isDiscounted && (
                  <span className="text-[10px] text-[#25D366] font-bold">
                    (-{combo.bundleDiscountAmount}৳)
                  </span>
                )}
              </div>
              <div className="flex items-center justify-between text-[11px] mt-0.5">
                <span className="text-[#64748B]">Available:</span>
                <span
                  className={`font-bold ${
                    combo.effectiveStock > 5
                      ? "text-[#25D366]"
                      : combo.effectiveStock > 0
                      ? "text-amber-500"
                      : "text-[#FF3300]"
                  }`}
                >
                  {combo.effectiveStock > 0 ? `${combo.effectiveStock} in stock` : "Out of stock"}
                </span>
              </div>
            </div>

            {/* Quick Price/Stock Edit Button */}
            <button
              type="button"
              onClick={() => onOpenQuickEdit(combo)}
              className="w-8 h-8 rounded-[4px] bg-white hover:bg-gray-50 border border-[#9CA3AF] flex items-center justify-center text-[#4D4D4D] hover:text-[#1877F2] transition-colors cursor-pointer shrink-0 shadow-2xs"
              title="Quick Edit Discount / Stock Cap"
            >
              <Pencil className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Center-Right: Bundled Product Thumbnails Strip */}
        <div className="w-full lg:w-[320px] flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0 scrollbar-none">
          {displayedItems.map((item, idx) => {
            const hasStandaloneDiscount = item.standalonePrice < item.regularPrice;
            return (
              <div
                key={`${item.productId}-${idx}`}
                className="w-[69px] shrink-0 bg-[#F9FAFB] border border-[#E2E8F0] rounded-[4px] p-1 flex flex-col items-center text-center relative group"
                title={`${item.title} (Qty: ${item.quantity})`}
              >
                {/* Quantity Badge */}
                <span className="absolute top-0.5 right-0.5 bg-[#1877F2] text-white text-[9px] font-bold px-1 rounded-full z-10">
                  ×{item.quantity}
                </span>

                {/* Thumbnail */}
                <div className="w-10 h-10 rounded relative overflow-hidden bg-gray-100 mb-1">
                  {item.imageUrl ? (
                    <Image
                      src={item.imageUrl}
                      alt={item.title}
                      fill
                      sizes="40px"
                      className="object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-[10px] text-gray-400 font-bold">
                      CKT
                    </div>
                  )}
                </div>

                {/* Category & Valuation Note */}
                <span className="text-[9px] text-[#64748B] truncate w-full font-medium">
                  {item.category}
                </span>

                {/* Strikethrough standalone discount vs locked regularPrice */}
                <div className="text-[10px] leading-tight mt-0.5">
                  {hasStandaloneDiscount && (
                    <span className="text-[8px] text-[#9CA3AF] line-through block">
                      {item.standalonePrice}৳
                    </span>
                  )}
                  <span className="font-bold text-[#1E293B]">
                    {item.regularPrice}৳
                  </span>
                </div>
              </div>
            );
          })}

          {/* Overflow pill if > 4 items */}
          {overflowCount > 0 && (
            <div className="w-[50px] h-[69px] shrink-0 bg-[#E2EDF4] border border-[#AFD8F0] rounded-[4px] flex flex-col items-center justify-center text-center">
              <span className="text-xs font-bold text-[#1877F2]">+{overflowCount}</span>
              <span className="text-[9px] text-[#64748B]">More</span>
            </div>
          )}
        </div>

        {/* Right: Status Toggle Switch + Actions */}
        <div className="w-full lg:w-[130px] flex items-center justify-between lg:justify-end gap-3 shrink-0 pt-2 lg:pt-0 border-t lg:border-t-0 border-[#E2E8F0]">
          {/* Status Toggle Switch */}
          <button
            type="button"
            role="switch"
            aria-checked={isActive}
            onClick={() => onToggleStatus(combo.id)}
            className={`w-12 h-6 rounded-full transition-colors relative cursor-pointer focus:outline-none p-0.5 ${
              isActive ? "bg-[#25D366]" : "bg-[#FF3300]"
            }`}
            title={`Status: ${combo.status} (Click to toggle)`}
          >
            <span
              className={`block w-5 h-5 rounded-full bg-white shadow-md transform transition-transform ${
                isActive ? "translate-x-6" : "translate-x-0"
              }`}
            />
          </button>

          {/* Action Links */}
          <div className="flex items-center gap-1.5">
            <Link
              href={`/products/combos/${combo.id}/edit`}
              className="w-7 h-7 rounded-[4px] bg-[#F1F4F7] hover:bg-[#E2EDF4] text-[#4D4D4D] hover:text-[#1877F2] flex items-center justify-center transition-colors"
              title="Edit Combo Package"
            >
              <Edit className="w-3.5 h-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => onDelete(combo.id)}
              className="w-7 h-7 rounded-[4px] bg-[#F1F4F7] hover:bg-red-50 text-[#4D4D4D] hover:text-[#FF3300] flex items-center justify-center transition-colors cursor-pointer"
              title="Delete Combo"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
