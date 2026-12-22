"use client";

import React from "react";
import Image from "next/image";
import { Plus, Trash2, Search } from "lucide-react";
import { ComboPackageItem } from "./types";
import { CatalogProduct, MOCK_CATALOG_PRODUCTS } from "./mockCatalogProducts";

interface ComboFormItemsTableProps {
  items: ComboPackageItem[];
  catalogSearch: string;
  onSearchChange: (q: string) => void;
  onAddItem: (prod: CatalogProduct) => void;
  onUpdateQty: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
}

export const ComboFormItemsTable: React.FC<ComboFormItemsTableProps> = ({
  items,
  catalogSearch,
  onSearchChange,
  onAddItem,
  onUpdateQty,
  onRemoveItem,
}) => {
  const filteredCatalog = MOCK_CATALOG_PRODUCTS.filter(
    (p) =>
      p.title.toLowerCase().includes(catalogSearch.toLowerCase()) ||
      p.sku.toLowerCase().includes(catalogSearch.toLowerCase()) ||
      p.category.toLowerCase().includes(catalogSearch.toLowerCase())
  );

  return (
    <div className="bg-white border border-[#E2E8F0] rounded-[6px] p-5 shadow-2xs flex flex-col gap-4">
      <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2.5">
        <div>
          <h2 className="text-sm font-bold text-[#1E293B]">
            2. Products in this Bundle ({items.length})
          </h2>
          <p className="text-[11px] text-[#64748B]">
            Bundled unit price is locked to regularPrice. Standalone sale prices are ignored.
          </p>
        </div>
      </div>

      {/* Selected items table */}
      {items.length === 0 ? (
        <div className="p-8 text-center text-xs text-[#9CA3AF] border-2 border-dashed border-[#E2E8F0] rounded-[6px]">
          No products added yet. Select products from the catalog picker below.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b border-[#E2E8F0] text-[#64748B] font-bold">
                <th className="pb-2">Product</th>
                <th className="pb-2">Standalone</th>
                <th className="pb-2">Bundle Unit (Regular)</th>
                <th className="pb-2 text-center">Qty</th>
                <th className="pb-2 text-right">Line Subtotal</th>
                <th className="pb-2 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {items.map((item) => {
                const hasStandaloneSale = item.standalonePrice < item.regularPrice;
                const lineTotal = item.regularPrice * item.quantity;
                return (
                  <tr key={item.productId} className="hover:bg-[#F9FAFB]">
                    <td className="py-2.5 flex items-center gap-2.5">
                      <div className="w-9 h-9 rounded relative overflow-hidden bg-gray-100 shrink-0">
                        {item.imageUrl ? (
                          <Image
                            src={item.imageUrl}
                            alt={item.title}
                            fill
                            sizes="36px"
                            className="object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center font-bold text-[9px] text-gray-400">
                            CKT
                          </div>
                        )}
                      </div>
                      <div className="min-w-0">
                        <span className="font-bold text-[#1E293B] block truncate max-w-[180px]">
                          {item.title}
                        </span>
                        <span className="text-[10px] text-[#64748B] font-mono">
                          {item.sku}
                        </span>
                      </div>
                    </td>

                    <td className="py-2.5">
                      <span
                        className={`${
                          hasStandaloneSale
                            ? "line-through text-[#9CA3AF]"
                            : "text-[#64748B]"
                        }`}
                      >
                        {item.standalonePrice} ৳
                      </span>
                    </td>

                    <td className="py-2.5">
                      <span className="font-bold text-[#1877F2] bg-[#E2EDF4] px-2 py-0.5 rounded">
                        {item.regularPrice} ৳
                      </span>
                    </td>

                    <td className="py-2.5 text-center">
                      <div className="inline-flex items-center border border-slate-200 rounded-[4px] bg-white">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.productId, -1)}
                          className="w-6 h-6 flex items-center justify-center text-[#4D4D4D] hover:bg-gray-100 font-bold"
                        >
                          -
                        </button>
                        <span className="w-7 text-center font-bold text-[#1E293B]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.productId, 1)}
                          className="w-6 h-6 flex items-center justify-center text-[#4D4D4D] hover:bg-gray-100 font-bold"
                        >
                          +
                        </button>
                      </div>
                    </td>

                    <td className="py-2.5 text-right font-extrabold text-[#1E293B]">
                      {lineTotal.toLocaleString()} ৳
                    </td>

                    <td className="py-2.5 text-right">
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.productId)}
                        className="w-7 h-7 rounded-[4px] hover:bg-red-50 text-[#FF3300] inline-flex items-center justify-center transition-colors cursor-pointer"
                        title="Remove item"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Catalog Search & Fast Add Picker */}
      <div className="mt-4 pt-4 border-t border-[#E2E8F0]">
        <div className="flex items-center justify-between gap-3 mb-3">
          <span className="text-xs font-bold text-[#4D4D4D]">
            Add Products from Catalog:
          </span>
          <div className="relative w-64">
            <input
              type="text"
              value={catalogSearch}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search catalog products..."
              className="w-full h-8 pl-3 pr-8 rounded-full border border-slate-200 bg-[#F9FAFB] text-xs text-[#1E293B] focus:outline-none focus:border-[#1877F2]"
            />
            <Search className="w-3.5 h-3.5 text-[#9CA3AF] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-56 overflow-y-auto pr-1">
          {filteredCatalog.map((prod) => {
            const isAlreadyAdded = items.some((it) => it.productId === prod.id);
            return (
              <div
                key={prod.id}
                className="p-2 border border-[#E2E8F0] rounded-[5px] bg-[#F9FAFB] flex items-center justify-between gap-2 hover:border-[#1877F2] transition-colors"
              >
                <div className="min-w-0">
                  <span className="font-bold text-[11px] text-[#1E293B] truncate block">
                    {prod.title}
                  </span>
                  <div className="flex items-center gap-2 text-[10px] text-[#64748B]">
                    <span>Regular: {prod.regularPrice}৳</span>
                    <span>Stock: {prod.stock}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onAddItem(prod)}
                  className={`h-7 px-2.5 rounded-[4px] text-[11px] font-semibold flex items-center gap-1 shrink-0 transition-colors cursor-pointer ${
                    isAlreadyAdded
                      ? "bg-[#E2EDF4] text-[#1877F2] hover:bg-[#d4e7f5]"
                      : "bg-[#1877F2] text-white hover:bg-[#1664d9]"
                  }`}
                >
                  <Plus className="w-3 h-3" />
                  <span>{isAlreadyAdded ? "+ Add More" : "Add"}</span>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
