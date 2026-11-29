'use client';

import React, { useRef } from 'react';
import { FolderPlus, Image as ImageIcon } from 'lucide-react';
import { BrandFormData } from './types';

interface BrandMediaCardProps {
  formData: BrandFormData;
  onChange: <K extends keyof BrandFormData>(field: K, value: BrandFormData[K]) => void;
}

export const BrandMediaCard: React.FC<BrandMediaCardProps> = ({ formData, onChange }) => {
  const logoInputRef = useRef<HTMLInputElement>(null);
  const bannerInputRef = useRef<HTMLInputElement>(null);
  const coverInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (
    field: 'logoUrl' | 'bannerUrl' | 'coverImageUrl',
    file: File | null
  ) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onChange(field, reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-3">
      <h3 className="text-base font-bold text-[#4D4D4D]">Media</h3>
      <div className="bg-white border border-[#1877F2] rounded-[10px] p-[24px] space-y-[38px] shadow-xs">
        {/* Logo Row */}
        <div className="flex items-center justify-between">
          <span className="text-sm font-bold text-[#4D4D4D] w-32">Logo:</span>
          <div className="flex items-center gap-4 flex-1 justify-end">
            <div className="w-[49px] h-[49px] rounded-[5px] bg-[#F2F2F2] border border-[#9CA3AF] flex items-center justify-center p-1 relative group overflow-hidden">
              {formData.logoUrl ? (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={formData.logoUrl} alt="Logo" className="w-full h-full object-contain" />
                  <button
                    type="button"
                    onClick={() => onChange('logoUrl', '')}
                    className="absolute inset-0 bg-black/50 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer text-xs"
                  >
                    ×
                  </button>
                </>
              ) : (
                <ImageIcon className="w-5 h-5 text-[#9CA3AF]" />
              )}
            </div>
            <input
              ref={logoInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => handleFileUpload('logoUrl', e.target.files?.[0] || null)}
            />
            <button
              type="button"
              onClick={() => logoInputRef.current?.click()}
              className="w-[100px] h-[30px] rounded-[5px] bg-[#F2F2F2] hover:bg-slate-200 text-[#9CA3AF] hover:text-[#4D4D4D] text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <FolderPlus className="w-4 h-4" />
              <span>Browse</span>
            </button>
          </div>
        </div>

        {/* Banner Row */}
        <div className="flex items-center justify-between">
          <span className="text-sm font-bold text-[#4D4D4D] w-32">Banner:</span>
          <div className="flex items-center gap-4 flex-1 justify-end">
            <div className="w-[49px] h-[49px] rounded-[5px] bg-[#F2F2F2] border border-[#9CA3AF] flex items-center justify-center p-1 relative group overflow-hidden">
              {formData.bannerUrl ? (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={formData.bannerUrl} alt="Banner" className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => onChange('bannerUrl', '')}
                    className="absolute inset-0 bg-black/50 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer text-xs"
                  >
                    ×
                  </button>
                </>
              ) : (
                <ImageIcon className="w-5 h-5 text-[#9CA3AF]" />
              )}
            </div>
            <input
              ref={bannerInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => handleFileUpload('bannerUrl', e.target.files?.[0] || null)}
            />
            <button
              type="button"
              onClick={() => bannerInputRef.current?.click()}
              className="w-[100px] h-[30px] rounded-[5px] bg-[#F2F2F2] hover:bg-slate-200 text-[#9CA3AF] hover:text-[#4D4D4D] text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <FolderPlus className="w-4 h-4" />
              <span>Browse</span>
            </button>
          </div>
        </div>

        {/* Cover Image Row */}
        <div className="flex items-center justify-between">
          <span className="text-sm font-bold text-[#4D4D4D] w-32">Cover Image:</span>
          <div className="flex items-center gap-4 flex-1 justify-end">
            <div className="w-[49px] h-[49px] rounded-[5px] bg-[#F2F2F2] border border-[#9CA3AF] flex items-center justify-center p-1 relative group overflow-hidden">
              {formData.coverImageUrl ? (
                <>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={formData.coverImageUrl} alt="Cover" className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => onChange('coverImageUrl', '')}
                    className="absolute inset-0 bg-black/50 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer text-xs"
                  >
                    ×
                  </button>
                </>
              ) : (
                <ImageIcon className="w-5 h-5 text-[#9CA3AF]" />
              )}
            </div>
            <input
              ref={coverInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => handleFileUpload('coverImageUrl', e.target.files?.[0] || null)}
            />
            <button
              type="button"
              onClick={() => coverInputRef.current?.click()}
              className="w-[100px] h-[30px] rounded-[5px] bg-[#F2F2F2] hover:bg-slate-200 text-[#9CA3AF] hover:text-[#4D4D4D] text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <FolderPlus className="w-4 h-4" />
              <span>Browse</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
