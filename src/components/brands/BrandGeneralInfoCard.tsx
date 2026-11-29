'use client';

import React from 'react';
import { BrandFormData, BrandFormErrors } from './types';

interface BrandGeneralInfoCardProps {
  formData: BrandFormData;
  errors: BrandFormErrors;
  onChange: <K extends keyof BrandFormData>(field: K, value: BrandFormData[K]) => void;
}

export const BrandGeneralInfoCard: React.FC<BrandGeneralInfoCardProps> = ({
  formData,
  errors,
  onChange,
}) => {
  return (
    <div className="space-y-3">
      <h3 className="text-base font-bold text-[#4D4D4D]">General Info</h3>
      <div className="bg-white border border-[#1877F2] rounded-[10px] p-[24px] space-y-[24px] shadow-xs">
        {/* Brand Name * */}
        <div>
          <label className="block text-xs font-bold text-[#4D4D4D] mb-1.5">
            Brand Name <span className="text-[#FF3300]">*</span>
          </label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => onChange('name', e.target.value)}
            placeholder="Set Brand Name"
            className={`w-full h-[50px] bg-[#F9FAFB] border px-4 rounded-[5px] text-sm text-[#4D4D4D] placeholder:text-[#9CA3AF] focus:outline-none focus:bg-white focus:ring-1 focus:ring-[#1877F2] transition-colors ${
              errors.name ? 'border-red-500' : 'border-[#9CA3AF]'
            }`}
          />
          {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
        </div>

        {/* Meta Title */}
        <div>
          <label className="block text-xs font-bold text-[#4D4D4D] mb-1.5">Meta Title</label>
          <input
            type="text"
            value={formData.metaTitle}
            onChange={(e) => onChange('metaTitle', e.target.value)}
            placeholder="Meta Title"
            className="w-full h-[50px] bg-[#F9FAFB] border border-[#9CA3AF] px-4 rounded-[5px] text-sm text-[#4D4D4D] placeholder:text-[#9CA3AF] focus:outline-none focus:bg-white focus:ring-1 focus:ring-[#1877F2] transition-colors"
          />
        </div>

        {/* Meta Description */}
        <div>
          <label className="block text-xs font-bold text-[#4D4D4D] mb-1.5">Meta Description</label>
          <textarea
            value={formData.metaDescription}
            onChange={(e) => onChange('metaDescription', e.target.value)}
            placeholder="Meta Description"
            rows={3}
            className="w-full h-[80px] bg-[#F9FAFB] border border-[#9CA3AF] p-3 rounded-[5px] text-sm text-[#4D4D4D] placeholder:text-[#9CA3AF] focus:outline-none focus:bg-white focus:ring-1 focus:ring-[#1877F2] transition-colors resize-none"
          />
        </div>

        {/* Keyword */}
        <div>
          <label className="block text-xs font-bold text-[#4D4D4D] mb-1.5">Keyword</label>
          <input
            type="text"
            value={formData.keyword}
            onChange={(e) => onChange('keyword', e.target.value)}
            placeholder="Keyword"
            className="w-full h-[50px] bg-[#F9FAFB] border border-[#9CA3AF] px-4 rounded-[5px] text-sm text-[#4D4D4D] placeholder:text-[#9CA3AF] focus:outline-none focus:bg-white focus:ring-1 focus:ring-[#1877F2] transition-colors"
          />
        </div>
      </div>
    </div>
  );
};
