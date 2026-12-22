'use client';

import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';
import { CategoryItem } from '../categories/types';

interface AttributeGeneralInfoCardProps {
  attributeSetName: string;
  onAttributeSetNameChange: (val: string) => void;
  attributeName: string;
  onAttributeNameChange: (val: string) => void;
  categoryId: string;
  onCategoryIdChange: (val: string) => void;
  categories: CategoryItem[];
  nameSuggestions: string[];
}

export const AttributeGeneralInfoCard: React.FC<AttributeGeneralInfoCardProps> = ({
  attributeSetName,
  onAttributeSetNameChange,
  attributeName,
  onAttributeNameChange,
  categoryId,
  onCategoryIdChange,
  categories,
  nameSuggestions,
}) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredSuggestions = nameSuggestions.filter((n) =>
    attributeName.trim()
      ? n.toLowerCase().includes(attributeName.toLowerCase().trim())
      : true
  );

  return (
    <div>
      <h3 className="text-base font-bold text-[#4D4D4D] mb-2 px-1">General Info</h3>
      <div className="bg-white border border-[#1877F2] rounded-[10px] p-6 space-y-5">
        {/* Row 1 — Two-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-[48px]">
          {/* 1. Attribute Set Name */}
          <div className="space-y-1">
            <label className="block text-sm font-semibold text-[#4D4D4D]">
              Attribute Set Name <span className="text-[#FF3300]">*</span>
            </label>
            <input
              type="text"
              value={attributeSetName}
              onChange={(e) => onAttributeSetNameChange(e.target.value)}
              placeholder="e.g. Shirt Size, Circuit Color, Shoe Size"
              className="w-full h-[50px] bg-[#F9FAFB] border-2 border-slate-200 rounded-[5px] px-4 text-sm text-[#4D4D4D] focus:outline-none focus:border-[#1877F2] transition-colors"
              required
            />
            <p className="text-[11px] text-[#9CA3AF] font-medium">Attribute Name</p>
          </div>

          {/* 2. Attribute Name (Creatable / Selectable) */}
          <div ref={dropdownRef} className="space-y-1 relative">
            <label className="block text-sm font-semibold text-[#4D4D4D]">
              Attribute Name <span className="text-[#FF3300]">*</span>
            </label>
            <div className="relative">
              <input
                type="text"
                value={attributeName}
                onChange={(e) => {
                  onAttributeNameChange(e.target.value);
                  setIsDropdownOpen(true);
                }}
                onFocus={() => setIsDropdownOpen(true)}
                placeholder="e.g. Size, Color, Voltage, Material"
                className="w-full h-[50px] bg-[#F9FAFB] border-2 border-slate-200 rounded-[5px] pl-4 pr-10 text-sm text-[#4D4D4D] focus:outline-none focus:border-[#1877F2] transition-colors"
                required
              />
              <button
                type="button"
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9CA3AF] hover:text-[#4D4D4D] cursor-pointer"
              >
                <ChevronDown className="w-5 h-5" />
              </button>
            </div>
            <p className="text-[11px] text-[#9CA3AF] font-medium">Attribute Name</p>

            {/* Dropdown Options */}
            {isDropdownOpen && (
              <div className="absolute top-[72px] left-0 w-full bg-white border border-slate-200 rounded-[5px] shadow-lg py-1 z-30 max-h-48 overflow-y-auto">
                {filteredSuggestions.map((name) => (
                  <button
                    key={name}
                    type="button"
                    onClick={() => {
                      onAttributeNameChange(name);
                      setIsDropdownOpen(false);
                    }}
                    className="w-full text-left px-4 py-2 text-xs sm:text-sm text-[#4D4D4D] hover:bg-blue-50 hover:text-[#1877F2] transition-colors cursor-pointer"
                  >
                    {name}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Row 2 — Full-Width Category Select */}
        <div className="space-y-1">
          <label className="block text-sm font-semibold text-[#4D4D4D]">
            Category (Select)
          </label>
          <div className="relative">
            <select
              value={categoryId}
              onChange={(e) => onCategoryIdChange(e.target.value)}
              className="w-full h-[50px] bg-[#F9FAFB] border-2 border-slate-200 rounded-[5px] px-4 text-sm text-[#4D4D4D] focus:outline-none focus:border-[#1877F2] transition-colors appearance-none cursor-pointer pr-10"
            >
              <option value="">All Categories (Global Attribute)</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
            <ChevronDown className="w-5 h-5 text-[#9CA3AF] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
          <p className="text-[11px] text-[#9CA3AF] font-medium">Meta Title</p>
        </div>
      </div>
    </div>
  );
};
