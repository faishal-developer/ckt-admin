'use client';

import React, { useState } from 'react';
import { X, ChevronRight } from 'lucide-react';
import { CategoryLevel, CategoryFormData, CategoryFormErrors, CategoryItem } from './types';

interface CategoryHierarchyCardProps {
  formData: CategoryFormData;
  errors: CategoryFormErrors;
  allCategories: CategoryItem[];
  editingId?: string;
  onFieldChange: <K extends keyof CategoryFormData>(field: K, value: CategoryFormData[K]) => void;
}

export const CategoryHierarchyCard: React.FC<CategoryHierarchyCardProps> = ({
  formData,
  errors,
  allCategories,
  editingId,
  onFieldChange,
}) => {
  const [tagInput, setTagInput] = useState('');

  // Available Level 0 (Roots)
  const rootCategories = allCategories.filter(
    (c) => c.level === 0 && c.id !== editingId
  );

  // Available Level 1 (Subcategories) for selected Root
  const subCategories = allCategories.filter((c) => {
    if (c.level !== 1 || c.id === editingId) return false;
    if (formData.level === 2 && formData.rootCategoryId) {
      return c.parentId === formData.rootCategoryId;
    }
    return true;
  });

  // Calculate live path breadcrumbs
  const selectedRoot = allCategories.find((c) => c.id === (formData.level === 1 ? formData.parentId : formData.rootCategoryId));
  const selectedSub = allCategories.find((c) => c.id === formData.parentId);

  const renderHierarchyPath = () => {
    const currentName = formData.name.trim() || 'Untitled Category';
    if (formData.level === 0) {
      return (
        <div className="flex items-center text-xs font-medium text-[#1877F2] bg-[#EBF3FE] px-3 py-1.5 rounded-md border border-[#AFD8F0]">
          <span className="font-semibold text-gray-700 mr-2">Hierarchy Path:</span>
          <span>{currentName}</span>
          <span className="ml-1 text-gray-500 font-normal">(Root Level)</span>
        </div>
      );
    }
    if (formData.level === 1) {
      return (
        <div className="flex items-center flex-wrap gap-1 text-xs font-medium text-[#1877F2] bg-[#EBF3FE] px-3 py-1.5 rounded-md border border-[#AFD8F0]">
          <span className="font-semibold text-gray-700 mr-1">Hierarchy Path:</span>
          <span className="text-gray-800">{selectedRoot ? selectedRoot.name : '(Select Root Category)'}</span>
          <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
          <span className="font-bold text-[#1877F2]">{currentName}</span>
        </div>
      );
    }
    return (
      <div className="flex items-center flex-wrap gap-1 text-xs font-medium text-[#1877F2] bg-[#EBF3FE] px-3 py-1.5 rounded-md border border-[#AFD8F0]">
        <span className="font-semibold text-gray-700 mr-1">Hierarchy Path:</span>
        <span className="text-gray-800">{selectedRoot ? selectedRoot.name : '(Select Root Category)'}</span>
        <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
        <span className="text-gray-800">{selectedSub ? selectedSub.name : '(Select Sub Category)'}</span>
        <ChevronRight className="w-3.5 h-3.5 text-gray-400" />
        <span className="font-bold text-[#1877F2]">{currentName}</span>
      </div>
    );
  };

  const handleNameChange = (val: string) => {
    onFieldChange('name', val);
    // Auto generate slug if slug hasn't been heavily customized
    const autoSlug = val
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/[\s_-]+/g, '-')
      .replace(/^-+|-+$/g, '');
    onFieldChange('slug', autoSlug);
  };

  const handleTypeChange = (lvl: CategoryLevel) => {
    onFieldChange('level', lvl);
    if (lvl === 0) {
      onFieldChange('parentId', null);
      onFieldChange('rootCategoryId', '');
    } else if (lvl === 1) {
      onFieldChange('rootCategoryId', '');
      if (rootCategories.length > 0 && !formData.parentId) {
        onFieldChange('parentId', rootCategories[0].id);
      }
    } else if (lvl === 2) {
      const defaultRoot = formData.rootCategoryId || (rootCategories[0] ? rootCategories[0].id : '');
      onFieldChange('rootCategoryId', defaultRoot);
      const possibleSubs = allCategories.filter((c) => c.level === 1 && c.parentId === defaultRoot);
      onFieldChange('parentId', possibleSubs[0] ? possibleSubs[0].id : null);
    }
  };

  const handleRootCategoryChange = (rootId: string) => {
    onFieldChange('rootCategoryId', rootId);
    if (formData.level === 1) {
      onFieldChange('parentId', rootId);
    } else if (formData.level === 2) {
      const availableSubs = allCategories.filter((c) => c.level === 1 && c.parentId === rootId);
      onFieldChange('parentId', availableSubs[0] ? availableSubs[0].id : null);
    }
  };

  const handleAddKeyword = (val: string) => {
    const trimmed = val.trim();
    if (!trimmed) return;
    if (!formData.metaKeywords.includes(trimmed)) {
      onFieldChange('metaKeywords', [...formData.metaKeywords, trimmed]);
    }
    setTagInput('');
  };

  const handleRemoveKeyword = (indexToRemove: number) => {
    onFieldChange(
      'metaKeywords',
      formData.metaKeywords.filter((_, idx) => idx !== indexToRemove)
    );
  };

  return (
    <div className="bg-white border border-[#1877F2] rounded-[10px] p-5 sm:p-6 space-y-5 shadow-sm">
      {/* Row 1: Name & Type Dropdown */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Category Name */}
        <div className="space-y-1.5">
          <label className="block text-sm font-semibold text-[#4D4D4D]">
            Category Name <span className="text-[#FF3300] font-bold">*</span>
          </label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => handleNameChange(e.target.value)}
            placeholder="e.g. Arduino Ecosystem"
            className={`w-full h-[50px] rounded-[5px] bg-[#F9FAFB] border px-3.5 text-sm text-[#4D4D4D] focus:outline-none focus:ring-1 focus:ring-[#1877F2] ${
              errors.name ? 'border-[#FF3300]' : 'border-slate-200'
            }`}
          />
          <div className="flex items-center justify-between text-xs text-[#9CA3AF]">
            <span>Set the schema name, as seen on the site.</span>
            {formData.slug && (
              <span className="text-gray-500 font-mono text-[11px]">
                slug: <strong className="text-[#1877F2] font-normal">{formData.slug}</strong>
              </span>
            )}
          </div>
          {errors.name && <p className="text-xs text-[#FF3300]">{errors.name}</p>}
        </div>

        {/* Category Type */}
        <div className="space-y-1.5">
          <label className="block text-sm font-semibold text-[#4D4D4D]">
            Category Type <span className="text-[#F15A24] font-bold">*</span>
          </label>
          <select
            value={formData.level}
            onChange={(e) => handleTypeChange(Number(e.target.value) as CategoryLevel)}
            className="w-full h-[50px] rounded-[5px] bg-[#F9FAFB] border border-slate-200 px-3.5 text-sm text-[#4D4D4D] focus:outline-none focus:ring-1 focus:ring-[#1877F2]"
          >
            <option value={0}>Category (Root Level 0)</option>
            <option value={1}>Sub Category (Level 1)</option>
            <option value={2}>Sub-Sub Category (Level 2)</option>
          </select>
          <p className="text-xs text-[#9CA3AF]">
            Select hierarchy level (Category &gt; Sub Category &gt; Sub-Sub Category).
          </p>
        </div>
      </div>

      {/* Row 1B: Cascading Parent Selectors & Breadcrumb */}
      {formData.level !== 0 && (
        <div className="space-y-3 pt-2 pb-1 border-t border-gray-100">
          {formData.level === 1 && (
            <div className="space-y-1.5">
              <label className="block text-sm font-semibold text-[#4D4D4D]">
                Parent Category <span className="text-[#FF3300] font-bold">*</span>
              </label>
              <select
                value={formData.parentId || ''}
                onChange={(e) => onFieldChange('parentId', e.target.value)}
                className={`w-full h-[50px] rounded-[5px] bg-[#F9FAFB] border px-3.5 text-sm text-[#4D4D4D] focus:outline-none focus:ring-1 focus:ring-[#1877F2] ${
                  errors.parentId ? 'border-[#FF3300]' : 'border-slate-200'
                }`}
              >
                <option value="">-- Choose Parent Root Category --</option>
                {rootCategories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} ({c.code})
                  </option>
                ))}
              </select>
              {errors.parentId && <p className="text-xs text-[#FF3300]">{errors.parentId}</p>}
            </div>
          )}

          {formData.level === 2 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Parent Root */}
              <div className="space-y-1.5">
                <label className="block text-sm font-semibold text-[#4D4D4D]">
                  Parent Root Category <span className="text-[#FF3300] font-bold">*</span>
                </label>
                <select
                  value={formData.rootCategoryId || ''}
                  onChange={(e) => handleRootCategoryChange(e.target.value)}
                  className={`w-full h-[50px] rounded-[5px] bg-[#F9FAFB] border px-3.5 text-sm text-[#4D4D4D] focus:outline-none focus:ring-1 focus:ring-[#1877F2] ${
                    errors.rootCategoryId ? 'border-[#FF3300]' : 'border-slate-200'
                  }`}
                >
                  <option value="">-- Select Root Category --</option>
                  {rootCategories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name} ({c.code})
                    </option>
                  ))}
                </select>
              </div>

              {/* Parent Sub Category */}
              <div className="space-y-1.5">
                <label className="block text-sm font-semibold text-[#4D4D4D]">
                  Parent Sub Category <span className="text-[#FF3300] font-bold">*</span>
                </label>
                <select
                  value={formData.parentId || ''}
                  onChange={(e) => onFieldChange('parentId', e.target.value)}
                  disabled={!formData.rootCategoryId}
                  className={`w-full h-[50px] rounded-[5px] bg-[#F9FAFB] border px-3.5 text-sm text-[#4D4D4D] focus:outline-none focus:ring-1 focus:ring-[#1877F2] ${
                    errors.parentId ? 'border-[#FF3300]' : 'border-slate-200'
                  } ${!formData.rootCategoryId ? 'opacity-60 cursor-not-allowed' : ''}`}
                >
                  <option value="">-- Select Sub Category --</option>
                  {subCategories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name} ({c.code})
                    </option>
                  ))}
                </select>
                {errors.parentId && <p className="text-xs text-[#FF3300]">{errors.parentId}</p>}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Live Breadcrumb Path Preview */}
      <div className="pt-1">
        {renderHierarchyPath()}
      </div>

      {/* Row 2: Meta Title */}
      <div className="space-y-1.5">
        <label className="block text-sm font-semibold text-[#4D4D4D]">
          Meta Title
        </label>
        <input
          type="text"
          value={formData.metaTitle}
          maxLength={100}
          onChange={(e) => onFieldChange('metaTitle', e.target.value)}
          placeholder="Recommended 50-60 characters for SEO"
          className="w-full h-[50px] rounded-[5px] bg-[#F9FAFB] border border-slate-200 px-3.5 text-sm text-[#4D4D4D] focus:outline-none focus:ring-1 focus:ring-[#1877F2]"
        />
        <div className="flex items-center justify-between text-xs">
          <span className="text-[#9CA3AF]">Set the meta title for SEO optimization.</span>
          <span
            className={`font-medium ${
              formData.metaTitle.length > 60 ? 'text-amber-600 font-bold' : 'text-[#9CA3AF]'
            }`}
          >
            {formData.metaTitle.length} / 60
          </span>
        </div>
      </div>

      {/* Row 3: Meta Description */}
      <div className="space-y-1.5">
        <label className="block text-sm font-semibold text-[#4D4D4D]">
          Meta Description
        </label>
        <textarea
          rows={3}
          value={formData.metaDescription}
          maxLength={250}
          onChange={(e) => onFieldChange('metaDescription', e.target.value)}
          placeholder="Write a clear, concise meta description to appear in search engine snippets..."
          className="w-full min-h-[80px] rounded-[5px] bg-[#F9FAFB] border border-slate-200 p-3 text-sm text-[#4D4D4D] focus:outline-none focus:ring-1 focus:ring-[#1877F2] resize-y"
        />
        <div className="flex items-center justify-between text-xs">
          <span className="text-[#9CA3AF]">Set a meta tag description to boost search rankings.</span>
          <span
            className={`font-medium ${
              formData.metaDescription.length > 160 ? 'text-amber-600 font-bold' : 'text-[#9CA3AF]'
            }`}
          >
            {formData.metaDescription.length} / 160
          </span>
        </div>
      </div>

      {/* Row 4: Meta Keywords */}
      <div className="space-y-1.5">
        <label className="block text-sm font-semibold text-[#4D4D4D]">
          Meta Keyword
        </label>
        <div className="min-h-[50px] rounded-[5px] bg-[#F9FAFB] border border-slate-200 p-2 flex flex-wrap items-center gap-2 focus-within:ring-1 focus-within:ring-[#1877F2]">
          {formData.metaKeywords.map((kw, idx) => (
            <span
              key={`${kw}-${idx}`}
              className="inline-flex items-center gap-1.5 bg-slate-200 text-[#4D4D4D] text-xs px-2.5 py-1 rounded-full font-medium"
            >
              {kw}
              <button
                type="button"
                onClick={() => handleRemoveKeyword(idx)}
                className="text-gray-500 hover:text-red-500 rounded-full focus:outline-none"
              >
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
          <input
            type="text"
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ',') {
                e.preventDefault();
                handleAddKeyword(tagInput);
              }
            }}
            onBlur={() => {
              if (tagInput.trim()) handleAddKeyword(tagInput);
            }}
            placeholder={formData.metaKeywords.length === 0 ? 'Type keyword and press Enter...' : 'Add keyword...'}
            className="flex-1 min-w-[140px] bg-transparent text-sm text-[#4D4D4D] focus:outline-none px-1"
          />
        </div>
        <p className="text-xs text-[#9CA3AF]">
          Set keywords for SEO tags. Press Enter or comma to add.
        </p>
      </div>
    </div>
  );
};
