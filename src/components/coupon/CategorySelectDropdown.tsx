'use client';

import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, X, Check } from 'lucide-react';
import { CategoryItem } from '../categories/types';

interface CategorySelectDropdownProps {
  label: string;
  placeholder?: string;
  helperText?: string;
  categories: CategoryItem[];
  selectedIds: string[];
  isExclusion?: boolean;
  onToggleCategory: (catId: string) => void;
}

export const CategorySelectDropdown: React.FC<CategorySelectDropdownProps> = ({
  label,
  placeholder = 'Select Category / Sub-Category',
  helperText,
  categories,
  selectedIds,
  isExclusion = false,
  onToggleCategory,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getCategoryLabel = (id: string) => {
    const found = categories.find((c) => c.id === id);
    if (!found) return id;
    return found.level === 0 ? found.name : `${found.parentName || 'Parent'} > ${found.name}`;
  };

  return (
    <div className="space-y-2" ref={dropdownRef}>
      <label className="block text-sm font-semibold text-[#4D4D4D]">{label}</label>
      <div className="relative">
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="w-full h-[50px] rounded-[5px] bg-white border border-[#9CA3AF] px-4 flex items-center justify-between text-sm text-[#4D4D4D] focus:outline-none focus:ring-1 focus:ring-[#1877F2]"
        >
          <span className={selectedIds.length > 0 ? 'text-[#4D4D4D] font-medium' : 'text-[#9CA3AF]'}>
            {selectedIds.length > 0
              ? `${selectedIds.length} categories ${isExclusion ? 'excluded' : 'selected'}`
              : placeholder}
          </span>
          <ChevronDown className="w-4 h-4 text-[#9CA3AF]" />
        </button>

        {isOpen && (
          <div className="absolute z-20 left-0 right-0 mt-1 max-h-60 overflow-y-auto bg-white border border-[#9CA3AF] rounded-[5px] shadow-lg p-2 space-y-1">
            {categories.map((cat) => {
              const isChecked = selectedIds.includes(cat.id);
              return (
                <div
                  key={cat.id}
                  onClick={() => onToggleCategory(cat.id)}
                  className={`p-2 rounded flex items-center justify-between cursor-pointer hover:bg-gray-50 transition-colors text-xs ${
                    cat.level === 0
                      ? 'font-bold text-gray-800'
                      : cat.level === 1
                      ? 'font-medium text-gray-700 pl-6'
                      : 'text-gray-600 pl-10'
                  }`}
                >
                  <span>
                    {cat.level > 0 ? '↳ ' : ''}
                    {cat.name} ({cat.code})
                  </span>
                  {isChecked && (
                    <Check
                      className={`w-4 h-4 ${isExclusion ? 'text-[#FF3300]' : 'text-[#1877F2]'}`}
                    />
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {selectedIds.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 pt-1">
          {selectedIds.map((id) => (
            <span
              key={id}
              className={`inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full font-medium ${
                isExclusion
                  ? 'bg-red-50 text-red-600 border border-red-200'
                  : 'bg-[#EBF3FE] text-[#1877F2] border border-[#AFD8F0]'
              }`}
            >
              <span>{getCategoryLabel(id)}</span>
              <button
                type="button"
                onClick={() => onToggleCategory(id)}
                className="text-gray-400 hover:text-red-700 rounded-full"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </span>
          ))}
        </div>
      )}

      {helperText && <p className="text-xs text-[#9CA3AF]">{helperText}</p>}
    </div>
  );
};
