'use client';

import React, { useRef } from 'react';
import { Upload, X } from 'lucide-react';

interface CategoryMediaUploadProps {
  imageUrl?: string;
  onImageChange: (dataUrl: string) => void;
  onImageRemove: () => void;
}

export const CategoryMediaUpload: React.FC<CategoryMediaUploadProps> = ({
  imageUrl,
  onImageChange,
  onImageRemove,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (file: File | null) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onImageChange(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-bold text-[#4D4D4D]">
        Category Icon / Thumbnail
      </label>
      <div className="flex items-center gap-4">
        <div className="w-[120px] h-[120px] rounded-[5px] bg-[#F9FAFB] border-2 border-dashed border-slate-200 flex items-center justify-center relative overflow-hidden group shrink-0">
          {imageUrl ? (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={imageUrl}
                alt="Category Icon"
                className="w-full h-full object-contain p-2"
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity gap-2">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="p-1 rounded bg-white text-gray-800 text-[10px] font-semibold hover:bg-gray-100"
                >
                  Replace
                </button>
                <button
                  type="button"
                  onClick={onImageRemove}
                  className="p-1 rounded bg-red-600 text-white hover:bg-red-700"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </>
          ) : (
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="flex flex-col items-center justify-center gap-1.5 text-gray-400 hover:text-[#1877F2] p-2 text-center cursor-pointer"
            >
              <Upload className="w-6 h-6" />
              <span className="text-[10px] font-semibold leading-tight">
                Upload Icon
              </span>
            </button>
          )}
        </div>

        <div className="space-y-1 text-xs text-gray-500">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => handleFileChange(e.target.files?.[0] || null)}
          />
          <p className="font-semibold text-[#4D4D4D]">Recommended: 120x120px (PNG, SVG, JPG)</p>
          <p className="text-[11px] text-gray-400">
            Transparent backgrounds look best on mobile and storefront navigation grids. Max 2MB.
          </p>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="h-[32px] px-3 rounded-[4px] bg-[#E2E8F0] hover:bg-gray-300 text-[#4D4D4D] text-xs font-semibold transition-colors mt-1 inline-flex items-center gap-1 cursor-pointer"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>{imageUrl ? 'Replace Image' : 'Browse File'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
