'use client';

import React from 'react';
import { CouponFormData, CouponFormErrors } from './types';

interface CouponUseCaseSectionProps {
  formData: CouponFormData;
  errors: CouponFormErrors;
  usedCount?: number;
  onChange: <K extends keyof CouponFormData>(field: K, value: CouponFormData[K]) => void;
}

export const CouponUseCaseSection: React.FC<CouponUseCaseSectionProps> = ({
  formData,
  errors,
  usedCount = 0,
  onChange,
}) => {
  const handleNumericChange = (
    field: 'minSpend' | 'maxSpend' | 'totalCoupons' | 'perCustomerLimit',
    val: string
  ) => {
    if (val === '') {
      onChange(field, '');
      return;
    }
    const num = parseFloat(val);
    if (!isNaN(num) && num >= 0) {
      onChange(field, num);
    }
  };

  // Remaining badge calculation
  const remainingLabel =
    formData.totalCoupons !== '' && formData.totalCoupons !== undefined
      ? String(Math.max(0, Number(formData.totalCoupons) - usedCount))
      : '∞';

  return (
    <div className="space-y-4">
      {/* Section Header */}
      <div>
        <h3 className="text-lg font-bold text-[#4D4D4D] mb-2">Use Case</h3>
        <div className="w-full border-t-2 border-[#4D4D4D]" />
      </div>

      {/* 2-Column Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-5 pt-2">
        {/* 1. Minimum Spend */}
        <div className="space-y-1.5">
          <label className="block text-sm font-semibold text-[#4D4D4D]">
            Minimum Spend
          </label>
          <div className="relative">
            <input
              type="number"
              min={0}
              step={50}
              value={formData.minSpend}
              onChange={(e) => handleNumericChange('minSpend', e.target.value)}
              placeholder="e.g. 500"
              className={`w-full h-[50px] rounded-[5px] bg-white border px-3.5 pr-10 text-sm text-[#4D4D4D] focus:outline-none focus:ring-1 focus:ring-[#1877F2] ${
                errors.minSpend ? 'border-[#FF3300]' : 'border-[#9CA3AF]'
              }`}
            />
            <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-sm font-bold text-[#777777]">
              ৳
            </span>
          </div>
          <p className="text-xs text-[#9CA3AF]">
            Minimum amount to apply coupon
          </p>
          {errors.minSpend && <p className="text-xs text-[#FF3300]">{errors.minSpend}</p>}
        </div>

        {/* 2. Maximum Spend */}
        <div className="space-y-1.5">
          <label className="block text-sm font-semibold text-[#4D4D4D]">
            Maximum Spend
          </label>
          <div className="relative">
            <input
              type="number"
              min={0}
              step={100}
              value={formData.maxSpend}
              onChange={(e) => handleNumericChange('maxSpend', e.target.value)}
              placeholder="e.g. 10000"
              className={`w-full h-[50px] rounded-[5px] bg-white border px-3.5 pr-10 text-sm text-[#4D4D4D] focus:outline-none focus:ring-1 focus:ring-[#1877F2] ${
                errors.maxSpend ? 'border-[#FF3300]' : 'border-[#9CA3AF]'
              }`}
            />
            <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-sm font-bold text-[#777777]">
              ৳
            </span>
          </div>
          <p className="text-xs text-[#9CA3AF]">
            Maximum amount eligible for coupon eligibility
          </p>
          {errors.maxSpend && <p className="text-xs text-[#FF3300]">{errors.maxSpend}</p>}
        </div>

        {/* 3. Total Coupons with Embedded Right Badge */}
        <div className="space-y-1.5">
          <label className="block text-sm font-semibold text-[#4D4D4D]">
            Total Coupons
          </label>
          <div className="relative flex items-center">
            <input
              type="number"
              min={1}
              step={1}
              value={formData.totalCoupons}
              onChange={(e) => handleNumericChange('totalCoupons', e.target.value)}
              placeholder="Unlimited"
              className="w-full h-[50px] rounded-[5px] bg-white border border-[#9CA3AF] px-3.5 pr-[175px] text-sm text-[#4D4D4D] focus:outline-none focus:ring-1 focus:ring-[#1877F2]"
            />
            <div className="absolute right-1.5 top-1/2 -translate-y-1/2 w-[161px] h-[40px] rounded-[5px] bg-[#9CA3AF] text-white text-xs font-semibold flex items-center justify-center select-none shadow-xs pointer-events-none">
              Remaining: {remainingLabel}
            </div>
          </div>
          <p className="text-xs text-[#9CA3AF]">
            Leave empty for unlimited usage
          </p>
        </div>

        {/* 4. Per Customer Limit */}
        <div className="space-y-1.5">
          <label className="block text-sm font-semibold text-[#4D4D4D]">
            Per Customer Limit
          </label>
          <input
            type="number"
            min={1}
            step={1}
            value={formData.perCustomerLimit}
            onChange={(e) => handleNumericChange('perCustomerLimit', e.target.value)}
            placeholder="e.g. 1"
            className="w-full h-[50px] rounded-[5px] bg-white border border-[#9CA3AF] px-3.5 text-sm text-[#4D4D4D] focus:outline-none focus:ring-1 focus:ring-[#1877F2]"
          />
          <p className="text-xs text-[#9CA3AF]">
            How many times one customer can use
          </p>
        </div>
      </div>
    </div>
  );
};
