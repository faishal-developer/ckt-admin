'use client';

import React from 'react';
import { X, Image as ImageIcon } from 'lucide-react';
import { BrandItem } from './types';

interface BrandDetailModalProps {
  brand: BrandItem | null;
  onClose: () => void;
  onEdit: (brand: BrandItem) => void;
}

export const BrandDetailModal: React.FC<BrandDetailModalProps> = ({
  brand,
  onClose,
  onEdit,
}) => {
  if (!brand) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-3 sm:p-4 overflow-y-auto animate-in fade-in duration-150">
      <div className="w-full max-w-[650px] bg-white border border-[#E2E8F0] rounded-[10px] p-6 space-y-6 shadow-2xl relative">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 p-1 rounded-full hover:bg-gray-100 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header with Logo and Title */}
        <div className="flex items-center gap-4 border-b border-gray-100 pb-4">
          <div className="w-[69px] h-[69px] rounded-[5px] bg-[#F1F4F7] border border-[#4D4D4D] overflow-hidden flex items-center justify-center p-1 shrink-0">
            {brand.logoUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={brand.logoUrl} alt={brand.name} className="w-full h-full object-contain" />
            ) : (
              <ImageIcon className="w-6 h-6 text-[#9CA3AF]" />
            )}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-[#1877F2] bg-[#DBE5FF] px-2 py-0.5 rounded-full">
                {brand.displayId}
              </span>
              <span
                className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                  brand.isActive ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                }`}
              >
                {brand.isActive ? 'Active' : 'Inactive'}
              </span>
              {brand.frontView && (
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-100 text-blue-700">
                  Front View
                </span>
              )}
            </div>
            <h3 className="text-lg font-bold text-[#4D4D4D] mt-1">{brand.name}</h3>
            <p className="text-xs text-gray-400 font-mono">slug: {brand.slug}</p>
          </div>
        </div>

        {/* Media Preview Grid */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <span className="block text-xs font-semibold text-gray-500 mb-1">Banner</span>
            <div className="h-28 bg-[#F2F2F2] border border-gray-200 rounded-[5px] flex items-center justify-center overflow-hidden">
              {brand.bannerUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={brand.bannerUrl} alt="Banner" className="w-full h-full object-cover" />
              ) : (
                <span className="text-xs text-gray-400">No Banner</span>
              )}
            </div>
          </div>
          <div>
            <span className="block text-xs font-semibold text-gray-500 mb-1">Cover Image</span>
            <div className="h-28 bg-[#F2F2F2] border border-gray-200 rounded-[5px] flex items-center justify-center overflow-hidden">
              {brand.coverImageUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={brand.coverImageUrl} alt="Cover" className="w-full h-full object-cover" />
              ) : (
                <span className="text-xs text-gray-400">No Cover Image</span>
              )}
            </div>
          </div>
        </div>

        {/* SEO & Meta Info */}
        <div className="bg-[#F9FAFB] rounded-[5px] p-4 space-y-3 text-xs">
          <div>
            <span className="font-bold text-gray-600 block mb-0.5">Meta Title:</span>
            <span className="text-gray-800">{brand.metaTitle || '—'}</span>
          </div>
          <div>
            <span className="font-bold text-gray-600 block mb-0.5">Meta Description:</span>
            <span className="text-gray-800">{brand.metaDescription || '—'}</span>
          </div>
          <div>
            <span className="font-bold text-gray-600 block mb-0.5">Keywords:</span>
            <span className="text-gray-800">{brand.keyword || '—'}</span>
          </div>
        </div>

        {/* Stats */}
        <div className="flex items-center justify-between border-t border-gray-100 pt-4 text-xs text-gray-500">
          <div>
            Total Linked Products: <strong className="text-black text-sm">{brand.totalProducts}</strong>
          </div>
          <div>Created: {new Date(brand.createdAt).toLocaleDateString()}</div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={() => {
              onClose();
              onEdit(brand);
            }}
            className="px-4 py-2 rounded-[5px] bg-[#1877F2] text-white font-bold text-xs hover:bg-[#166fe5] transition-colors cursor-pointer"
          >
            Edit Brand
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-[5px] bg-[#E2E8F0] text-gray-700 font-bold text-xs hover:bg-gray-300 transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
