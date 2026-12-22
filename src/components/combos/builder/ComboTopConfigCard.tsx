"use client";

import React from "react";
import { ChevronDown } from "lucide-react";
import { ComboDiscountType, ComboSummaryRecord } from "./types";

interface ComboTopConfigCardProps {
  title: string;
  onTitleChange: (val: string) => void;
  existingCombos: ComboSummaryRecord[];
  selectedComboId: string;
  onSelectCombo: (comboId: string) => void;
  categories: string[];
  selectedCategory: string;
  onCategoryChange: (cat: string) => void;
  discountType: ComboDiscountType;
  onDiscountTypeChange: (type: ComboDiscountType) => void;
  discountAmount: number | string;
  onDiscountAmountChange: (val: number | string) => void;
}

export const ComboTopConfigCard: React.FC<ComboTopConfigCardProps> = ({
  title,
  onTitleChange,
  existingCombos,
  selectedComboId,
  onSelectCombo,
  categories,
  selectedCategory,
  onCategoryChange,
  discountType,
  onDiscountTypeChange,
  discountAmount,
  onDiscountAmountChange,
}) => {
  return (
    <div className="w-full bg-[#F9FAFB] rounded-[5px] shadow-2xs border border-gray-200 p-4 sm:p-5 space-y-3">
      {/* 1. Combo Title Input (Full Width) */}
      <div>
        <input
          type="text"
          value={title}
          onChange={(e) => onTitleChange(e.target.value)}
          placeholder="Write New Combo Title"
          className="w-full h-[40px] rounded-[2px] border border-slate-300 px-3 text-sm text-[#1E293B] bg-white placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#1877F2] transition-colors"
        />
      </div>

      {/* 2. Mode Separator */}
      <div className="text-sm text-[#4D4D4D] text-center font-medium select-none">
        or
      </div>

      {/* 3. Row 1: Existing Combo Selector & Category Filter (2-Column Grid) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {/* Left Dropdown: Select any Combo */}
        <div className="relative">
          <select
            value={selectedComboId}
            onChange={(e) => onSelectCombo(e.target.value)}
            className="w-full h-[40px] rounded-full bg-white border border-slate-300 pl-4 pr-10 text-sm font-medium text-[#4D4D4D] appearance-none focus:outline-none focus:border-[#1877F2] cursor-pointer"
          >
            <option value="">Select any Combo</option>
            {existingCombos.map((combo) => (
              <option key={combo.id} value={combo.id}>
                {combo.title} ({combo.status === "PUBLISHED" ? "Published" : "Draft"} • {combo.activeItemCount} items • ৳{combo.grandTotal.toLocaleString()})
              </option>
            ))}
          </select>
          <ChevronDown className="w-4 h-4 text-[#4D4D4D] absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>

        {/* Right Dropdown: Category Filter */}
        <div className="relative">
          <select
            value={selectedCategory}
            onChange={(e) => onCategoryChange(e.target.value)}
            className="w-full h-[40px] rounded-full bg-white border border-slate-300 pl-4 pr-10 text-sm font-medium text-[#4D4D4D] appearance-none focus:outline-none focus:border-[#1877F2] cursor-pointer"
          >
            <option value="ALL">Category: All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                Category: {cat}
              </option>
            ))}
          </select>
          <ChevronDown className="w-4 h-4 text-[#4D4D4D] absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>
      </div>

      {/* 4. Row 2: Discount Configuration */}
      <div className="pt-2">
        <div className="text-center mb-2">
          <span className="text-sm font-semibold text-[#4D4D4D] underline underline-offset-4">
            Discount
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {/* Left Pill Dropdown: Discount Type */}
          <div className="relative">
            <select
              value={discountType}
              onChange={(e) => onDiscountTypeChange(e.target.value as ComboDiscountType)}
              className="w-full h-[40px] rounded-full bg-white border border-slate-300 pl-4 pr-10 text-sm font-medium text-[#4D4D4D] appearance-none focus:outline-none focus:border-[#1877F2] cursor-pointer"
            >
              <option value="FLAT">Discount Type: Flat (৳)</option>
              <option value="PERCENTAGE">Discount Type: Percentage (%)</option>
            </select>
            <ChevronDown className="w-4 h-4 text-[#4D4D4D] absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          {/* Right Pill Input: Amount */}
          <div className="w-full h-[40px] rounded-full bg-white border border-slate-300 px-4 flex items-center gap-2">
            <span className="text-sm font-medium text-[#4D4D4D] shrink-0">
              Amount:
            </span>
            <input
              type="number"
              min="0"
              step="any"
              value={discountAmount}
              onChange={(e) => onDiscountAmountChange(e.target.value)}
              placeholder="0"
              className="w-full bg-transparent text-sm font-bold text-[#1E293B] focus:outline-none"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
