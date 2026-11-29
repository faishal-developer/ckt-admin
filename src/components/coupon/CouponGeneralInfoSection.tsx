'use client';

import React, { useRef } from 'react';
import { Image as ImageIcon, Folder, Trash2, ChevronDown } from 'lucide-react';
import { CouponFormData, CouponFormErrors, CouponOfferType } from './types';

interface CouponGeneralInfoSectionProps {
  formData: CouponFormData;
  errors: CouponFormErrors;
  onChange: <K extends keyof CouponFormData>(field: K, value: CouponFormData[K]) => void;
}

export const CouponGeneralInfoSection: React.FC<CouponGeneralInfoSectionProps> = ({
  formData,
  errors,
  onChange,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleCodeChange = (raw: string) => {
    const formatted = raw.toUpperCase().replace(/\s+/g, '');
    onChange('code', formatted);
  };

  const handleDiscountChange = (val: string) => {
    if (val === '') {
      onChange('discountValue', '');
      return;
    }
    const num = parseFloat(val);
    if (!isNaN(num)) {
      if (formData.offerType === 'PERCENTAGE' && num > 100) {
        onChange('discountValue', 100);
      } else {
        onChange('discountValue', num);
      }
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onChange('thumbnailUrl', reader.result);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  return (
    <div className="space-y-4">
      {/* Section Header */}
      <div>
        <h3 className="text-lg font-bold text-[#4D4D4D] mb-2">General Info</h3>
        <div className="w-full border-t-2 border-[#4D4D4D]" />
      </div>

      {/* 2-Column Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-5 pt-2">
        {/* 1. Coupon Code */}
        <div className="space-y-1.5">
          <label className="block text-sm font-semibold text-[#4D4D4D]">
            Coupon Code <span className="text-[#FF3300] font-bold">*</span>
          </label>
          <input
            type="text"
            value={formData.code}
            onChange={(e) => handleCodeChange(e.target.value)}
            placeholder="e.g. SAVE20"
            className={`w-full h-[50px] rounded-[5px] bg-white border px-3.5 text-sm text-[#4D4D4D] focus:outline-none focus:ring-1 focus:ring-[#1877F2] font-mono uppercase ${
              errors.code ? 'border-[#FF3300]' : 'border-[#9CA3AF]'
            }`}
          />
          {errors.code && <p className="text-xs text-[#FF3300]">{errors.code}</p>}
        </div>

        {/* 2. Display Name */}
        <div className="space-y-1.5">
          <label className="block text-sm font-semibold text-[#4D4D4D]">
            Display Name <span className="text-[#FF3300] font-bold">*</span>
          </label>
          <input
            type="text"
            value={formData.displayName}
            onChange={(e) => onChange('displayName', e.target.value)}
            placeholder="e.g. Eid Special 20% Off"
            className={`w-full h-[50px] rounded-[5px] bg-white border px-3.5 text-sm text-[#4D4D4D] focus:outline-none focus:ring-1 focus:ring-[#1877F2] ${
              errors.displayName ? 'border-[#FF3300]' : 'border-[#9CA3AF]'
            }`}
          />
          {errors.displayName && <p className="text-xs text-[#FF3300]">{errors.displayName}</p>}
        </div>

        {/* 3. Offer Type */}
        <div className="space-y-1.5">
          <label className="block text-sm font-semibold text-[#4D4D4D]">
            Offer Type <span className="text-[#FF3300] font-bold">*</span>
          </label>
          <div className="relative">
            <select
              value={formData.offerType}
              onChange={(e) => onChange('offerType', e.target.value as CouponOfferType)}
              className="w-full h-[50px] rounded-[5px] bg-white border border-[#9CA3AF] px-3.5 pr-10 text-sm text-[#4D4D4D] focus:outline-none focus:ring-1 focus:ring-[#1877F2] appearance-none"
            >
              <option value="PERCENTAGE">Percentage (%)</option>
              <option value="FIXED_AMOUNT">Fixed Amount (৳)</option>
            </select>
            <ChevronDown className="w-4 h-4 text-[#9CA3AF] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>

        {/* 4. Discount Value */}
        <div className="space-y-1.5">
          <label className="block text-sm font-semibold text-[#4D4D4D]">
            Discount Value <span className="text-[#FF3300] font-bold">*</span>
          </label>
          <div className="relative">
            <input
              type="number"
              min={0.01}
              max={formData.offerType === 'PERCENTAGE' ? 100 : undefined}
              step={formData.offerType === 'PERCENTAGE' ? 1 : 10}
              value={formData.discountValue}
              onChange={(e) => handleDiscountChange(e.target.value)}
              placeholder={formData.offerType === 'PERCENTAGE' ? 'e.g. 20' : 'e.g. 150'}
              className={`w-full h-[50px] rounded-[5px] bg-white border px-3.5 pr-12 text-sm text-[#4D4D4D] focus:outline-none focus:ring-1 focus:ring-[#1877F2] ${
                errors.discountValue ? 'border-[#FF3300]' : 'border-[#9CA3AF]'
              }`}
            />
            <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-sm font-bold text-[#777777]">
              {formData.offerType === 'PERCENTAGE' ? '%' : '৳'}
            </span>
          </div>
          {errors.discountValue && <p className="text-xs text-[#FF3300]">{errors.discountValue}</p>}
        </div>

        {/* 5. Start Date */}
        <div className="space-y-1.5">
          <label className="block text-sm font-semibold text-[#4D4D4D]">
            Start Date
          </label>
          <input
            type="date"
            value={formData.startDate}
            onChange={(e) => onChange('startDate', e.target.value)}
            className="w-full h-[50px] rounded-[5px] bg-white border border-[#9CA3AF] px-3.5 text-sm text-[#4D4D4D] focus:outline-none focus:ring-1 focus:ring-[#1877F2]"
          />
        </div>

        {/* 6. End Date */}
        <div className="space-y-1.5">
          <label className="block text-sm font-semibold text-[#4D4D4D]">
            End Date
          </label>
          <input
            type="date"
            value={formData.endDate}
            min={formData.startDate || undefined}
            onChange={(e) => onChange('endDate', e.target.value)}
            className={`w-full h-[50px] rounded-[5px] bg-white border px-3.5 text-sm text-[#4D4D4D] focus:outline-none focus:ring-1 focus:ring-[#1877F2] ${
              errors.endDate ? 'border-[#FF3300]' : 'border-[#9CA3AF]'
            }`}
          />
          {errors.endDate && <p className="text-xs text-[#FF3300]">{errors.endDate}</p>}
        </div>
      </div>

      {/* Thumbnail Upload Row */}
      <div className="pt-3">
        <label className="block text-sm font-semibold text-[#4D4D4D] mb-2">
          Add Thumbnail:
        </label>
        <div className="flex items-center gap-4">
          {/* 74x74 Preview Box */}
          <div className="w-[74px] h-[74px] rounded-[5px] bg-[#E2E8F0] border border-[#777777] flex items-center justify-center relative overflow-hidden select-none">
            {formData.thumbnailUrl ? (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={formData.thumbnailUrl}
                  alt="Coupon Thumbnail"
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => onChange('thumbnailUrl', '')}
                  className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 flex items-center justify-center text-white transition-opacity"
                  title="Remove image"
                >
                  <Trash2 className="w-5 h-5 text-red-400" />
                </button>
              </>
            ) : (
              <ImageIcon className="w-7 h-7 text-[#777777]" />
            )}
          </div>

          {/* Upload Button */}
          <div>
            <input
              type="file"
              ref={fileInputRef}
              accept="image/png,image/jpeg,image/webp"
              className="hidden"
              onChange={handleFileUpload}
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="w-[142px] h-[40px] rounded-[5px] bg-[#E2E8F0] hover:bg-gray-300 text-[#4D4D4D] text-sm font-medium flex items-center justify-center gap-2 border border-[#9CA3AF] transition-colors shadow-xs active:scale-95"
            >
              <span>Upload</span>
              <Folder className="w-4 h-4 text-[#4D4D4D]" />
            </button>
            <p className="text-xs text-[#9CA3AF] mt-1.5">
              Recommended: 200x200 px (PNG, JPG, WEBP)
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
