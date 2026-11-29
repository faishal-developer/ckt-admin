'use client';

import React from 'react';
import { Check, Trash2, Eye, Pencil } from 'lucide-react';
import { TagItem } from './types';

interface TagTableRowProps {
  tag: TagItem;
  serialNumber: number;
  isSelected: boolean;
  onToggleSelect: (id: string) => void;
  onToggleStatus: (id: string) => void;
  onView: (tag: TagItem) => void;
  onEdit: (tag: TagItem) => void;
  onDelete: (tag: TagItem) => void;
}

const REFERENCE_NOW_MS = 1716508800000; // Benchmark for duration calculation

export const TagTableRow: React.FC<TagTableRowProps> = ({
  tag,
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
      className={`w-full min-h-[99px] mt-[10px] bg-white border rounded-[5px] px-4 py-3 flex items-center gap-4 transition-all hover:border-[#1877F2]/50 hover:shadow-xs ${
        isSelected ? 'border-[#1877F2] bg-blue-50/20' : 'border-[#E2E8F0]'
      }`}
    >
      {/* 1. Checkbox (24.5px × 25.7px) */}
      <div className="w-[30px] shrink-0 flex items-center">
        <button
          type="button"
          onClick={() => onToggleSelect(tag.id)}
          className={`w-[24.5px] h-[25.7px] rounded-[5px] border-[0.5px] border-[#4D4D4D] flex items-center justify-center transition-colors cursor-pointer ${
            isSelected ? 'bg-[#1877F2] text-white border-[#1877F2]' : 'bg-white'
          }`}
          aria-label={`Select ${tag.name}`}
        >
          {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
        </button>
      </div>

      {/* 2. SN Badge (25px × 26.2px) */}
      <div className="w-[50px] shrink-0 flex items-center justify-center">
        <div className="w-[25px] h-[26.2px] rounded-[5px] bg-[#F1F4F7] flex items-center justify-center text-xs font-bold text-[#4D4D4D]">
          {serialNumber}
        </div>
      </div>

      {/* 3. Tag Name */}
      <div className="flex-1 min-w-[220px] flex flex-col justify-center">
        <span className="text-sm font-semibold text-[#4D4D4D] line-clamp-1">
          {tag.name}
        </span>
        <div className="flex items-center gap-1.5 mt-0.5">
          <span className="text-[11px] font-mono text-[#1877F2] bg-blue-50 px-1.5 py-0.5 rounded">
            {tag.displayId}
          </span>
          {tag.keyword && (
            <span className="text-[11px] text-[#9CA3AF] truncate max-w-[200px]">
              {tag.keyword}
            </span>
          )}
        </div>
      </div>

      {/* 4. Total Product */}
      <div className="w-[140px] shrink-0 flex items-center justify-center">
        <span className="text-sm font-bold text-[#4D4D4D]">
          {tag.totalProducts}
        </span>
      </div>

      {/* 5. Created */}
      <div className="w-[180px] shrink-0 flex items-center text-xs text-[#4D4D4D] font-medium">
        <span>{formatCreatedDate(tag.createdAt)}</span>
      </div>

      {/* 6. Status Toggle Switch (74.5px × 29.5px) */}
      <div className="w-[120px] shrink-0 flex items-center justify-center">
        <button
          type="button"
          onClick={() => onToggleStatus(tag.id)}
          className="w-[74.5px] h-[29.5px] rounded-full bg-white border-[0.5px] border-[#4D4D4D] p-[1.5px] relative transition-colors cursor-pointer select-none focus:outline-none"
          title={`Click to ${tag.isActive ? 'Deactivate' : 'Activate'}`}
        >
          <div
            className={`w-[26px] h-[26px] rounded-full shadow-inner transition-transform duration-200 flex items-center justify-center ${
              tag.isActive
                ? 'translate-x-[44px] bg-[#25D366]'
                : 'translate-x-0 bg-[#FF3300]'
            }`}
          />
        </button>
      </div>

      {/* 7. Action Buttons (Three 30px × 30px circular buttons) */}
      <div className="w-[130px] shrink-0 flex items-center justify-center gap-[10px]">
        {/* Delete */}
        <button
          type="button"
          onClick={() => onDelete(tag)}
          className="w-[30px] h-[30px] rounded-full bg-[#F1F4F7] hover:bg-red-50 text-[#4D4D4D] hover:text-[#FF3300] flex items-center justify-center transition-colors cursor-pointer"
          title="Delete Tag"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>

        {/* View */}
        <button
          type="button"
          onClick={() => onView(tag)}
          className="w-[30px] h-[30px] rounded-full bg-[#F1F4F7] hover:bg-blue-50 text-[#4D4D4D] hover:text-[#1877F2] flex items-center justify-center transition-colors cursor-pointer"
          title="View Tag"
        >
          <Eye className="w-3.5 h-3.5" />
        </button>

        {/* Edit */}
        <button
          type="button"
          onClick={() => onEdit(tag)}
          className="w-[30px] h-[30px] rounded-full bg-[#F1F4F7] hover:bg-blue-50 text-[#4D4D4D] hover:text-[#1877F2] flex items-center justify-center transition-colors cursor-pointer"
          title="Edit Tag"
        >
          <Pencil className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
