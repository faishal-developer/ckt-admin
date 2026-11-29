'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  CategoryFormData,
  CategoryFormErrors,
  CategoryItem,
  CategoryLevel,
  CategoryStatus,
  CategoryFrontView,
} from './types';
import { CategoryHeaderBar } from './CategoryHeaderBar';
import { CategoryStatusToggles } from './CategoryStatusToggles';
import { CategoryHierarchyCard } from './CategoryHierarchyCard';
import { CategoryMediaCard } from './CategoryMediaCard';
import { CategoryFormFooter } from './CategoryFormFooter';

interface CategoryFormViewProps {
  initialCategory?: CategoryItem | null;
  initialLevel?: CategoryLevel;
  initialParentId?: string;
  initialRootId?: string;
  allCategories?: CategoryItem[];
}

export const CategoryFormView: React.FC<CategoryFormViewProps> = ({
  initialCategory,
  initialLevel,
  initialParentId,
  initialRootId,
  allCategories: initialCategoryList = [],
}) => {
  const router = useRouter();
  const isEditMode = Boolean(initialCategory?.id);

  const [categories, setCategories] = useState<CategoryItem[]>(initialCategoryList);
  const [nextCode, setNextCode] = useState<string>(initialCategory?.code || '#CAT-001');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<CategoryFormErrors>({});
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Form State
  const [formData, setFormData] = useState<CategoryFormData>(() => {
    if (initialCategory) {
      return {
        code: initialCategory.code,
        name: initialCategory.name,
        slug: initialCategory.slug,
        level: initialCategory.level,
        parentId: initialCategory.parentId,
        rootCategoryId: initialCategory.rootCategoryId || '',
        status: initialCategory.status,
        frontView: initialCategory.frontView,
        metaTitle: initialCategory.metaTitle || '',
        metaDescription: initialCategory.metaDescription || '',
        metaKeywords: initialCategory.metaKeywords || [],
        logoUrl: initialCategory.logoUrl || '',
        bannerUrl: initialCategory.bannerUrl || '',
        coverImageUrl: initialCategory.coverImageUrl || '',
        sortOrder: initialCategory.sortOrder ?? 0,
        isActive: initialCategory.isActive ?? true,
        isFeatured: initialCategory.isFeatured ?? false,
      };
    }

    const startLevel = initialLevel !== undefined ? initialLevel : 0;
    return {
      code: '',
      name: '',
      slug: '',
      level: startLevel,
      parentId: initialParentId || null,
      rootCategoryId: initialRootId || '',
      status: 'active',
      isActive: true,
      isFeatured: false,
      sortOrder: 0,
      frontView: 'visible',
      metaTitle: '',
      metaDescription: '',
      metaKeywords: [],
      logoUrl: '',
      bannerUrl: '',
      coverImageUrl: '',
    };
  });

  // Fetch all categories and next-id if not loaded
  useEffect(() => {
    let mounted = true;
    async function loadInitialData() {
      try {
        if (categories.length === 0) {
          const res = await fetch('/api/admin/categories');
          if (res.ok) {
            const data = await res.json();
            if (mounted && data.categories) {
              setCategories(data.categories);
            }
          }
        }

        if (!isEditMode) {
          const idRes = await fetch('/api/admin/categories/next-id');
          if (idRes.ok) {
            const idData = await idRes.json();
            if (mounted && idData.nextCode) {
              setNextCode(idData.nextCode);
            }
          }
        }
      } catch (err) {
        console.warn('Using client-side fallback categories:', err);
      }
    }

    loadInitialData();
    return () => {
      mounted = false;
    };
  }, [categories.length, isEditMode]);

  const handleFieldChange = <K extends keyof CategoryFormData>(
    field: K,
    value: CategoryFormData[K]
  ) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
    // Clear validation error when field is updated
    if (errors[field as keyof CategoryFormErrors]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field as keyof CategoryFormErrors];
        return next;
      });
    }
  };

  const validate = (): boolean => {
    const errs: CategoryFormErrors = {};

    if (!formData.name.trim()) {
      errs.name = 'Category name is required.';
    }

    if (formData.level === 1) {
      if (!formData.parentId) {
        errs.parentId = 'Parent category is required for a Sub Category.';
      }
    } else if (formData.level === 2) {
      if (!formData.rootCategoryId) {
        errs.rootCategoryId = 'Parent root category is required.';
      }
      if (!formData.parentId) {
        errs.parentId = 'Parent sub category is required for a Sub-Sub Category.';
      }
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setSuccessMessage(null);

    try {
      const endpoint = isEditMode
        ? `/api/admin/categories/${initialCategory?.id}`
        : '/api/admin/categories';
      const method = isEditMode ? 'PATCH' : 'POST';

      const payload = {
        ...formData,
        code: isEditMode ? formData.code : nextCode,
      };

      const res = await fetch(endpoint, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.message || 'Failed to save category');
      }

      setSuccessMessage(
        isEditMode
          ? 'Category updated successfully!'
          : 'New category created successfully!'
      );

      setTimeout(() => {
        router.push('/products/categories');
        router.refresh();
      }, 700);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'An error occurred while saving.';
      setErrors((prev) => ({ ...prev, general: msg }));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-[910px] mx-auto bg-[#F9FAFB] border-2 border-[#E2E8F0] rounded-[4px] p-4 sm:p-6 space-y-6 shadow-sm">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Header Bar */}
        <CategoryHeaderBar
          isEditMode={isEditMode}
          categoryCode={isEditMode ? initialCategory?.code || '' : nextCode}
        />

        {/* Success Alert */}
        {successMessage && (
          <div className="p-3 bg-green-50 border border-green-200 text-green-700 rounded-md text-sm font-medium text-center">
            {successMessage}
          </div>
        )}

        {/* General Error Alert */}
        {errors.general && (
          <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-md text-sm font-medium text-center">
            {errors.general}
          </div>
        )}

        {/* Section 1 Header & Global Status Toggles */}
        <CategoryStatusToggles
          status={formData.status}
          frontView={formData.frontView}
          onStatusChange={(status: CategoryStatus) => handleFieldChange('status', status)}
          onFrontViewChange={(frontView: CategoryFrontView) => handleFieldChange('frontView', frontView)}
        />

        {/* Card 1: Hierarchy, Schema & SEO */}
        <CategoryHierarchyCard
          formData={formData}
          errors={errors}
          allCategories={categories}
          editingId={initialCategory?.id}
          onFieldChange={handleFieldChange}
        />

        {/* Card 2: 3-Slot Media Uploads */}
        <CategoryMediaCard
          formData={formData}
          onFieldChange={handleFieldChange}
        />

        {/* Footer Divider & Buttons */}
        <CategoryFormFooter
          isEditMode={isEditMode}
          isSubmitting={isSubmitting}
          onCancel={() => router.push('/products/categories')}
        />
      </form>
    </div>
  );
};
