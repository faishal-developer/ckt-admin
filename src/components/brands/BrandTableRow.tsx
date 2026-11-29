'use client';

import React from 'react';
import { Check, Trash2, Eye, Pencil, Image as ImageIcon } from 'lucide-react';
import { BrandItem } from './types';

interface BrandTableRowProps {
  brand: BrandItem;
  serialNumber: number;
  isSelected: boolean;
  onToggleSelect: (id: string) => void;
  onToggleStatus: (id: string) => void;
  onView: (brand: BrandItem) => void;
  onEdit: (brand: BrandItem) => void;
  onDelete: (brand: BrandItem) => void;
}

const REFERENCE_NOW_MS = 1716508800000; // Benchmark for duration calculation

export const BrandTableRow: React.FC<BrandTableRowProps> = ({
  brand,
  serialNumber,
  isSelected,
  onToggleSelect,
  onToggleStatus,
  onView,
  onEdit,
  onDelete,
}) => {
  const formatCreatedDate = (dateString: string): string => {
    try {
      const d = new Date(dateString);
      if (isNaN(d.getTime())) return dateString;
      const formatted = d.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      });

      // Relative calculation in months
      const diffMonths = Math.max(
        0,
        Math.floor((REFERENCE_NOW_MS - d.getTime()) / (1000 * 60 * 60 * 24 * 30.4375))
      );
      const relative = diffMonths === 1 ? '1 Month' : `${diffMonths} Month`;
      return `${formatted} • ${relative}`;
    } catch {
      return dateString;
    }
  };

  return (
    <div
      className={`w-full min-h-[99px] mt-[10px] bg-white border rounded-[5px] px-4 flex items-center gap-4 transition-all hover:border-[#1877F2]/50 hover:shadow-xs ${
        isSelected ? 'border-[#1877F2] bg-blue-50/20' : 'border-[#E2E8F0]'
      }`}
    >
      {/* 1. Checkbox (24.5px × 25.7px) */}
      <div className="w-[30px] shrink-0 flex items-center">
        <button
          type="button"
          onClick={() => onToggleSelect(brand.id)}
          className={`w-[24.5px] h-[25.7px] rounded-[5px] border-[0.5px] border-[#4D4D4D] flex items-center justify-center transition-colors cursor-pointer ${
            isSelected ? 'bg-[#1877F2] text-white border-[#1877F2]' : 'bg-white'
          }`}
          aria-label={`Select ${brand.name}`}
        >
          {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
        </button>
      </div>

      {/* 2. SN Badge (25px × 26.2px) */}
      <div className="w-[45px] shrink-0 flex items-center justify-center">
        <div className="w-[25px] h-[26.2px] rounded-[5px] bg-[#F1F4F7] text-[#4D4D4D] font-bold text-xs flex items-center justify-center">
          {serialNumber}
        </div>
      </div>

      {/* 3. Logo Thumbnail (69px × 69px) */}
      <div className="w-[85px] shrink-0 flex items-center justify-center">
        <div className="w-[69px] h-[69px] rounded-[5px] bg-[#F1F4F7] border border-[#4D4D4D] overflow-hidden flex items-center justify-center p-1">
          {brand.logoUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={brand.logoUrl}
              alt={brand.name}
              className="w-full h-full object-contain"
            />
          ) : (
            <ImageIcon className="w-6 h-6 text-[#9CA3AF]" />
          )}
        </div>
      </div>

      {/* 4. Brand Name */}
      <div className="flex-1 min-w-[200px]">
        <h4 className="text-sm font-semibold text-[#4D4D4D] leading-tight">
          {brand.name}
        </h4>
        <div className="flex items-center gap-2 mt-1">
          <span className="text-[11px] text-[#9CA3AF] font-medium">
            {brand.displayId}
          </span>
          {brand.frontView && (
            <span className="inline-block text-[10px] font-semibold text-[#1877F2] bg-[#DBE5FF]/50 px-2 py-0.5 rounded-full">
              Front View
            </span>
          )}
        </div>
      </div>

      {/* 5. Total Product */}
      <div className="w-[120px] shrink-0 text-center">
        <span className="text-sm font-semibold text-[#4D4D4D]">
          {brand.totalProducts}
        </span>
      </div>

      {/* 6. Created Date */}
      <div className="w-[170px] shrink-0">
        <span className="text-xs font-medium text-[#4D4D4D]">
          {formatCreatedDate(brand.createdAt)}
        </span>
      </div>

      {/* 7. Status Toggle Switch (74.5px × 29.5px) */}
      <div className="w-[110px] shrink-0 flex items-center justify-center">
        <button
          type="button"
          onClick={() => onToggleStatus(brand.id)}
          className={`w-[74.5px] h-[29.5px] rounded-full bg-white border-[0.5px] border-[#4D4D4D] p-0.5 flex items-center transition-all duration-200 relative select-none cursor-pointer ${
            brand.isActive ? 'justify-end' : 'justify-start'
          }`}
          aria-label={`Toggle status for ${brand.name}`}
          title={brand.isActive ? 'Active (Click to Inactivate)' : 'Inactive (Click to Activate)'}
        >
          <div
            className={`w-[26px] h-[26px] rounded-full shadow-inner flex items-center justify-center transition-transform ${
              brand.isActive ? 'bg-[#25D366]' : 'bg-[#FF3300]'
            }`}
          />
          <span
            className={`absolute text-[10px] font-bold select-none ${
              brand.isActive ? 'left-2.5 text-[#25D366]' : 'right-2.5 text-[#FF3300]'
            }`}
          >
            {brand.isActive ? 'Active' : 'Off'}
          </span>
        </button>
      </div>

      {/* 8. Action Buttons (Delete, View, Edit) */}
      <div className="w-[120px] shrink-0 flex items-center justify-center gap-[10px]">
        {/* Delete */}
        <button
          type="button"
          onClick={() => onDelete(brand)}
          className="w-[30px] h-[30px] rounded-full bg-[#F1F4F7] hover:bg-red-50 text-[#4D4D4D] hover:text-red-600 flex items-center justify-center transition-colors cursor-pointer"
          title="Delete Brand"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>

        {/* View */}
        <button
          type="button"
          onClick={() => onView(brand)}
          className="w-[30px] h-[30px] rounded-full bg-[#F1F4F7] hover:bg-blue-50 text-[#4D4D4D] hover:text-[#1877F2] flex items-center justify-center transition-colors cursor-pointer"
          title="View Brand Details"
        >
          <Eye className="w-3.5 h-3.5" />
        </button>

        {/* Edit */}
        <button
          type="button"
          onClick={() => onEdit(brand)}
          className="w-[30px] h-[30px] rounded-full bg-[#F1F4F7] hover:bg-green-50 text-[#4D4D4D] hover:text-[#25D366] flex items-center justify-center transition-colors cursor-pointer"
          title="Edit Brand"
        >
          <Pencil className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
