"use client";

import React, { useState } from "react";
import { X, DollarSign, Check } from "lucide-react";
import { ProductItem } from "./types";

interface QuickPriceEditPopoverProps {
  product: ProductItem | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (productId: string, regularPrice: number, sellingPrice: number) => void;
}

interface PriceEditFormProps {
  product: ProductItem;
  onClose: () => void;
  onSave: (productId: string, regularPrice: number, sellingPrice: number) => void;
}

const PriceEditForm: React.FC<PriceEditFormProps> = ({ product, onClose, onSave }) => {
  const [regularPrice, setRegularPrice] = useState<number>(product.regularPrice);
  const [sellingPrice, setSellingPrice] = useState<number>(product.sellingPrice);
  const [error, setError] = useState<string>("");

  const discountAmount = Math.max(0, regularPrice - sellingPrice);
  const discountPercent = regularPrice > 0 ? ((discountAmount / regularPrice) * 100).toFixed(1) : "0.0";
  const estimatedMargin = Math.round(product.marginTk * (sellingPrice / (product.sellingPrice || 1)));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (regularPrice <= 0 || sellingPrice <= 0) {
      setError("Prices must be greater than zero.");
      return;
    }
    if (sellingPrice > regularPrice) {
      setError("Selling price cannot exceed regular price.");
      return;
    }
    setError("");
    onSave(product.id, regularPrice, sellingPrice);
    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="p-5 space-y-4">
      {/* Product Summary */}
      <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-[6px] p-3">
        <div className="flex items-center justify-between text-xs font-mono text-[#64748B]">
          <span>{product.pId}</span>
          <span>{product.sku}</span>
        </div>
        <p className="text-xs font-semibold text-[#1E293B] mt-1 line-clamp-1">{product.title}</p>
      </div>

      {/* Input Fields */}
      <div className="grid grid-cols-2 gap-3">
        {/* Regular Price */}
        <div>
          <label className="block text-xs font-semibold text-[#4D4D4D] mb-1">
            Regular Price (৳)
          </label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-gray-400">৳</span>
            <input
              type="number"
              min={1}
              value={regularPrice || ""}
              onChange={(e) => {
                setError("");
                setRegularPrice(Number(e.target.value));
              }}
              className="w-full h-9 pl-7 pr-3 rounded border border-[#9CA3AF] text-xs font-semibold text-[#1E293B] focus:outline-none focus:border-[#1877F2]"
              required
            />
          </div>
        </div>

        {/* Selling Price */}
        <div>
          <label className="block text-xs font-semibold text-[#4D4D4D] mb-1">
            Selling Price (৳)
          </label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-bold text-gray-400">৳</span>
            <input
              type="number"
              min={1}
              value={sellingPrice || ""}
              onChange={(e) => {
                setError("");
                setSellingPrice(Number(e.target.value));
              }}
              className="w-full h-9 pl-7 pr-3 rounded border border-[#9CA3AF] text-xs font-semibold text-[#1877F2] focus:outline-none focus:border-[#1877F2]"
              required
            />
          </div>
        </div>
      </div>

      {/* Margin / Discount Preview */}
      <div className="flex items-center justify-between text-xs px-2 py-1.5 bg-[#E8FFEA] text-[#25D366] rounded font-semibold">
        <span>Discount: ৳{discountAmount} ({discountPercent}%)</span>
        <span>Est. Margin: +৳{estimatedMargin}</span>
      </div>

      {error && <p className="text-xs text-[#FF3300] font-medium">{error}</p>}

      {/* Action Buttons */}
      <div className="flex items-center justify-end gap-2 pt-2 border-t border-gray-100">
        <button
          type="button"
          onClick={onClose}
          className="px-4 py-2 text-xs font-semibold text-[#4D4D4D] hover:bg-gray-100 rounded transition-colors cursor-pointer"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-4 py-2 text-xs font-semibold bg-[#1877F2] hover:bg-[#1565D8] text-white rounded flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
        >
          <Check className="w-3.5 h-3.5" />
          <span>Save Price</span>
        </button>
      </div>
    </form>
  );
};

export const QuickPriceEditPopover: React.FC<QuickPriceEditPopoverProps> = ({
  product,
  isOpen,
  onClose,
  onSave,
}) => {
  if (!isOpen || !product) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-gray-200 bg-[#F9FAFB]">
          <div className="flex items-center gap-2">
            <DollarSign className="w-4 h-4 text-[#1877F2]" />
            <h3 className="text-sm font-bold text-[#1E293B]">Quick Price Update</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Dynamic Key-Form */}
        <PriceEditForm
          key={`${product.id}-${product.sellingPrice}-${product.regularPrice}`}
          product={product}
          onClose={onClose}
          onSave={onSave}
        />
      </div>
    </div>
  );
};
