// admin/src/components/products/add-product/WarrantySection.tsx
"use client";

import React from "react";
import { ProductWarrantyConfig } from "./types";

interface WarrantySectionProps {
  warranty: ProductWarrantyConfig;
  onChangeField: (field: string, value: unknown) => void;
}

export const WarrantySection: React.FC<WarrantySectionProps> = ({
  warranty,
  onChangeField,
}) => {
  const handleToggle = () => {
    onChangeField("warranty", { ...warranty, enabled: !warranty.enabled });
  };

  const handleUpdate = (updates: Partial<ProductWarrantyConfig>) => {
    onChangeField("warranty", { ...warranty, ...updates });
  };

  return (
    <div className="bg-white border border-[#9CA3AF] rounded-[5px] p-5 shadow-xs">
      {/* Header Row: Label + Pill Toggle Switch */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-base font-bold text-[#4D4D4D]">Warranty</h2>
        <button
          type="button"
          onClick={handleToggle}
          className={`w-[75px] h-[30px] rounded-full p-1 flex items-center transition-colors cursor-pointer ${
            warranty.enabled ? "bg-[#25D366] justify-end" : "bg-[#55749C] justify-start"
          }`}
        >
          <span className="w-[22px] h-[22px] rounded-full bg-white shadow-xs" />
        </button>
      </div>

      {/* Inner Card (bg-[#F1F4F7] -> white sub-card) */}
      {warranty.enabled ? (
        <div className="bg-[#F1F4F7] rounded-[5px] p-5">
          <div className="bg-white border border-[#9CA3AF] rounded-[5px] p-5 flex flex-col md:flex-row gap-5 shadow-2xs">
            {/* Left Column (w-[400px]) */}
            <div className="w-full md:w-[400px] space-y-3 shrink-0">
              {/* Dropdown 1: Warranty Type */}
              <div>
                <label className="block text-xs font-semibold text-[#4D4D4D] mb-1">
                  Warranty Type:
                </label>
                <select
                  value={warranty.type}
                  onChange={(e) =>
                    handleUpdate({
                      type: e.target.value as ProductWarrantyConfig["type"],
                    })
                  }
                  className="w-full h-[40px] bg-[#F1F4F7] border border-[#9CA3AF] rounded-[5px] px-3 text-xs text-[#4D4D4D] focus:outline-none focus:border-[#1877F2] font-semibold"
                >
                  <option value="No Warranty">No Warranty</option>
                  <option value="Brand Warranty">Brand Warranty</option>
                  <option value="Seller Warranty">Seller Warranty</option>
                  <option value="Replacement Warranty">Replacement Warranty</option>
                </select>
              </div>

              {/* Dropdown 2: Warranty Duration */}
              <div>
                <label className="block text-xs font-semibold text-[#4D4D4D] mb-1">
                  Warranty Duration:
                </label>
                <select
                  value={warranty.duration}
                  onChange={(e) =>
                    handleUpdate({
                      duration: e.target.value as ProductWarrantyConfig["duration"],
                    })
                  }
                  className="w-full h-[40px] bg-[#F1F4F7] border border-[#9CA3AF] rounded-[5px] px-3 text-xs text-[#4D4D4D] focus:outline-none focus:border-[#1877F2] font-semibold"
                >
                  <option value="7 Days">7 Days</option>
                  <option value="1 Month">1 Month</option>
                  <option value="3 Months">3 Months</option>
                  <option value="6 Months">6 Months</option>
                  <option value="1 Year">1 Year</option>
                  <option value="2 Years">2 Years</option>
                  <option value="Lifetime">Lifetime</option>
                </select>
              </div>
            </div>

            {/* Right Column (flex-1): Custom Policy */}
            <div className="flex-1">
              <label className="block text-xs font-semibold text-[#4D4D4D] mb-1">
                Warranty Policy (Custom):
              </label>
              <textarea
                value={warranty.policy}
                onChange={(e) => handleUpdate({ policy: e.target.value })}
                placeholder="Enter specific warranty claim conditions, e.g.:&#10;• Original receipt and intact box required&#10;• Does not cover physical, electrical burn, or water damage"
                className="w-full h-[100px] bg-[#F1F4F7] border border-[#9CA3AF] rounded-[5px] p-3 text-xs text-[#4D4D4D] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#1877F2] resize-y transition-colors"
              />
            </div>
          </div>
        </div>
      ) : (
        <div className="p-3 bg-[#F1F4F7] rounded-[5px] text-center text-xs text-[#9CA3AF]">
          Warranty options disabled. Toggle ON to configure warranty duration and policy terms.
        </div>
      )}
    </div>
  );
};
