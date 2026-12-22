'use client';

import React, { useState } from 'react';
import {
  Lock,
  Unlock,
  Trash2,
  Loader2,
  ChevronRight,
} from 'lucide-react';
import { CategoryItem, CategoryFormData, CategoryFormErrors } from './types';
import { CategoryParentSelector } from './CategoryParentSelector';
import { CategoryMediaUpload } from './CategoryMediaUpload';
import { CategorySettingsRow } from './CategorySettingsRow';

interface CategoryFormPanelProps {
  categoryToEdit: CategoryItem | null;
  parentForSubcategory: CategoryItem | null;
  allCategories: CategoryItem[];
  isSubmitting: boolean;
  onSubmit: (data: CategoryFormData) => Promise<void>;
  onCancel: () => void;
  onDeleteRequest: (category: CategoryItem) => void;
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export const CategoryFormPanel: React.FC<CategoryFormPanelProps> = ({
  categoryToEdit,
  parentForSubcategory,
  allCategories,
  isSubmitting,
  onSubmit,
  onCancel,
  onDeleteRequest,
}) => {
  const isEditMode = Boolean(categoryToEdit);

  // Form State initialized via lazy initializer
  const [formData, setFormData] = useState<CategoryFormData>(() => {
    if (categoryToEdit) {
      return {
        id: categoryToEdit.id,
        code: categoryToEdit.code,
        name: categoryToEdit.name,
        slug: categoryToEdit.slug,
        description: categoryToEdit.description || '',
        level: categoryToEdit.level,
        parentId: categoryToEdit.parentId,
        rootCategoryId: categoryToEdit.rootCategoryId || undefined,
        sortOrder: categoryToEdit.sortOrder ?? 0,
        status: categoryToEdit.status,
        isActive: categoryToEdit.isActive,
        isFeatured: categoryToEdit.isFeatured,
        frontView: categoryToEdit.frontView,
        metaTitle: categoryToEdit.metaTitle,
        metaDescription: categoryToEdit.metaDescription,
        metaKeywords: categoryToEdit.metaKeywords,
        logoUrl: categoryToEdit.logoUrl,
        imageUrl: categoryToEdit.imageUrl || categoryToEdit.logoUrl,
        bannerUrl: categoryToEdit.bannerUrl,
        coverImageUrl: categoryToEdit.coverImageUrl,
      };
    }

    const defaultParentId = parentForSubcategory ? parentForSubcategory.id : null;
    const defaultLevel = parentForSubcategory
      ? ((parentForSubcategory.level + 1) as 0 | 1 | 2)
      : 0;

    return {
      name: '',
      slug: '',
      description: '',
      level: defaultLevel,
      parentId: defaultParentId,
      rootCategoryId: parentForSubcategory?.rootCategoryId || undefined,
      sortOrder: 0,
      status: 'active',
      isActive: true,
      isFeatured: false,
      frontView: 'visible',
      metaTitle: '',
      metaDescription: '',
      metaKeywords: [],
      logoUrl: '',
      imageUrl: '',
      bannerUrl: '',
      coverImageUrl: '',
    };
  });

  const [isSlugLocked, setIsSlugLocked] = useState(isEditMode);
  const [errors, setErrors] = useState<CategoryFormErrors>({});

  // Cycle prevention: identify invalid parent IDs (self + all descendants)
  const invalidParentIds = new Set<string>();
  if (categoryToEdit) {
    invalidParentIds.add(categoryToEdit.id);
    const addDescendants = (parentId: string) => {
      const children = allCategories.filter((c) => c.parentId === parentId);
      for (const child of children) {
        invalidParentIds.add(child.id);
        addDescendants(child.id);
      }
    };
    addDescendants(categoryToEdit.id);
  }

  // Filter valid parent options (exclude invalid, and exclude level 2 nodes because max depth is 3)
  const validParentOptions = allCategories.filter(
    (c) => !invalidParentIds.has(c.id) && c.level < 2
  );

  const handleNameChange = (name: string) => {
    setFormData((prev) => {
      const nextSlug = isSlugLocked ? prev.slug : slugify(name);
      return {
        ...prev,
        name,
        slug: nextSlug,
      };
    });
    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
  };

  const validate = (): boolean => {
    const errs: CategoryFormErrors = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      errs.name = 'Category name must be at least 2 characters.';
    }
    const slugPattern = /^[a-z0-9-]+$/;
    if (!formData.slug.trim()) {
      errs.slug = 'Slug is required.';
    } else if (!slugPattern.test(formData.slug.trim())) {
      errs.slug = 'Slug must only contain lowercase alphanumeric characters and hyphens.';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    await onSubmit(formData);
  };

  // Breadcrumb Trail calculation
  const breadcrumbItems: string[] = ['Product', 'Category'];
  if (categoryToEdit) {
    if (categoryToEdit.ancestors?.length) {
      breadcrumbItems.push(...categoryToEdit.ancestors.map((a) => a.name));
    } else if (categoryToEdit.parentName) {
      breadcrumbItems.push(categoryToEdit.parentName);
    }
    breadcrumbItems.push(categoryToEdit.name);
  } else if (parentForSubcategory) {
    if (parentForSubcategory.ancestors?.length) {
      breadcrumbItems.push(...parentForSubcategory.ancestors.map((a) => a.name));
    }
    breadcrumbItems.push(parentForSubcategory.name, 'New Subcategory');
  }

  return (
    <div className="mt-5 bg-white border border-slate-200 rounded-[5px] p-5 sm:p-6 space-y-5 shadow-xs">
      {/* 1. Breadcrumb Trail */}
      <div className="flex items-center gap-1.5 text-xs text-gray-500 overflow-x-auto pb-1">
        {breadcrumbItems.map((item, idx) => (
          <React.Fragment key={`${item}-${idx}`}>
            {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-gray-400 shrink-0" />}
            <span
              className={`whitespace-nowrap font-medium ${
                idx === breadcrumbItems.length - 1
                  ? 'text-[#1877F2] font-semibold'
                  : 'text-gray-500 hover:text-gray-900'
              }`}
            >
              {item}
            </span>
          </React.Fragment>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* 2. Category Name & Slug */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-[#4D4D4D]">
              Category Name <span className="text-[#FF3300]">*</span>
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => handleNameChange(e.target.value)}
              placeholder="e.g. Sanitary Ware"
              className={`w-full h-[42px] px-3 rounded-[4px] border text-xs sm:text-sm text-[#4D4D4D] focus:outline-none focus:bg-white focus:border-[#1877F2] ${
                errors.name ? 'border-red-500 bg-red-50/20' : 'border-slate-300 bg-[#F9FAFB]'
              }`}
            />
            {errors.name && <p className="text-xs text-red-500">{errors.name}</p>}
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="block text-xs font-bold text-[#4D4D4D]">
                URL Slug <span className="text-[#FF3300]">*</span>
              </label>
              <button
                type="button"
                onClick={() => setIsSlugLocked((prev) => !prev)}
                className="text-[11px] text-[#1877F2] hover:underline flex items-center gap-1 cursor-pointer"
              >
                {isSlugLocked ? (
                  <>
                    <Lock className="w-3 h-3" />
                    <span>Locked</span>
                  </>
                ) : (
                  <>
                    <Unlock className="w-3 h-3" />
                    <span>Editing</span>
                  </>
                )}
              </button>
            </div>
            <input
              type="text"
              value={formData.slug}
              disabled={isSlugLocked}
              onChange={(e) =>
                setFormData((prev) => ({ ...prev, slug: slugify(e.target.value) }))
              }
              placeholder="sanitary-ware"
              className={`w-full h-[42px] px-3 rounded-[4px] border text-xs sm:text-sm text-[#4D4D4D] focus:outline-none focus:bg-white focus:border-[#1877F2] disabled:opacity-75 disabled:bg-gray-100 ${
                errors.slug ? 'border-red-500 bg-red-50/20' : 'border-slate-300 bg-[#F9FAFB]'
              }`}
            />
            <p className="text-[11px] text-gray-400 truncate">
              Live Preview: <span className="text-gray-600">/category/{formData.slug || 'slug'}</span>
            </p>
            {errors.slug && <p className="text-xs text-red-500">{errors.slug}</p>}
          </div>
        </div>

        {/* 3. Parent Category Selector */}
        <CategoryParentSelector
          parentId={formData.parentId}
          validParentOptions={validParentOptions}
          onChange={(newParentId) => {
            setFormData((prev) => {
              let lvl: 0 | 1 | 2 = 0;
              if (newParentId) {
                const parent = allCategories.find((c) => c.id === newParentId);
                if (parent) lvl = (parent.level + 1) as 0 | 1 | 2;
              }
              return { ...prev, parentId: newParentId, level: lvl };
            });
          }}
        />

        {/* 4. Category Thumbnail / Icon Upload */}
        <CategoryMediaUpload
          imageUrl={formData.imageUrl}
          onImageChange={(dataUrl) =>
            setFormData((prev) => ({ ...prev, imageUrl: dataUrl, logoUrl: dataUrl }))
          }
          onImageRemove={() =>
            setFormData((prev) => ({ ...prev, imageUrl: '', logoUrl: '' }))
          }
        />

        {/* 5. Description */}
        <div className="space-y-1.5">
          <label className="block text-xs font-bold text-[#4D4D4D]">
            Description / SEO Summary
          </label>
          <textarea
            rows={3}
            value={formData.description}
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                description: e.target.value,
                metaDescription: e.target.value,
              }))
            }
            placeholder="Brief overview of products included in this category..."
            className="w-full p-3 rounded-[4px] border border-slate-300 bg-[#F9FAFB] text-xs sm:text-sm text-[#4D4D4D] focus:outline-none focus:bg-white focus:border-[#1877F2] resize-none"
          />
        </div>

        {/* 6. Display Order (sortOrder) & Toggles Row */}
        <CategorySettingsRow
          sortOrder={formData.sortOrder}
          isActive={formData.isActive}
          isFeatured={formData.isFeatured}
          onSortOrderChange={(val) => setFormData((prev) => ({ ...prev, sortOrder: val }))}
          onToggleActive={() =>
            setFormData((prev) => ({
              ...prev,
              isActive: !prev.isActive,
              status: !prev.isActive ? 'active' : 'inactive',
            }))
          }
          onToggleFeatured={() =>
            setFormData((prev) => ({ ...prev, isFeatured: !prev.isFeatured }))
          }
        />

        {/* 7. Form Footer Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-gray-200">
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              type="submit"
              disabled={isSubmitting}
              className="h-[44px] px-6 rounded-[5px] bg-[#1877F2] hover:bg-[#166FE5] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer disabled:opacity-60 w-full sm:w-auto"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Saving...</span>
                </>
              ) : (
                <span>{isEditMode ? 'Update Category' : 'Save Category'}</span>
              )}
            </button>

            <button
              type="button"
              onClick={onCancel}
              disabled={isSubmitting}
              className="h-[44px] px-5 rounded-[5px] bg-[#E2E8F0] hover:bg-gray-300 text-[#4D4D4D] font-semibold text-sm transition-colors cursor-pointer w-full sm:w-auto"
            >
              Cancel / Reset
            </button>
          </div>

          {isEditMode && categoryToEdit && (
            <button
              type="button"
              onClick={() => onDeleteRequest(categoryToEdit)}
              disabled={isSubmitting}
              className="h-[44px] px-4 rounded-[5px] border border-red-300 text-[#FF3300] hover:bg-red-50 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer w-full sm:w-auto"
            >
              <Trash2 className="w-4 h-4" />
              <span>Delete Category</span>
            </button>
          )}
        </div>
      </form>
    </div>
  );
};
