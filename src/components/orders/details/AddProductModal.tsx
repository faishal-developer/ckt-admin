"use client";

import React, { useState } from "react";
import { X, Search, Plus, Cpu } from "lucide-react";
import { AVAILABLE_CATALOG_PRODUCTS } from "./singleOrderMockData";
import { SingleOrderItem } from "./singleOrderTypes";

interface AddProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddProduct: (item: SingleOrderItem) => void;
}

export function AddProductModal({ isOpen, onClose, onAddProduct }: AddProductModalProps) {
  const [searchTerm, setSearchTerm] = useState("");

  if (!isOpen) return null;

  const filteredCatalog = AVAILABLE_CATALOG_PRODUCTS.filter((prod) =>
    prod.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    prod.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
    prod.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSelect = (prod: typeof AVAILABLE_CATALOG_PRODUCTS[0]) => {
    onAddProduct({
      id: prod.id,
      title: prod.title,
      variants: prod.variants,
      sku: prod.sku,
      category: prod.category,
      unitPrice: prod.unitPrice,
      quantity: 1,
      itemDiscountTk: 0,
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/40 backdrop-blur-2xs flex items-center justify-center p-4">
      <div className="w-full max-w-lg bg-white rounded-lg shadow-xl border border-gray-200 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="px-5 py-3.5 bg-[#F8FAFC] border-b border-gray-200 flex items-center justify-between">
          <h3 className="text-sm font-bold text-[#0C3B79] flex items-center gap-1.5">
            <Plus className="w-4 h-4 text-[#1877F2]" /> Add Product to Order
          </h3>
          <button onClick={onClose} className="p-1 rounded-full text-gray-500 hover:bg-gray-200">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Search */}
        <div className="p-4 border-b border-gray-100">
          <div className="relative">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search catalog by title, SKU, category..."
              className="w-full h-9 pl-9 pr-3 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-[#1877F2]"
            />
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        {/* Product List */}
        <div className="max-h-72 overflow-y-auto p-4 space-y-2">
          {filteredCatalog.map((prod) => (
            <div
              key={prod.id}
              className="p-3 rounded-lg border border-gray-200 hover:border-[#1877F2] flex items-center justify-between gap-3 bg-white hover:bg-blue-50/20 transition-all text-xs"
            >
              <div className="flex items-center gap-2.5 flex-1 min-w-0">
                <div className="w-9 h-9 rounded bg-[#F2F2F2] border border-[#CBD5E1] flex items-center justify-center shrink-0 text-gray-500">
                  <Cpu className="w-4 h-4" />
                </div>
                <div className="truncate">
                  <p className="font-semibold text-[#4D4D4D] truncate">{prod.title}</p>
                  <p className="text-[11px] text-gray-400">{prod.variants} • SKU: {prod.sku}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <span className="font-bold text-sm text-[#0C3B79]">{prod.unitPrice}৳</span>
                <button
                  type="button"
                  onClick={() => handleSelect(prod)}
                  className="px-3 py-1.5 rounded bg-[#1877F2] text-white font-bold text-xs hover:bg-[#1664D9] transition-colors"
                >
                  Add
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="px-5 py-2.5 bg-[#F8FAFC] border-t border-gray-200 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 rounded text-xs font-semibold text-gray-600 hover:bg-gray-200"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
