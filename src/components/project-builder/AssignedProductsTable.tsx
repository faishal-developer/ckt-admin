"use client";

import React, { useState } from "react";
import { ImageIcon, Layers, Trash2 } from "lucide-react";
import { ProjectComponentProduct } from "./types";

interface AssignedProductsTableProps {
  items: ProjectComponentProduct[];
  selectedIds: string[];
  isLoading: boolean;
  slotName?: string;
  onToggleSelect: (id: string) => void;
  onToggleSelectAll: () => void;
  onToggleActive: (item: ProjectComponentProduct) => void;
  onUpdateSn: (item: ProjectComponentProduct, nextSn: number) => void;
  onRemoveItem: (item: ProjectComponentProduct) => void;
  onOpenAddProduct: () => void;
}

export const AssignedProductsTable: React.FC<AssignedProductsTableProps> = ({
  items,
  selectedIds,
  isLoading,
  slotName,
  onToggleSelect,
  onToggleSelectAll,
  onToggleActive,
  onUpdateSn,
  onRemoveItem,
  onOpenAddProduct,
}) => {
  const [editingSnId, setEditingSnId] = useState<string | null>(null);
  const [snDraft, setSnDraft] = useState<string>("");

  const allSelected = items.length > 0 && items.every((i) => selectedIds.includes(i.id));

  const commitSn = (item: ProjectComponentProduct) => {
    const parsed = Number(snDraft);
    if (Number.isFinite(parsed) && parsed >= 1 && parsed !== item.serialNumber) {
      onUpdateSn(item, Math.floor(parsed));
    }
    setEditingSnId(null);
  };

  return (
    <div className="w-full overflow-x-auto no-scrollbar">
      <div className="min-w-[1040px] flex flex-col gap-2">
        {/* Table Header */}
        <div className="h-[40px] bg-[#F9FAFB] border border-[#9CA3AF] rounded-[4px] px-3 grid grid-cols-[40px_60px_85px_85px_1fr_220px_75px_95px_70px] items-center text-xs font-bold text-[#4D4D4D]">
          <div className="flex items-center justify-center">
            <input
              type="checkbox"
              checked={allSelected}
              onChange={onToggleSelectAll}
              className="w-4 h-4 accent-[#1877F2] cursor-pointer"
              aria-label="Select all products"
            />
          </div>
          <div className="text-center">SN</div>
          <div>P-ID</div>
          <div>Image</div>
          <div>Product Info</div>
          <div className="text-center">Price</div>
          <div className="text-center">Stock</div>
          <div className="text-center">Action</div>
          <div className="text-center">Remove</div>
        </div>

        {/* Loading Skeletons */}
        {isLoading && (
          <div className="flex flex-col gap-2">
            {[1, 2, 3].map((s) => (
              <div
                key={s}
                className="h-[108px] bg-white border-2 border-[#E2E8F0] rounded-[4px] animate-pulse"
              />
            ))}
          </div>
        )}

        {/* Empty State */}
        {!isLoading && items.length === 0 && (
          <div className="py-12 px-4 bg-[#F9FAFB] border-2 border-dashed border-[#E2E8F0] rounded-[5px] flex flex-col items-center justify-center text-center gap-2">
            <Layers className="w-8 h-8 text-[#9CA3AF]" />
            <p className="text-sm font-semibold text-[#4D4D4D]">
              No products assigned to {slotName ? `"${slotName}"` : "this slot"} yet.
            </p>
            <p className="text-xs text-[#9CA3AF]">
              Click &ldquo;+ Add Product&rdquo; to link catalog items to this component slot.
            </p>
            <button
              type="button"
              onClick={onOpenAddProduct}
              className="mt-2 h-[36px] px-4 rounded-full bg-[#1877F2] text-white text-xs font-bold cursor-pointer hover:bg-[#1565D8]"
            >
              + Add Product
            </button>
          </div>
        )}

        {/* Rows */}
        {!isLoading &&
          items.map((item) => {
            const isSelected = selectedIds.includes(item.id);
            const { product } = item;
            const discountDelta =
              product.regularPrice > product.salePrice
                ? Math.round(((product.regularPrice - product.salePrice) / product.regularPrice) * 100)
                : 0;

            return (
              <div
                key={item.id}
                className="min-h-[108px] bg-white border-2 border-[#E2E8F0] rounded-[4px] px-3 py-2 grid grid-cols-[40px_60px_85px_85px_1fr_220px_75px_95px_70px] items-center gap-1 hover:border-[#1877F2]/50 transition-colors"
              >
                {/* Checkbox */}
                <div className="flex items-center justify-center">
                  <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={() => onToggleSelect(item.id)}
                    className="w-4 h-4 accent-[#1877F2] cursor-pointer"
                    aria-label={`Select ${product.name}`}
                  />
                </div>

                {/* SN Box */}
                <div className="flex items-center justify-center">
                  {editingSnId === item.id ? (
                    <input
                      type="number"
                      min={1}
                      autoFocus
                      value={snDraft}
                      onChange={(e) => setSnDraft(e.target.value)}
                      onBlur={() => commitSn(item)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") commitSn(item);
                        if (e.key === "Escape") setEditingSnId(null);
                      }}
                      className="w-[44px] h-[30px] text-center text-xs font-bold border border-[#1877F2] rounded bg-white text-[#4D4D4D] focus:outline-none"
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingSnId(item.id);
                        setSnDraft(String(item.serialNumber));
                      }}
                      title="Click to edit SN priority"
                      className="w-[30px] h-[30px] bg-[#F9FAFB] border border-[#9CA3AF] rounded-[4px] flex items-center justify-center text-xs font-bold text-[#4D4D4D] hover:border-[#1877F2] cursor-pointer"
                    >
                      {item.serialNumber}
                    </button>
                  )}
                </div>

                {/* P-ID */}
                <div className="text-xs font-bold text-[#1877F2]">{product.code}</div>

                {/* Image */}
                <div>
                  <div className="w-[69px] h-[69px] rounded-[5px] bg-[#F1F4F7] border border-[#E2E8F0] overflow-hidden flex items-center justify-center">
                    {product.thumbnail ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={product.thumbnail}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <ImageIcon className="w-6 h-6 text-[#9CA3AF]" />
                    )}
                  </div>
                </div>

                {/* Product Info */}
                <div className="pr-3 min-w-0">
                  <p className="text-sm font-bold text-[#4D4D4D] line-clamp-2 leading-snug">
                    {product.name}
                  </p>
                  <p className="text-[11px] text-[#9CA3AF] mt-0.5 truncate">
                    {product.categoryPath}
                  </p>
                  <div className="flex flex-wrap items-center gap-2 mt-1">
                    <span className="text-[11px] font-medium text-[#4D4D4D]">
                      SKU: {product.sku}
                    </span>
                    {item.compatibilityTags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-[#E2EDF4] text-[#1877F2]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Price Pill */}
                <div className="flex items-center justify-center">
                  <div className="h-[34px] px-1.5 bg-[#E2E8F0] rounded-full flex items-center gap-2">
                    <div className="h-[26px] px-2.5 bg-white rounded-full flex items-center gap-1.5 text-xs">
                      {product.regularPrice > product.salePrice && (
                        <span className="line-through text-[#9CA3AF]">
                          {product.regularPrice}
                        </span>
                      )}
                      <span className="font-bold text-[#4D4D4D]">
                        {product.salePrice} ৳
                      </span>
                    </div>
                    <span className="text-[11px] font-bold text-[#25D366] pr-1.5">
                      {discountDelta > 0 ? `${discountDelta}%` : "Net"}
                    </span>
                  </div>
                </div>

                {/* Stock */}
                <div className="text-center">
                  <span
                    className={`text-sm font-bold ${
                      product.stockQty > 0 ? "text-[#25D366]" : "text-[#FF3300]"
                    }`}
                  >
                    {product.stockQty}
                  </span>
                </div>

                {/* Action Toggle Switch (75x30px) */}
                <div className="flex items-center justify-center">
                  <button
                    type="button"
                    onClick={() => onToggleActive(item)}
                    aria-label={item.isActive ? "Deactivate product" : "Activate product"}
                    className={`relative w-[75px] h-[30px] rounded-full transition-colors cursor-pointer flex items-center px-1 ${
                      item.isActive ? "bg-[#25D366]" : "bg-[#FF3300]"
                    }`}
                  >
                    <span
                      className={`w-[22px] h-[22px] rounded-full bg-white shadow transition-transform ${
                        item.isActive ? "translate-x-[45px]" : "translate-x-0"
                      }`}
                    />
                    <span
                      className={`absolute text-[10px] font-bold text-white pointer-events-none ${
                        item.isActive ? "left-2.5" : "right-2"
                      }`}
                    >
                      {item.isActive ? "ON" : "OFF"}
                    </span>
                  </button>
                </div>

                {/* Remove */}
                <div className="flex items-center justify-center">
                  <button
                    type="button"
                    onClick={() => onRemoveItem(item)}
                    title="Unlink product from slot"
                    className="w-[29px] h-[29px] rounded-[4px] border border-[#E2E8F0] hover:border-[#FF3300] hover:bg-[#FF3300]/10 text-[#4D4D4D] hover:text-[#FF3300] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
};
