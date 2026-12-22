"use client";

import React from "react";
import Image from "next/image";
import { Check, Plus, Layers } from "lucide-react";
import { SearchCatalogProduct } from "./types";

interface ProductSearchItemRowProps {
  product: SearchCatalogProduct;
  isAlreadyInCombo: boolean;
  isSelected: boolean;
  selectedVarIds: string[];
  onToggleProduct: (product: SearchCatalogProduct) => void;
  onToggleVariant: (product: SearchCatalogProduct, variantId: string) => void;
}

export const ProductSearchItemRow: React.FC<ProductSearchItemRowProps> = ({
  product,
  isAlreadyInCombo,
  isSelected,
  selectedVarIds,
  onToggleProduct,
  onToggleVariant,
}) => {
  return (
    <div
      className={`border rounded-[6px] p-3 transition-colors ${
        isSelected
          ? "border-[#1877F2] bg-blue-50/20"
          : "border-gray-200 bg-white hover:border-slate-200"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3 min-w-0 flex-1">
          <div className="w-12 h-12 rounded relative overflow-hidden bg-gray-100 shrink-0 border border-gray-200">
            {product.thumbnailUrl ? (
              <Image
                src={product.thumbnailUrl}
                alt={product.title}
                fill
                sizes="48px"
                className="object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-[10px] text-gray-400 font-bold">
                CKT
              </div>
            )}
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-[#1877F2] font-mono">
                {product.code}
              </span>
              {isAlreadyInCombo && (
                <span className="text-[10px] bg-amber-100 text-amber-700 font-bold px-1.5 py-0.2 rounded">
                  Added
                </span>
              )}
              {product.isVariable && (
                <span className="text-[10px] bg-purple-100 text-purple-700 font-bold px-1.5 py-0.2 rounded flex items-center gap-0.5">
                  <Layers className="w-2.5 h-2.5" />
                  {product.variants?.length} Variants
                </span>
              )}
            </div>
            <h4 className="text-xs font-bold text-[#1E293B] line-clamp-1 mt-0.5">
              {product.title}
            </h4>
            <div className="flex items-center gap-2 text-[11px] text-[#64748B] mt-0.5 flex-wrap">
              <span>SKU: {product.sku}</span>
              <span>•</span>
              <span>Price: ৳{product.basePrice}</span>
              <span>•</span>
              <span className="text-[#25D366] font-semibold">
                Stock: {product.stock}
              </span>
            </div>
          </div>
        </div>

        <div className="shrink-0">
          <button
            type="button"
            onClick={() => onToggleProduct(product)}
            className={`h-8 px-3 rounded-[4px] text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer ${
              isSelected
                ? "bg-[#1877F2] text-white"
                : "bg-[#F1F4F7] text-[#4D4D4D] hover:bg-[#E2EDF4] hover:text-[#1877F2]"
            }`}
          >
            {isSelected ? (
              <Check className="w-3.5 h-3.5" />
            ) : (
              <Plus className="w-3.5 h-3.5" />
            )}
            <span>{isSelected ? "Selected" : "Add"}</span>
          </button>
        </div>
      </div>

      {product.isVariable && product.variants && (
        <div className="mt-2.5 pt-2 border-t border-gray-100 pl-4 space-y-1.5">
          <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">
            Select specific variants:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
            {product.variants.map((v) => {
              const isVarChecked = selectedVarIds.includes(v.id);
              return (
                <label
                  key={v.id}
                  className={`flex items-center justify-between p-2 rounded border text-xs cursor-pointer transition-colors ${
                    isVarChecked
                      ? "border-[#1877F2] bg-blue-50/40 text-[#1877F2]"
                      : "border-gray-200 bg-gray-50 text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <input
                      type="checkbox"
                      checked={isVarChecked}
                      onChange={() => onToggleVariant(product, v.id)}
                      className="rounded text-[#1877F2] focus:ring-0 cursor-pointer"
                    />
                    <span className="font-semibold truncate">{v.title}</span>
                  </div>
                  <span className="font-mono text-[11px] text-gray-500">
                    ৳{v.price} ({v.stock} in stock)
                  </span>
                </label>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
