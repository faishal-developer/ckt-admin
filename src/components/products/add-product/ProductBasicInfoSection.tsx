// admin/src/components/products/add-product/ProductBasicInfoSection.tsx
"use client";

import React, { useState, useEffect } from "react";
import { ArrowUpDown, ChevronDown } from "lucide-react";
import { CategoryTreeSelector } from "./CategoryTreeSelector";
import { MOCK_BRANDS, mockTranslateEnToBn } from "./mockCategories";

interface ProductBasicInfoSectionProps {
  titleEn: string;
  titleBn: string;
  metaTitleEn: string;
  metaDescriptionEn: string;
  shortDescription: string;
  brand: string;
  isNoBrand: boolean;
  selectedCategoryIds: string[];
  mainCategoryId: string;
  onChangeField: (field: string, value: unknown) => void;
}

export const ProductBasicInfoSection: React.FC<ProductBasicInfoSectionProps> = ({
  titleEn,
  titleBn,
  metaTitleEn,
  metaDescriptionEn,
  shortDescription,
  brand,
  isNoBrand,
  selectedCategoryIds,
  mainCategoryId,
  onChangeField,
}) => {
  const [isBrandDropdownOpen, setIsBrandDropdownOpen] = useState(false);
  const [brandsList, setBrandsList] = useState<Array<{ id: string; name: string }>>(
    MOCK_BRANDS.map((name, i) => ({ id: `mock-${i}`, name }))
  );

  useEffect(() => {
    let mounted = true;
    async function loadBrands() {
      try {
        const res = await fetch("/api/admin/brands?status=active&limit=100");
        if (res.ok) {
          const json = await res.json();
          if (mounted && json.data?.length > 0) {
            setBrandsList(json.data.map((b: { id: string; name: string }) => ({ id: b.id, name: b.name })));
          }
        }
      } catch {
        // Fallback to MOCK_BRANDS
      }
    }
    loadBrands();
    return () => {
      mounted = false;
    };
  }, []);

  // Auto-translate English Title to Bangla
  const handleTranslateTitle = () => {
    if (!titleEn) return;
    const translated = mockTranslateEnToBn(titleEn);
    onChangeField("titleBn", translated);
  };

  // Swap Title EN and Title BN
  const handleSwapTitles = () => {
    onChangeField("titleEn", titleBn);
    onChangeField("titleBn", titleEn);
  };

  const handleSelectBrand = (selected: { id: string; name: string }) => {
    onChangeField("brand", selected.name);
    onChangeField("brandId", selected.id);
    onChangeField("isNoBrand", false);
    setIsBrandDropdownOpen(false);
  };

  const handleToggleNoBrand = () => {
    if (!isNoBrand) {
      onChangeField("isNoBrand", true);
      onChangeField("brand", "No Brand");
      onChangeField("brandId", null);
    } else {
      onChangeField("isNoBrand", false);
      onChangeField("brand", "");
      onChangeField("brandId", null);
    }
  };

  const handleToggleCategory = (catId: string) => {
    const exists = selectedCategoryIds.includes(catId);
    let updated: string[];
    if (exists) {
      updated = selectedCategoryIds.filter((id) => id !== catId);
      if (mainCategoryId === catId) {
        onChangeField("mainCategoryId", updated[0] || "");
      }
    } else {
      updated = [...selectedCategoryIds, catId];
      if (!mainCategoryId) {
        onChangeField("mainCategoryId", catId);
      }
    }
    onChangeField("selectedCategoryIds", updated);
  };

  const handleSetMainCategory = (catId: string) => {
    onChangeField("mainCategoryId", catId);
  };

  return (
    <div className="bg-white border border-[#9CA3AF] rounded-[5px] p-5 shadow-xs">
      <h2 className="text-base font-bold text-[#4D4D4D] mb-4">
        Product Title, Category and Brand
      </h2>

      {/* Part A: Text Fields, Descriptions, and Brand */}
      <div className="bg-[#F1F4F7] rounded-[5px] p-5 space-y-4">
        {/* 1. Product Title (English) * */}
        <div>
          <label className="block text-xs font-semibold text-[#4D4D4D] mb-1.5">
            Product Title (English) *
          </label>
          <input
            type="text"
            required
            value={titleEn}
            onChange={(e) => onChangeField("titleEn", e.target.value)}
            placeholder="e.g. Arduino UNO R3 (DIP) Development Board with USB Cable"
            className="w-full h-[60px] bg-white border border-[#9CA3AF] rounded-[5px] px-4 text-sm text-[#4D4D4D] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#1877F2] transition-colors"
          />
        </div>

        {/* 2. Product Title (Bangla) * */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-xs font-semibold text-[#4D4D4D]">
              Product Title (Bangla) *
            </label>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleTranslateTitle}
                className="h-6 px-3 rounded-[4px] bg-white border border-[#9CA3AF] text-xs font-semibold text-[#4D4D4D] hover:bg-[#1877F2] hover:text-white hover:border-[#1877F2] transition-colors cursor-pointer"
              >
                Translate
              </button>
              <button
                type="button"
                onClick={handleSwapTitles}
                title="Swap English and Bangla titles"
                className="w-[24px] h-[24px] rounded-[4px] bg-white border border-[#9CA3AF] flex items-center justify-center text-[#4D4D4D] hover:text-[#1877F2] hover:border-[#1877F2] transition-colors cursor-pointer"
              >
                <ArrowUpDown className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
          <input
            type="text"
            required
            value={titleBn}
            onChange={(e) => onChangeField("titleBn", e.target.value)}
            placeholder="যেমন: আরডুইনো ইউনো আর৩ (ডিআইপি) ডেভেলপমেন্ট বোর্ড"
            className="w-full h-[60px] bg-white border border-[#9CA3AF] rounded-[5px] px-4 text-sm text-[#4D4D4D] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#1877F2] transition-colors"
          />
        </div>

        {/* 3. Meta Title (English) - Optional */}
        <div>
          <label className="block text-xs font-semibold text-[#4D4D4D] mb-1.5">
            Meta Title (English) - Optional
          </label>
          <input
            type="text"
            value={metaTitleEn}
            onChange={(e) => onChangeField("metaTitleEn", e.target.value)}
            placeholder="SEO meta title for Google & search indexing"
            className="w-full h-[60px] bg-white/50 border border-[#9CA3AF] rounded-[5px] px-4 text-sm text-[#4D4D4D] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#1877F2] transition-colors"
          />
        </div>

        {/* 4. Meta Description (English) */}
        <div>
          <label className="block text-xs font-semibold text-[#4D4D4D] mb-1.5">
            Meta Description (English)
          </label>
          <textarea
            value={metaDescriptionEn}
            onChange={(e) => onChangeField("metaDescriptionEn", e.target.value)}
            placeholder="Enter SEO meta description (recommended 150-160 characters)"
            className="w-full h-[100px] bg-white/50 border border-[#9CA3AF] rounded-[5px] p-3 text-sm text-[#4D4D4D] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#1877F2] resize-y transition-colors"
          />
        </div>

        {/* 5. Short Description */}
        <div>
          <label className="block text-xs font-semibold text-[#4D4D4D] mb-1.5">
            Short Description
          </label>
          <textarea
            value={shortDescription}
            onChange={(e) => onChangeField("shortDescription", e.target.value)}
            placeholder="Key product highlights, primary specs summary for quick customer glance"
            className="w-full h-[120px] bg-white border border-[#9CA3AF] rounded-[5px] p-3 text-sm text-[#4D4D4D] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#1877F2] resize-y transition-colors"
          />
        </div>

        {/* 6. Brand (Optional) */}
        <div>
          <label className="block text-xs font-semibold text-[#4D4D4D] mb-1.5">
            Brand (Optional)
          </label>
          <div className="flex flex-wrap items-center gap-3">
            {/* Left Pill Button: No Brand */}
            <button
              type="button"
              onClick={handleToggleNoBrand}
              className={`w-[125px] h-[40px] rounded-full text-xs font-bold transition-all shadow-2xs cursor-pointer flex items-center justify-center ${
                isNoBrand
                  ? "bg-[#1877F2] text-[#F9FAFB] ring-2 ring-[#1877F2]/30"
                  : "bg-white border border-[#9CA3AF] text-[#4D4D4D] hover:border-[#1877F2]"
              }`}
            >
              No Brand
            </button>

            <span className="text-xs font-semibold text-[#4D4D4D]">Or</span>

            {/* Right Dropdown: Select Brand */}
            <div className="relative w-[438px] max-w-full">
              <button
                type="button"
                onClick={() => setIsBrandDropdownOpen((prev) => !prev)}
                className={`w-full h-[40px] rounded-full bg-white border px-4 flex items-center justify-between text-xs transition-colors cursor-pointer ${
                  !isNoBrand && brand
                    ? "border-[#1877F2] text-[#1877F2] font-semibold"
                    : "border-[#9CA3AF] text-[#4D4D4D]"
                }`}
              >
                <span>{!isNoBrand && brand ? brand : "Select Brand"}</span>
                <ChevronDown className="w-4 h-4 text-[#9CA3AF]" />
              </button>

              {/* Brand Options Dropdown */}
              {isBrandDropdownOpen && (
                <div className="absolute left-0 top-11 z-30 w-full bg-white border border-[#9CA3AF] rounded-[8px] shadow-lg max-h-56 overflow-y-auto py-1">
                  {brandsList.map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => handleSelectBrand(b)}
                      className={`w-full text-left px-4 py-2 text-xs hover:bg-[#F1F4F7] transition-colors cursor-pointer ${
                        brand === b.name ? "bg-[#1877F2]/10 text-[#1877F2] font-bold" : "text-[#4D4D4D]"
                      }`}
                    >
                      {b.name}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Part B: Category Tree Selector */}
      <CategoryTreeSelector
        selectedCategoryIds={selectedCategoryIds}
        mainCategoryId={mainCategoryId}
        onToggleCategory={handleToggleCategory}
        onSetMainCategory={handleSetMainCategory}
      />
    </div>
  );
};
