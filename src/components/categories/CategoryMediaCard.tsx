'use client';

import React, { useRef, useState } from 'react';
import { Image as ImageIcon, Trash2, Eye, X } from 'lucide-react';
import { CategoryFormData, MediaUploadSlotState } from './types';

interface CategoryMediaCardProps {
  formData: CategoryFormData;
  onFieldChange: <K extends keyof CategoryFormData>(field: K, value: CategoryFormData[K]) => void;
}

export const CategoryMediaCard: React.FC<CategoryMediaCardProps> = ({
  formData,
  onFieldChange,
}) => {
  const [previewModalUrl, setPreviewModalUrl] = useState<string | null>(null);

  const logoInputRef = useRef<HTMLInputElement>(null);
  const bannerInputRef = useRef<HTMLInputElement>(null);
  const coverInputRef = useRef<HTMLInputElement>(null);

  const slots: MediaUploadSlotState[] = [
    {
      label: 'Logo',
      dimensionText: '200x200',
      aspectHint: '1:1 Square',
      recommendedSize: 'Recommended: 200 x 200 px (PNG, SVG, or WEBP, max 2MB)',
      value: formData.logoUrl,
      field: 'logoUrl',
    },
    {
      label: 'Banner',
      dimensionText: '1200x300',
      aspectHint: '4:1 Ultrawide',
      recommendedSize: 'Recommended: 1200 x 300 px (Header hero banner, max 5MB)',
      value: formData.bannerUrl,
      field: 'bannerUrl',
    },
    {
      label: 'Cover Image',
      dimensionText: '600x400',
      aspectHint: '3:2 Landscape',
      recommendedSize: 'Recommended: 600 x 400 px (Grid card preview, max 3MB)',
      value: formData.coverImageUrl,
      field: 'coverImageUrl',
    },
  ];

  const getRefForField = (field: string) => {
    if (field === 'logoUrl') return logoInputRef;
    if (field === 'bannerUrl') return bannerInputRef;
    return coverInputRef;
  };

  const handleFileSelected = (
    field: 'logoUrl' | 'bannerUrl' | 'coverImageUrl',
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Use FileReader for real instant data URL preview
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onFieldChange(field, reader.result);
      }
    };
    reader.readAsDataURL(file);
    // Reset file input so re-selecting same file triggers change
    e.target.value = '';
  };

  return (
    <div className="space-y-3">
      <h2 className="text-lg font-bold text-[#4D4D4D]">
        Media
      </h2>

      <div className="bg-white border border-[#1877F2] rounded-[10px] p-5 sm:p-6 space-y-6 shadow-sm">
        {slots.map((slot) => {
          const inputRef = getRefForField(slot.field);
          const hasImage = Boolean(slot.value);

          return (
            <div
              key={slot.field}
              className="grid grid-cols-1 sm:grid-cols-[140px_60px_1fr] items-start sm:items-center gap-4 py-2 border-b border-gray-100 last:border-0"
            >
              {/* Slot Label & Dimensions */}
              <div>
                <span className="text-sm font-semibold text-[#4D4D4D] block">
                  {slot.label}:
                </span>
                <span className="text-xs text-[#9CA3AF] font-mono">
                  ({slot.dimensionText})
                </span>
              </div>

              {/* 50x50 Preview Box */}
              <div
                onClick={() => hasImage && setPreviewModalUrl(slot.value)}
                className={`w-[50px] h-[50px] rounded-[5px] bg-[#F2F2F2] border border-slate-200 flex items-center justify-center overflow-hidden relative select-none ${
                  hasImage ? 'cursor-pointer hover:ring-2 hover:ring-[#1877F2]' : 'cursor-default'
                }`}
                title={hasImage ? 'Click to inspect full image' : 'No image uploaded'}
              >
                {hasImage ? (
                  <>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={slot.value}
                      alt={slot.label}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 flex items-center justify-center transition-opacity">
                      <Eye className="w-4 h-4 text-white" />
                    </div>
                  </>
                ) : (
                  <ImageIcon className="w-5 h-5 text-[#9CA3AF]" />
                )}
              </div>

              {/* Browse CTA & Actions */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 w-full">
                <input
                  type="file"
                  ref={inputRef}
                  accept="image/png,image/jpeg,image/webp,image/svg+xml"
                  className="hidden"
                  onChange={(e) => handleFileSelected(slot.field, e)}
                />

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => inputRef.current?.click()}
                    className="w-[100px] h-[30px] rounded-[5px] bg-[#F2F2F2] hover:bg-gray-200 text-xs font-medium text-[#4D4D4D] border border-slate-200 transition-colors shadow-sm active:scale-95 flex items-center justify-center"
                  >
                    Browse
                  </button>

                  {hasImage && (
                    <button
                      type="button"
                      onClick={() => onFieldChange(slot.field, '')}
                      className="h-[30px] px-2.5 rounded-[5px] bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 text-xs font-medium flex items-center gap-1 transition-colors"
                      title="Remove image"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Remove</span>
                    </button>
                  )}
                </div>

                <div className="text-xs text-[#9CA3AF] sm:ml-auto">
                  <span>{slot.recommendedSize}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Lightbox Modal */}
      {previewModalUrl && (
        <div
          className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 backdrop-blur-sm"
          onClick={() => setPreviewModalUrl(null)}
        >
          <div
            className="relative bg-white rounded-lg p-3 max-w-2xl max-h-[85vh] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPreviewModalUrl(null)}
              className="absolute top-2 right-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-full p-1.5 transition-colors z-10"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="mt-6 flex items-center justify-center max-h-[70vh] overflow-auto">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={previewModalUrl}
                alt="Full Preview"
                className="max-h-[65vh] w-auto object-contain rounded"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
