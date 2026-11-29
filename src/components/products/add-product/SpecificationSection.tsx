// admin/src/components/products/add-product/SpecificationSection.tsx
"use client";

import React from "react";
import { ArrowUpDown } from "lucide-react";
import { ProductDimensions, ProductWeight } from "./types";
import { mockTranslateEnToBn } from "./mockCategories";

interface SpecificationSectionProps {
  dimensions: ProductDimensions;
  weight: ProductWeight;
  specificationsEn: string;
  specificationsBn: string;
  descriptionEn: string;
  descriptionBn: string;
  onChangeField: (field: string, value: unknown) => void;
}

export const SpecificationSection: React.FC<SpecificationSectionProps> = ({
  dimensions,
  weight,
  specificationsEn,
  specificationsBn,
  descriptionEn,
  descriptionBn,
  onChangeField,
}) => {
  const handleTranslateSpecs = () => {
    if (!specificationsEn) return;
    onChangeField("specificationsBn", mockTranslateEnToBn(specificationsEn));
  };

  const handleSwapSpecs = () => {
    onChangeField("specificationsEn", specificationsBn);
    onChangeField("specificationsBn", specificationsEn);
  };

  const handleTranslateDesc = () => {
    if (!descriptionEn) return;
    onChangeField("descriptionBn", mockTranslateEnToBn(descriptionEn));
  };

  const handleSwapDesc = () => {
    onChangeField("descriptionEn", descriptionBn);
    onChangeField("descriptionBn", descriptionEn);
  };

  const handleDimensionChange = (key: "length" | "width" | "height", val: string) => {
    const num = val === "" ? "" : Number(val);
    onChangeField("dimensions", { ...dimensions, [key]: num });
  };

  return (
    <div className="bg-white border border-[#9CA3AF] rounded-[5px] p-5 shadow-xs space-y-6">
      {/* Centered Pill Header */}
      <div className="max-w-[499px] h-[39px] mx-auto bg-white border border-[#9CA3AF] rounded-full flex items-center justify-center shadow-2xs">
        <span className="text-sm font-semibold text-[#4D4D4D]">
          Product Attribute, Specification
        </span>
      </div>

      {/* 1. Attribute */}
      <div className="bg-[#F1F4F7] rounded-[5px] p-5 space-y-4">
        <h3 className="text-xs font-bold text-[#4D4D4D] uppercase tracking-wider">
          Attribute
        </h3>

        {/* Row 1: Dimensions */}
        <div className="flex flex-wrap items-center gap-3">
          <select
            value={dimensions.unit}
            onChange={(e) =>
              onChangeField("dimensions", {
                ...dimensions,
                unit: e.target.value as ProductDimensions["unit"],
              })
            }
            className="w-[300px] max-w-full h-[30px] rounded-full bg-white border border-[#9CA3AF] px-3 text-xs text-[#4D4D4D] focus:outline-none focus:border-[#1877F2] font-semibold"
          >
            <option value="mm">Product Dimension: mm</option>
            <option value="cm">Product Dimension: cm</option>
            <option value="inch">Product Dimension: inch</option>
            <option value="m">Product Dimension: m</option>
          </select>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1.5 bg-white border border-[#9CA3AF] rounded-[5px] px-2 h-[30px] w-[180px]">
              <span className="text-[11px] font-semibold text-[#9CA3AF]">Length:</span>
              <input
                type="number"
                min="0"
                value={dimensions.length}
                onChange={(e) => handleDimensionChange("length", e.target.value)}
                placeholder="0"
                className="w-full text-xs text-[#4D4D4D] focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-1.5 bg-white border border-[#9CA3AF] rounded-[5px] px-2 h-[30px] w-[180px]">
              <span className="text-[11px] font-semibold text-[#9CA3AF]">Width:</span>
              <input
                type="number"
                min="0"
                value={dimensions.width}
                onChange={(e) => handleDimensionChange("width", e.target.value)}
                placeholder="0"
                className="w-full text-xs text-[#4D4D4D] focus:outline-none"
              />
            </div>

            <div className="flex items-center gap-1.5 bg-white border border-[#9CA3AF] rounded-[5px] px-2 h-[30px] w-[180px]">
              <span className="text-[11px] font-semibold text-[#9CA3AF]">Height:</span>
              <input
                type="number"
                min="0"
                value={dimensions.height}
                onChange={(e) => handleDimensionChange("height", e.target.value)}
                placeholder="0"
                className="w-full text-xs text-[#4D4D4D] focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Row 2: Weight */}
        <div className="flex flex-wrap items-center gap-3">
          <select
            value={weight.unit}
            onChange={(e) =>
              onChangeField("weight", {
                ...weight,
                unit: e.target.value as ProductWeight["unit"],
              })
            }
            className="w-[300px] max-w-full h-[30px] rounded-full bg-white border border-[#9CA3AF] px-3 text-xs text-[#4D4D4D] focus:outline-none focus:border-[#1877F2] font-semibold"
          >
            <option value="gram">Product Weight: gram</option>
            <option value="kg">Product Weight: kg</option>
            <option value="lb">Product Weight: lb</option>
            <option value="oz">Product Weight: oz</option>
          </select>

          <div className="flex items-center gap-1.5 bg-white border border-[#9CA3AF] rounded-[5px] px-2 h-[30px] w-[180px]">
            <span className="text-[11px] font-semibold text-[#9CA3AF]">Weight:</span>
            <input
              type="number"
              min="0"
              value={weight.weight}
              onChange={(e) =>
                onChangeField("weight", {
                  ...weight,
                  weight: e.target.value === "" ? "" : Number(e.target.value),
                })
              }
              placeholder="0"
              className="w-full text-xs text-[#4D4D4D] focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* 2. Specification (Bullet Point) */}
      <div className="space-y-3">
        <h3 className="text-center text-sm font-bold text-[#4D4D4D]">
          Specification (Bullet Point)
        </h3>

        <div className="bg-[#F1F4F7] rounded-[5px] p-5 grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* English */}
          <div>
            <label className="block text-xs font-semibold text-[#4D4D4D] mb-1.5">
              English Bullet Points
            </label>
            <textarea
              value={specificationsEn}
              onChange={(e) => onChangeField("specificationsEn", e.target.value)}
              placeholder="• Microcontroller: ATmega328P&#10;• Operating Voltage: 5V&#10;• Input Voltage (recommended): 7-12V&#10;• Digital I/O Pins: 14 (of which 6 provide PWM output)"
              className="w-full h-[200px] bg-white border border-[#9CA3AF] rounded-[5px] p-3 text-xs text-[#4D4D4D] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#1877F2] resize-y transition-colors font-mono"
            />
          </div>

          {/* Bangla */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-semibold text-[#4D4D4D]">
                Bangla Bullet Points
              </label>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleTranslateSpecs}
                  className="h-6 px-3 rounded-[4px] bg-white border border-[#9CA3AF] text-xs font-semibold text-[#4D4D4D] hover:bg-[#1877F2] hover:text-white hover:border-[#1877F2] transition-colors cursor-pointer"
                >
                  Translate
                </button>
                <button
                  type="button"
                  onClick={handleSwapSpecs}
                  title="Swap English and Bangla Specs"
                  className="w-[24px] h-[24px] rounded-[4px] bg-white border border-[#9CA3AF] flex items-center justify-center text-[#4D4D4D] hover:text-[#1877F2] hover:border-[#1877F2] transition-colors cursor-pointer"
                >
                  <ArrowUpDown className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
            <textarea
              value={specificationsBn}
              onChange={(e) => onChangeField("specificationsBn", e.target.value)}
              placeholder="• মাইক্রোকন্ট্রোলার: এটিমেগা৩২৮পি&#10;• অপারেটিং ভোল্টেজ: ৫ ভোল্ট&#10;• ইনপুট ভোল্টেজ (সুপারিশকৃত): ৭-১২ ভোল্ট"
              className="w-full h-[200px] bg-white border border-[#9CA3AF] rounded-[5px] p-3 text-xs text-[#4D4D4D] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#1877F2] resize-y transition-colors font-mono"
            />
          </div>
        </div>
      </div>

      {/* 3. Detailed Description */}
      <div className="space-y-3">
        <h3 className="text-center text-sm font-bold text-[#4D4D4D]">
          Description
        </h3>

        <div className="bg-[#F1F4F7] rounded-[5px] p-5 grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* English */}
          <div>
            <label className="block text-xs font-semibold text-[#4D4D4D] mb-1.5">
              English Description
            </label>
            <textarea
              value={descriptionEn}
              onChange={(e) => onChangeField("descriptionEn", e.target.value)}
              placeholder="Comprehensive product description, pinout details, application notes, setup tutorials, and troubleshooting tips."
              className="w-full h-[200px] bg-white border border-[#9CA3AF] rounded-[5px] p-3 text-xs text-[#4D4D4D] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#1877F2] resize-y transition-colors"
            />
          </div>

          {/* Bangla */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-semibold text-[#4D4D4D]">
                Bangla Description
              </label>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleTranslateDesc}
                  className="h-6 px-3 rounded-[4px] bg-white border border-[#9CA3AF] text-xs font-semibold text-[#4D4D4D] hover:bg-[#1877F2] hover:text-white hover:border-[#1877F2] transition-colors cursor-pointer"
                >
                  Translate
                </button>
                <button
                  type="button"
                  onClick={handleSwapDesc}
                  title="Swap English and Bangla Description"
                  className="w-[24px] h-[24px] rounded-[4px] bg-white border border-[#9CA3AF] flex items-center justify-center text-[#4D4D4D] hover:text-[#1877F2] hover:border-[#1877F2] transition-colors cursor-pointer"
                >
                  <ArrowUpDown className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
            <textarea
              value={descriptionBn}
              onChange={(e) => onChangeField("descriptionBn", e.target.value)}
              placeholder="পণ্যের বিস্তারিত বিবরণ, সংযোগ চিত্র, ব্যবহারের নিয়মাবলী এবং প্রয়োজনীয় সতর্কতা।"
              className="w-full h-[200px] bg-white border border-[#9CA3AF] rounded-[5px] p-3 text-xs text-[#4D4D4D] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#1877F2] resize-y transition-colors"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
