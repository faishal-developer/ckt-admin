// admin/src/components/products/add-product/VariantPricingMatrix.tsx
"use client";

import React from "react";
import { Plus, Trash2, ImagePlus } from "lucide-react";
import { ProductVariantGroup } from "./types";

interface VariantPricingMatrixProps {
  regularPrice: number | "";
  specialPrice: number | "";
  stockQuantity: number | "";
  sellerSku: string;
  hasQuantityPricing: boolean;
  variants: ProductVariantGroup[];
  onChangeField: (field: string, value: unknown) => void;
}

export const VariantPricingMatrix: React.FC<VariantPricingMatrixProps> = ({
  regularPrice,
  specialPrice,
  stockQuantity,
  sellerSku,
  hasQuantityPricing,
  variants,
  onChangeField,
}) => {
  // Add new variant group
  const handleAddVariantGroup = () => {
    const nextIdx = variants.length + 1;
    const newVariant: ProductVariantGroup = {
      id: `var-${Date.now()}`,
      attributeLabel: "A",
      variantValue: `${28 + (nextIdx - 1) * 2}`,
      tiers: [
        { id: `t1-${Date.now()}`, minQuantity: 1, discountPrice: Number(specialPrice) || 300 },
        { id: `t2-${Date.now()}`, minQuantity: 5, discountPrice: Math.max((Number(specialPrice) || 300) - 10, 10) },
        { id: `t3-${Date.now()}`, minQuantity: 15, discountPrice: Math.max((Number(specialPrice) || 300) - 15, 10) },
      ],
      startDate: "11/20/2026",
      endDate: "12/31/2026",
    };
    onChangeField("variants", [...variants, newVariant]);
  };

  const handleRemoveVariantGroup = (id: string) => {
    onChangeField("variants", variants.filter((v) => v.id !== id));
  };

  const handleUpdateVariant = (id: string, updates: Partial<ProductVariantGroup>) => {
    onChangeField(
      "variants",
      variants.map((v) => (v.id === id ? { ...v, ...updates } : v))
    );
  };

  const handleUpdateTier = (
    variantId: string,
    tierIndex: number,
    field: "minQuantity" | "discountPrice",
    val: number
  ) => {
    onChangeField(
      "variants",
      variants.map((v) => {
        if (v.id !== variantId) return v;
        const newTiers = [...v.tiers];
        if (newTiers[tierIndex]) {
          newTiers[tierIndex] = { ...newTiers[tierIndex], [field]: val };
        }
        return { ...v, tiers: newTiers };
      })
    );
  };

  const handleVariantImageUpload = (variantId: string, file: File) => {
    const url = URL.createObjectURL(file);
    handleUpdateVariant(variantId, { imageUrl: url });
  };

  return (
    <div className="bg-white border border-slate-200 rounded-[5px] p-5 shadow-xs">
      <h2 className="text-base font-bold text-[#4D4D4D] mb-4">
        Product Description, Basic Price & Stock, and Quantity Price & Time
      </h2>

      {/* 1. Basic Price & Stock * */}
      <div className="mb-6">
        <label className="block text-xs font-semibold text-[#4D4D4D] mb-2">
          Basic Price & Stock *
        </label>
        <div className="bg-[#F1F4F7] rounded-[5px] p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#4D4D4D] mb-1">
              Regular Price (৳) *
            </label>
            <input
              type="number"
              min="0"
              value={regularPrice}
              onChange={(e) =>
                onChangeField(
                  "regularPrice",
                  e.target.value === "" ? "" : Number(e.target.value)
                )
              }
              placeholder="e.g. 3000"
              className="w-full h-[45px] bg-white border border-slate-200 rounded-[5px] px-3 text-sm text-[#4D4D4D] focus:outline-none focus:border-[#1877F2] transition-colors font-semibold"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#4D4D4D] mb-1">
              Special / Selling Price (৳) *
            </label>
            <input
              type="number"
              min="0"
              value={specialPrice}
              onChange={(e) =>
                onChangeField(
                  "specialPrice",
                  e.target.value === "" ? "" : Number(e.target.value)
                )
              }
              placeholder="e.g. 2500"
              className="w-full h-[45px] bg-white border border-slate-200 rounded-[5px] px-3 text-sm text-[#1877F2] focus:outline-none focus:border-[#1877F2] transition-colors font-bold"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#4D4D4D] mb-1">
              Stock Quantity *
            </label>
            <input
              type="number"
              min="0"
              value={stockQuantity}
              onChange={(e) =>
                onChangeField(
                  "stockQuantity",
                  e.target.value === "" ? "" : Number(e.target.value)
                )
              }
              placeholder="e.g. 150"
              className="w-full h-[45px] bg-white border border-slate-200 rounded-[5px] px-3 text-sm text-[#4D4D4D] focus:outline-none focus:border-[#1877F2] transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#4D4D4D] mb-1">
              Seller SKU
            </label>
            <input
              type="text"
              value={sellerSku}
              onChange={(e) => onChangeField("sellerSku", e.target.value)}
              placeholder="e.g. CPBD-UNO-R3-01"
              className="w-full h-[45px] bg-white border border-slate-200 rounded-[5px] px-3 text-sm text-[#4D4D4D] focus:outline-none focus:border-[#1877F2] transition-colors"
            />
          </div>
        </div>
      </div>

      {/* 2. Quantity Price & Time (Tiered Variant Pricing Matrix) */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="text-xs font-semibold text-[#4D4D4D]">
            Quantity Price & Time (Tiered Wholesale Pricing)
          </label>

          {/* Toggle Switch: ON (#25D366) / OFF (#55749C) */}
          <button
            type="button"
            onClick={() => onChangeField("hasQuantityPricing", !hasQuantityPricing)}
            className={`w-[75px] h-[30px] rounded-full p-1 flex items-center transition-colors cursor-pointer ${
              hasQuantityPricing ? "bg-[#25D366] justify-end" : "bg-[#55749C] justify-start"
            }`}
          >
            <span className="w-[22px] h-[22px] rounded-full bg-white shadow-xs" />
          </button>
        </div>

        {hasQuantityPricing && (
          <div className="bg-[#F1F4F7] rounded-[5px] p-5 space-y-4 border border-[#E2E8F0]">
            {/* Column Header Bar */}
            <div className="w-full overflow-x-auto pb-1 no-scrollbar">
              <div className="min-w-[760px] flex items-center gap-2 mb-2">
                {/* + Add Variant Row square button (24x24) */}
                <button
                  type="button"
                  onClick={handleAddVariantGroup}
                  title="Add Variant Row"
                  className="w-[24px] h-[24px] rounded-[5px] bg-white border border-slate-200 flex items-center justify-center hover:bg-[#1877F2] hover:text-white hover:border-[#1877F2] text-[#4D4D4D] transition-colors cursor-pointer shadow-2xs"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>

                {/* Pill/badge column headers */}
                <div className="w-[75px] h-[25px] rounded-full bg-[#AFD8F0] flex items-center justify-center text-[11px] font-bold text-[#4D4D4D]">
                  Img
                </div>
                <div className="w-[75px] h-[25px] rounded-full bg-[#AFD8F0] flex items-center justify-center text-[11px] font-bold text-[#4D4D4D]">
                  Variant
                </div>
                <div className="w-[150px] h-[25px] rounded-full bg-[#AFD8F0] flex items-center justify-center text-[11px] font-bold text-[#4D4D4D]">
                  Min-Quantity
                </div>
                <div className="w-[150px] h-[25px] rounded-full bg-[#AFD8F0] flex items-center justify-center text-[11px] font-bold text-[#4D4D4D]">
                  Discount Price
                </div>
                <div className="w-[300px] h-[25px] rounded-full bg-[#AFD8F0] flex items-center justify-center text-[11px] font-bold text-[#4D4D4D]">
                  Date Range
                </div>
              </div>

              {/* Repeatable Variant Groups */}
              <div className="space-y-4 min-w-[760px]">
                {variants.map((v) => (
                  <div
                    key={v.id}
                    className="p-3 bg-white rounded-[5px] border border-slate-200 flex items-center gap-3 relative shadow-2xs group"
                  >
                    {/* Delete Variant Button */}
                    <button
                      type="button"
                      onClick={() => handleRemoveVariantGroup(v.id)}
                      className="absolute top-2 right-2 p-1 text-[#9CA3AF] hover:text-red-600 transition-colors cursor-pointer"
                      title="Remove variant"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>

                    {/* Attribute button 'A' */}
                    <div className="w-[24px] h-[24px] rounded-[5px] bg-[#F1F4F7] border border-slate-200 flex items-center justify-center text-xs font-bold text-[#4D4D4D]">
                      {v.attributeLabel}
                    </div>

                    {/* Variant Thumbnail Uploader (59x59) */}
                    <label className="relative w-[59px] h-[59px] rounded-[5px] bg-[#E5E5E5] border border-slate-200 hover:border-[#1877F2] flex items-center justify-center cursor-pointer overflow-hidden shrink-0">
                      {v.imageUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={v.imageUrl} alt="Variant" className="w-full h-full object-cover" />
                      ) : (
                        <ImagePlus className="w-5 h-5 text-[#9CA3AF]" />
                      )}
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) handleVariantImageUpload(v.id, file);
                        }}
                        className="hidden"
                      />
                    </label>

                    {/* Variant Value Box (60x60) */}
                    <div className="w-[60px] h-[60px] rounded-[5px] bg-white border border-slate-200 flex flex-col items-center justify-center p-1 shrink-0">
                      <span className="text-[10px] text-[#9CA3AF]">Value</span>
                      <input
                        type="text"
                        value={v.variantValue}
                        onChange={(e) => handleUpdateVariant(v.id, { variantValue: e.target.value })}
                        className="w-full text-center text-xs font-bold text-[#4D4D4D] focus:outline-none"
                      />
                    </div>

                    {/* Tiered pricing rows (3 tiers) */}
                    <div className="flex flex-col gap-1.5 flex-1">
                      {/* Tier 1 (Highlighted #AFD8F0) */}
                      <div className="flex items-center gap-3">
                        <input
                          type="number"
                          min="1"
                          value={v.tiers[0]?.minQuantity ?? 1}
                          onChange={(e) =>
                            handleUpdateTier(v.id, 0, "minQuantity", Number(e.target.value))
                          }
                          className="w-[100px] h-[25px] rounded-[4px] bg-[#AFD8F0] text-center text-xs font-bold text-[#4D4D4D] focus:outline-none"
                        />
                        <input
                          type="number"
                          value={v.tiers[0]?.discountPrice ?? 300}
                          onChange={(e) =>
                            handleUpdateTier(v.id, 0, "discountPrice", Number(e.target.value))
                          }
                          className="w-[100px] h-[25px] rounded-full bg-[#AFD8F0] text-center text-xs font-bold text-[#4D4D4D] focus:outline-none"
                        />
                        <span className="text-[10px] text-[#55749C] font-semibold">Tier 1</span>
                      </div>

                      {/* Tier 2 */}
                      <div className="flex items-center gap-3">
                        <input
                          type="number"
                          min="1"
                          value={v.tiers[1]?.minQuantity ?? 5}
                          onChange={(e) =>
                            handleUpdateTier(v.id, 1, "minQuantity", Number(e.target.value))
                          }
                          className="w-[100px] h-[25px] rounded-[4px] bg-white border border-slate-200 text-center text-xs text-[#4D4D4D] focus:outline-none"
                        />
                        <input
                          type="number"
                          value={v.tiers[1]?.discountPrice ?? 290}
                          onChange={(e) =>
                            handleUpdateTier(v.id, 1, "discountPrice", Number(e.target.value))
                          }
                          className="w-[100px] h-[25px] rounded-full bg-white border border-slate-200 text-center text-xs text-[#4D4D4D] focus:outline-none"
                        />
                        <span className="text-[10px] text-[#9CA3AF]">Tier 2</span>
                      </div>

                      {/* Tier 3 */}
                      <div className="flex items-center gap-3">
                        <input
                          type="number"
                          min="1"
                          value={v.tiers[2]?.minQuantity ?? 15}
                          onChange={(e) =>
                            handleUpdateTier(v.id, 2, "minQuantity", Number(e.target.value))
                          }
                          className="w-[100px] h-[25px] rounded-[4px] bg-white border border-slate-200 text-center text-xs text-[#4D4D4D] focus:outline-none"
                        />
                        <input
                          type="number"
                          value={v.tiers[2]?.discountPrice ?? 285}
                          onChange={(e) =>
                            handleUpdateTier(v.id, 2, "discountPrice", Number(e.target.value))
                          }
                          className="w-[100px] h-[25px] rounded-full bg-white border border-slate-200 text-center text-xs text-[#4D4D4D] focus:outline-none"
                        />
                        <span className="text-[10px] text-[#9CA3AF]">Tier 3</span>
                      </div>
                    </div>

                    {/* Date Range Column */}
                    <div className="w-[300px] shrink-0 flex flex-col justify-center">
                      <span className="text-[10px] font-semibold text-[#4D4D4D] mb-1">
                        Start Date:
                      </span>
                      <div className="flex items-center gap-1.5">
                        <input
                          type="text"
                          value={v.startDate}
                          onChange={(e) => handleUpdateVariant(v.id, { startDate: e.target.value })}
                          placeholder="MM/DD/YYYY"
                          className="w-[125px] h-[25px] bg-white border border-slate-200 rounded-[5px] px-2 text-[11px] text-[#4D4D4D] focus:outline-none"
                        />
                        <span className="text-xs text-[#9CA3AF]">to</span>
                        <input
                          type="text"
                          value={v.endDate}
                          onChange={(e) => handleUpdateVariant(v.id, { endDate: e.target.value })}
                          placeholder="MM/DD/YYYY"
                          className="w-[125px] h-[25px] bg-white border border-slate-200 rounded-[5px] px-2 text-[11px] text-[#4D4D4D] focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
