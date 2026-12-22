'use client';

import React from 'react';
import { FlashSaleFormData, FlashSaleFormErrors, FlashDiscountType } from './types';

interface FlashSaleGeneralInfoCardProps {
  formData: FlashSaleFormData;
  errors: FlashSaleFormErrors;
  onChange: <K extends keyof FlashSaleFormData>(field: K, value: FlashSaleFormData[K]) => void;
}

export const FlashSaleGeneralInfoCard: React.FC<FlashSaleGeneralInfoCardProps> = ({
  formData,
  errors,
  onChange,
}) => {
  // Convert ISO string to YYYY-MM-DDTHH:mm for datetime-local input
  const formatForDateTimeInput = (isoString: string): string => {
    if (!isoString) return '';
    try {
      const d = new Date(isoString);
      if (isNaN(d.getTime())) return '';
      const pad = (n: number) => n.toString().padStart(2, '0');
      return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
    } catch {
      return '';
    }
  };

  const handleDateChange = (field: 'startDate' | 'endDate', val: string) => {
    if (!val) {
      onChange(field, '');
      return;
    }
    const iso = new Date(val).toISOString();
    onChange(field, iso);
  };

  return (
    <div className="bg-white border border-[#1877F2] rounded-[10px] p-[22px_24px] shadow-sm space-y-4">
      <div className="flex items-center justify-between border-b border-gray-100 pb-3">
        <h3 className="text-base font-bold text-[#1877F2]">General Info</h3>
        <span className="text-xs text-gray-500">* Required fields</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
        {/* Column 1 */}
        <div className="space-y-4">
          {/* Flash Sale Name */}
          <div>
            <label className="block text-sm font-semibold text-[#4D4D4D] mb-1.5">
              Flash Sale Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => onChange('name', e.target.value)}
              placeholder="e.g. Weekend Robotics Clearance"
              className={`w-full h-[46px] rounded-[5px] bg-[#F9FAFB] border px-4 text-sm text-[#4D4D4D] focus:outline-none focus:bg-white focus:ring-1 focus:ring-[#1877F2] transition-colors ${
                errors.name ? 'border-red-500' : 'border-slate-200'
              }`}
            />
            {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
          </div>

          {/* Discount Type */}
          <div>
            <label className="block text-sm font-semibold text-[#4D4D4D] mb-1.5">
              Discount Type <span className="text-red-500">*</span>
            </label>
            <select
              value={formData.discountType}
              onChange={(e) => onChange('discountType', e.target.value as FlashDiscountType)}
              className="w-full h-[46px] rounded-[5px] bg-[#F9FAFB] border border-slate-200 px-4 text-sm text-[#4D4D4D] focus:outline-none focus:bg-white focus:ring-1 focus:ring-[#1877F2] transition-colors cursor-pointer"
            >
              <option value="PERCENTAGE">Percentage (%)</option>
              <option value="FIXED_AMOUNT">Fixed Amount (Tk)</option>
            </select>
          </div>

          {/* Banner Text */}
          <div>
            <label className="block text-sm font-semibold text-[#4D4D4D] mb-1.5">
              Banner Text
            </label>
            <input
              type="text"
              value={formData.bannerText}
              onChange={(e) => onChange('bannerText', e.target.value)}
              placeholder="e.g. Up to 40% Off Robotics Dev Kits"
              className="w-full h-[46px] rounded-[5px] bg-[#F9FAFB] border border-slate-200 px-4 text-sm text-[#4D4D4D] focus:outline-none focus:bg-white focus:ring-1 focus:ring-[#1877F2] transition-colors"
            />
          </div>
        </div>

        {/* Column 2 */}
        <div className="space-y-4">
          {/* Banner Color */}
          <div>
            <label className="block text-sm font-semibold text-[#4D4D4D] mb-1.5">
              Banner Color
            </label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={formData.bannerColor.startsWith('#') && formData.bannerColor.length === 7 ? formData.bannerColor : '#1877F2'}
                onChange={(e) => onChange('bannerColor', e.target.value)}
                className="w-[46px] h-[46px] rounded-[5px] border border-slate-200 p-1 cursor-pointer bg-white shrink-0"
                title="Select Color"
              />
              <input
                type="text"
                value={formData.bannerColor}
                onChange={(e) => onChange('bannerColor', e.target.value)}
                placeholder="#1877F2"
                className={`flex-1 h-[46px] rounded-[5px] bg-[#F9FAFB] border px-4 text-sm text-[#4D4D4D] focus:outline-none focus:bg-white focus:ring-1 focus:ring-[#1877F2] uppercase font-mono transition-colors ${
                  errors.bannerColor ? 'border-red-500' : 'border-slate-200'
                }`}
              />
            </div>
            {errors.bannerColor && <p className="text-xs text-red-500 mt-1">{errors.bannerColor}</p>}
          </div>

          {/* Start Date */}
          <div>
            <label className="block text-sm font-semibold text-[#4D4D4D] mb-1.5">
              Start Date & Time <span className="text-red-500">*</span>
            </label>
            <input
              type="datetime-local"
              value={formatForDateTimeInput(formData.startDate)}
              onChange={(e) => handleDateChange('startDate', e.target.value)}
              className={`w-full h-[46px] rounded-[5px] bg-[#F9FAFB] border px-4 text-sm text-[#4D4D4D] focus:outline-none focus:bg-white focus:ring-1 focus:ring-[#1877F2] transition-colors ${
                errors.startDate ? 'border-red-500' : 'border-slate-200'
              }`}
            />
            {errors.startDate && <p className="text-xs text-red-500 mt-1">{errors.startDate}</p>}
          </div>

          {/* End Date */}
          <div>
            <label className="block text-sm font-semibold text-[#4D4D4D] mb-1.5">
              End Date & Time <span className="text-red-500">*</span>
            </label>
            <input
              type="datetime-local"
              value={formatForDateTimeInput(formData.endDate)}
              onChange={(e) => handleDateChange('endDate', e.target.value)}
              className={`w-full h-[46px] rounded-[5px] bg-[#F9FAFB] border px-4 text-sm text-[#4D4D4D] focus:outline-none focus:bg-white focus:ring-1 focus:ring-[#1877F2] transition-colors ${
                errors.endDate ? 'border-red-500' : 'border-slate-200'
              }`}
            />
            {errors.endDate && <p className="text-xs text-red-500 mt-1">{errors.endDate}</p>}
          </div>
        </div>
      </div>
    </div>
  );
};
