"use client";

import React, { useState } from "react";
import Image from "next/image";
import { X, Package } from "lucide-react";
import { MOCK_BUILDER_CATALOG } from "./mockCatalogWithVariants";

interface ProductQuickPreviewModalProps {
  productId: string | null;
  isOpen: boolean;
  onClose: () => void;
}

export const ProductQuickPreviewModal: React.FC<ProductQuickPreviewModalProps> = ({
  productId,
  isOpen,
  onClose,
}) => {
  const product =
    (productId
      ? MOCK_BUILDER_CATALOG.find((p) => p.id === productId || p.code === productId)
      : null) || MOCK_BUILDER_CATALOG[0];

  const [selectedImage, setSelectedImage] = useState(
    product.images?.[0] || product.thumbnailUrl
  );

  if (!isOpen || !productId) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-2xs p-4">
      <div className="bg-white w-full max-w-2xl rounded-[8px] border border-slate-200 shadow-2xl flex flex-col max-h-[88vh] overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="bg-[#F9FAFB] border-b border-gray-200 px-5 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-[#1877F2] bg-[#E2EDF4] px-2 py-0.5 rounded font-mono">
              {product.code}
            </span>
            <h3 className="text-sm font-bold text-[#1E293B] truncate max-w-sm sm:max-w-md">
              {product.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-7 h-7 rounded-full bg-gray-100 hover:bg-gray-200 text-[#4D4D4D] flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="p-5 overflow-y-auto space-y-4 text-xs text-[#4D4D4D]">
          {/* Main Details Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Gallery */}
            <div className="space-y-2">
              <div className="w-full h-52 rounded-[6px] border border-gray-200 relative overflow-hidden bg-gray-50">
                <Image
                  src={selectedImage}
                  alt={product.title}
                  fill
                  sizes="(max-width: 640px) 100vw, 300px"
                  className="object-cover"
                />
              </div>

              {product.images && product.images.length > 1 && (
                <div className="flex items-center gap-2 overflow-x-auto pb-1">
                  {product.images.map((img, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setSelectedImage(img)}
                      className={`w-12 h-12 rounded border relative overflow-hidden shrink-0 ${
                        selectedImage === img
                          ? "border-[#1877F2] ring-1 ring-[#1877F2]"
                          : "border-gray-200 hover:border-slate-300"
                      }`}
                    >
                      <Image
                        src={img}
                        alt=""
                        fill
                        sizes="48px"
                        className="object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Spec / Price Summary */}
            <div className="space-y-3">
              <div>
                <span className="text-[11px] text-gray-400 block font-medium">
                  {product.categoryPath}
                </span>
                <p className="font-mono text-xs text-gray-500 mt-0.5">
                  SKU: {product.sku}
                </p>
                {product.brand && (
                  <p className="text-xs text-gray-600">Brand: {product.brand}</p>
                )}
              </div>

              <div className="bg-[#F1F4F7] p-3 rounded-[5px] flex items-baseline gap-3">
                <span className="text-lg font-extrabold text-[#1877F2]">
                  ৳{product.offerPrice || product.basePrice}
                </span>
                {product.offerPrice && (
                  <span className="text-xs text-gray-400 line-through">
                    ৳{product.basePrice}
                  </span>
                )}
                <span className="text-xs font-bold text-[#25D366] ml-auto">
                  {product.stock} In Stock
                </span>
              </div>

              {product.description && (
                <div>
                  <h4 className="text-xs font-bold text-[#1E293B] mb-1">
                    Overview:
                  </h4>
                  <p className="text-xs text-[#64748B] line-clamp-4 leading-relaxed">
                    {product.description}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Specifications */}
          {product.specs && product.specs.length > 0 && (
            <div className="border-t border-gray-200 pt-3">
              <h4 className="text-xs font-bold text-[#1E293B] mb-1.5 flex items-center gap-1.5">
                <Package className="w-3.5 h-3.5 text-[#1877F2]" />
                <span>Technical Specifications</span>
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1 pl-4 list-disc text-[11px] text-[#64748B]">
                {product.specs.map((s, idx) => (
                  <li key={idx}>{s}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Variants Table if present */}
          {product.isVariable && product.variants && (
            <div className="border-t border-gray-200 pt-3">
              <h4 className="text-xs font-bold text-[#1E293B] mb-2">
                Available Product Variants ({product.variants.length})
              </h4>
              <div className="border border-gray-200 rounded overflow-hidden">
                <table className="w-full text-left text-[11px]">
                  <thead className="bg-[#F9FAFB] text-gray-600 font-bold border-b border-gray-200">
                    <tr>
                      <th className="p-2">Code</th>
                      <th className="p-2">Variant Title</th>
                      <th className="p-2">SKU</th>
                      <th className="p-2">Price</th>
                      <th className="p-2 text-right">Stock</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {product.variants.map((v) => (
                      <tr key={v.id} className="hover:bg-gray-50">
                        <td className="p-2 font-mono text-[#1877F2] font-semibold">
                          {v.code}
                        </td>
                        <td className="p-2 font-medium">{v.title}</td>
                        <td className="p-2 font-mono text-gray-500">{v.sku}</td>
                        <td className="p-2 font-bold text-[#1E293B]">৳{v.price}</td>
                        <td className="p-2 text-right font-bold text-[#25D366]">
                          {v.stock}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="bg-[#F9FAFB] border-t border-gray-200 px-5 py-3 flex items-center justify-end">
          <button
            type="button"
            onClick={onClose}
            className="h-8 px-4 rounded-[4px] bg-[#1877F2] text-white text-xs font-semibold cursor-pointer hover:bg-[#166FE5]"
          >
            Close Preview
          </button>
        </div>
      </div>
    </div>
  );
};
