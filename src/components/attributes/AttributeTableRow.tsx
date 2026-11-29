'use client';

import React from 'react';
import { Check, Trash2, Eye, Pencil } from 'lucide-react';
import { AttributeItem } from './types';

interface AttributeTableRowProps {
  attribute: AttributeItem;
  serialNumber: number;
  isSelected: boolean;
  onToggleSelect: (id: string) => void;
  onToggleStatus: (id: string) => void;
  onView: (attribute: AttributeItem) => void;
  onEdit: (attribute: AttributeItem) => void;
  onDelete: (attribute: AttributeItem) => void;
}

export const AttributeTableRow: React.FC<AttributeTableRowProps> = ({
  attribute,
  serialNumber,
  isSelected,
  onToggleSelect,
  onToggleStatus,
  onView,
  onEdit,
  onDelete,
}) => {
  const formattedValues = attribute.values.map((v) => v.value).join(', ');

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
          onClick={() => onToggleSelect(attribute.id)}
          className={`w-[24.5px] h-[25.7px] rounded-[5px] border-[0.5px] border-[#4D4D4D] flex items-center justify-center transition-colors cursor-pointer ${
            isSelected ? 'bg-[#1877F2] text-white border-[#1877F2]' : 'bg-white'
          }`}
          aria-label={`Select ${attribute.attributeSetName}`}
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

      {/* 3. Attribute Set */}
      <div className="w-[200px] shrink-0 flex flex-col justify-center">
        <span className="text-sm font-semibold text-[#4D4D4D] line-clamp-1">
          {attribute.attributeSetName}
        </span>
        <div className="flex items-center gap-1.5 mt-0.5">
          <span className="text-[11px] font-mono text-[#1877F2] bg-blue-50 px-1.5 py-0.5 rounded">
            {attribute.displayId}
          </span>
          {attribute.category && (
            <span className="text-[11px] text-[#9CA3AF] truncate max-w-[110px]">
              {attribute.category.name}
            </span>
          )}
        </div>
      </div>

      {/* 4. Attribute Name */}
      <div className="w-[160px] shrink-0 flex items-center">
        <span className="text-sm font-semibold text-[#4D4D4D]">
          {attribute.attributeName}
        </span>
      </div>

      {/* 5. Value (comma-separated list, gracefully truncated with title tooltip) */}
      <div className="flex-1 min-w-[240px] flex items-center pr-2" title={formattedValues}>
        <p className="text-xs sm:text-sm text-[#4D4D4D] line-clamp-2 leading-relaxed">
          {formattedValues || <span className="text-gray-400 italic">No values defined</span>}
        </p>
      </div>

      {/* 6. Status Toggle Switch (74.5px × 29.5px) */}
      <div className="w-[120px] shrink-0 flex items-center justify-center">
        <button
          type="button"
          onClick={() => onToggleStatus(attribute.id)}
          className="w-[74.5px] h-[29.5px] rounded-full bg-white border-[0.5px] border-[#4D4D4D] p-[1.5px] relative transition-colors cursor-pointer select-none focus:outline-none"
          title={`Click to ${attribute.isActive ? 'Deactivate' : 'Activate'}`}
        >
          <div
            className={`w-[26px] h-[26px] rounded-full shadow-inner transition-transform duration-200 flex items-center justify-center ${
              attribute.isActive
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
          onClick={() => onDelete(attribute)}
          className="w-[30px] h-[30px] rounded-full bg-[#F1F4F7] hover:bg-red-50 text-[#4D4D4D] hover:text-[#FF3300] flex items-center justify-center transition-colors cursor-pointer"
          title="Delete Attribute"
        >
          <Trash2 className="w-3.5 h-3.5" />
        </button>

        {/* View */}
        <button
          type="button"
          onClick={() => onView(attribute)}
          className="w-[30px] h-[30px] rounded-full bg-[#F1F4F7] hover:bg-blue-50 text-[#4D4D4D] hover:text-[#1877F2] flex items-center justify-center transition-colors cursor-pointer"
          title="View Attribute"
        >
          <Eye className="w-3.5 h-3.5" />
        </button>

        {/* Edit */}
        <button
          type="button"
          onClick={() => onEdit(attribute)}
          className="w-[30px] h-[30px] rounded-full bg-[#F1F4F7] hover:bg-blue-50 text-[#4D4D4D] hover:text-[#1877F2] flex items-center justify-center transition-colors cursor-pointer"
          title="Edit Attribute"
        >
          <Pencil className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
