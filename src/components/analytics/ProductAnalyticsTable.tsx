"use client";

import React from "react";
import { Check, ChevronRight, SquarePen, Cpu } from "lucide-react";
import { ProductAnalyticsRow } from "@/types/product-analytics";

interface ProductAnalyticsTableProps {
  products: ProductAnalyticsRow[];
  selectedIds: Set<string>;
  onToggleSelectAll: () => void;
  onToggleSelectRow: (id: string) => void;
  onEditProduct?: (product: ProductAnalyticsRow) => void;
}

export const ProductAnalyticsTable: React.FC<ProductAnalyticsTableProps> = ({
  products,
  selectedIds,
  onToggleSelectAll,
  onToggleSelectRow,
  onEditProduct,
}) => {
  const isAllSelected =
    products.length > 0 && products.every((p) => selectedIds.has(p.id));

  return (
    <div className="w-full max-w-[1080px] mx-auto overflow-x-auto">
      <div className="min-w-[1200px] space-y-3">
        {/* Table Header Bar */}
        <div className="h-[42px] bg-[#F9FAFB] border border-[#9CA3AF] rounded-[3px] px-5 grid grid-cols-[90px_90px_minmax(320px,1.8fr)_135px_155px_105px_105px_95px_105px_60px] items-center text-[13px] font-semibold text-[#4D4D4D]">
          {/* Col 1: Checkbox + SN */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleSelectAll}
              className={`w-[25px] h-[26px] rounded-[5px] border-[0.5px] border-[#4D4D4D] flex items-center justify-center cursor-pointer transition-colors ${
                isAllSelected ? "bg-[#1877F2] border-[#1877F2]" : "bg-white"
              }`}
            >
              {isAllSelected && <Check className="w-3.5 h-3.5 text-white stroke-[3]" />}
            </button>
            <span className="ml-1 text-[13px] font-semibold text-[#4D4D4D]">SN</span>
          </div>

          {/* Col 2: Img */}
          <div>Img</div>

          {/* Col 3: Name (Category) */}
          <div>Name (Category)</div>

          {/* Col 4: View / Full View */}
          <div>View / Full View</div>

          {/* Col 5: Visitor / Avg Engage */}
          <div>Visitor / Avg Engage</div>

          {/* Col 6: Add to Wish */}
          <div>Add to Wish</div>

          {/* Col 7: Add to Cart */}
          <div>Add to Cart</div>

          {/* Col 8: Order */}
          <div>Order</div>

          {/* Col 9: V-Trend */}
          <div>V-Trend</div>

          {/* Col 10: Action */}
          <div className="text-right">Action</div>
        </div>

        {/* Product Row Cards */}
        {products.length === 0 ? (
          <div className="min-h-[160px] bg-white border border-[#E2E8F0] rounded-[5px] flex flex-col items-center justify-center p-6 text-center">
            <p className="text-sm font-semibold text-[#4D4D4D]">
              No products found matching your search or filters.
            </p>
            <span className="text-xs text-[#808080] mt-1">
              Try adjusting your keyword query or switching filter tabs.
            </span>
          </div>
        ) : (
          products.map((product) => {
            const isSelected = selectedIds.has(product.id);

            return (
              <div
                key={product.id}
                className={`min-h-[119px] bg-white border rounded-[5px] px-5 py-2.5 grid grid-cols-[90px_90px_minmax(320px,1.8fr)_135px_155px_105px_105px_95px_105px_60px] items-center hover:border-[#46BCEC] transition-colors ${
                  isSelected ? "border-[#1877F2] bg-[#F4F8FB]/30" : "border-[#E2E8F0]"
                }`}
              >
                {/* Col 1: Checkbox & SN */}
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => onToggleSelectRow(product.id)}
                    className={`w-[25px] h-[26px] rounded-[5px] border-[0.5px] border-[#777777] flex items-center justify-center cursor-pointer transition-colors ${
                      isSelected ? "bg-[#1877F2] border-[#1877F2]" : "bg-white"
                    }`}
                  >
                    {isSelected && (
                      <Check className="w-3.5 h-3.5 text-white stroke-[3]" />
                    )}
                  </button>
                  <div className="w-[25px] h-[26px] rounded-[5px] bg-[#F1F4F7] flex items-center justify-center text-[13px] font-bold text-[#777777]">
                    {product.sn}
                  </div>
                </div>

                {/* Col 2: Image & SKU */}
                <div className="flex flex-col items-start">
                  <div className="w-[69px] h-[69px] rounded-[5px] bg-[#F2F2F2] border border-[#777777]/50 flex items-center justify-center overflow-hidden">
                    <Cpu className="w-7 h-7 text-[#777777]/70" />
                  </div>
                  <span className="mt-1.5 text-[12px] font-bold text-[#585858]">
                    {product.sku}
                  </span>
                </div>

                {/* Col 3: Product Details & Price/Offer Pill */}
                <div className="pr-3 overflow-hidden">
                  {/* Line 1: Product Name */}
                  <div className="text-[13px] font-semibold text-[#585858] truncate">
                    {product.name}
                  </div>

                  {/* Line 2: Spec / Subtitle */}
                  <div className="text-[12px] font-medium text-[#585858] truncate">
                    {product.spec}
                  </div>

                  {/* Line 3: Category Path */}
                  <div className="text-[11px] text-[#BFBFBF] truncate mt-0.5">
                    {product.categoryPath}
                  </div>

                  {/* Line 4: Category & Tags */}
                  <div className="text-[11px] text-[#BFBFBF] flex items-center gap-1 truncate">
                    <span>Category: {product.categoryTag}</span>
                    <ChevronRight className="w-3 h-3 text-[#BFBFBF] shrink-0" />
                    <span>{product.subTags}</span>
                  </div>

                  {/* Line 5: Price & Offer Pill */}
                  <div className="mt-1.5 w-full max-w-[300px] h-[25px] rounded-full bg-[#F1F4F7] px-3 flex items-center justify-between">
                    {/* Left Price Group */}
                    <div className="flex items-center gap-2">
                      <span className="text-[13px] font-bold text-[#585858]">
                        {product.currentPrice}
                      </span>
                      <span className="text-[13px] text-[#BFBFBF] line-through">
                        {product.regularPrice}
                      </span>
                      <span className="text-[13px] font-semibold text-[#BFBFBF]">
                        ৳
                      </span>
                    </div>

                    {/* Right Metric & Edit Group */}
                    <div className="flex items-center gap-2.5">
                      <span className="text-[13px] font-bold text-[#0059FF]">
                        {product.primaryMetric}
                      </span>
                      <span className="text-[13px] font-bold text-[#BFBFBF]">
                        {product.secondaryMetric}
                      </span>
                      <button
                        type="button"
                        onClick={() => onEditProduct?.(product)}
                        className="text-[#777777] hover:text-[#1877F2] transition-colors cursor-pointer"
                        title="Edit Offer"
                      >
                        <SquarePen className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Col 4: View / Full View */}
                <div className="text-[15px] font-bold text-[#585858]">
                  {product.viewCount} / {product.fullViewCount}
                </div>

                {/* Col 5: Visitor / Avg Engage */}
                <div className="text-[15px] font-bold text-[#585858]">
                  {product.visitorCount} / {product.avgEngageCount}
                </div>

                {/* Col 6: Add to Wish */}
                <div className="text-[16px] font-bold text-[#585858]">
                  {product.addToWish}
                </div>

                {/* Col 7: Add to Cart */}
                <div className="text-[16px] font-bold text-[#585858]">
                  {product.addToCart}
                </div>

                {/* Col 8: Order */}
                <div>
                  <div className="w-[60px] h-[30px] rounded-full bg-[#F1F4F7] flex items-center justify-center text-[15px] font-bold text-[#585858]">
                    {product.orderCount}
                  </div>
                </div>

                {/* Col 9: V-Trend */}
                <div
                  className={`text-[15px] font-bold ${
                    product.isPositiveTrend ? "text-[#25D366]" : "text-[#FF3300]"
                  }`}
                >
                  {product.vTrend}%
                </div>

                {/* Col 10: Action */}
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => onEditProduct?.(product)}
                    className="w-[30px] h-[30px] rounded-full bg-[#F1F4F7] hover:bg-[#E2EDF4] flex items-center justify-center text-[#777777] transition-colors cursor-pointer"
                    title="Edit Product Analytics"
                  >
                    <SquarePen className="w-[15px] h-[15px]" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
