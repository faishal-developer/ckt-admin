'use client';

import React, { useState, useEffect } from 'react';
import { CouponFormData, CouponFormErrors } from './types';
import { INITIAL_MOCK_CATEGORIES } from '../categories/mockCategories';
import { CategoryItem } from '../categories/types';
import { ProductSelectSearchInput, SearchProductItem } from './ProductSelectSearchInput';
import { CategorySelectDropdown } from './CategorySelectDropdown';

interface CouponProductControlSectionProps {
  formData: CouponFormData;
  errors: CouponFormErrors;
  onChange: <K extends keyof CouponFormData>(field: K, value: CouponFormData[K]) => void;
}

export const CouponProductControlSection: React.FC<CouponProductControlSectionProps> = ({
  formData,
  errors,
  onChange,
}) => {
  const [categories, setCategories] = useState<CategoryItem[]>(INITIAL_MOCK_CATEGORIES);
  const [productDetailsCache, setProductDetailsCache] = useState<Record<string, SearchProductItem>>({
    'prod-2026': {
      id: 'prod-2026',
      code: '#P2026',
      title: 'Arduino UNO R3 DIP Development Board',
      sku: 'cpbd-uno-r3-dip',
      thumbnailUrl: '/images/products/uno.png',
    },
    'prod-2027': {
      id: 'prod-2027',
      code: '#P2027',
      title: 'ESP32-WROOM-32D Dual-Core Wi-Fi & Bluetooth Module',
      sku: 'cpbdesp32wroom32d',
      thumbnailUrl: '/images/products/esp32.png',
    },
  });

  useEffect(() => {
    let mounted = true;
    async function loadCats() {
      try {
        const res = await fetch('/api/admin/categories');
        if (res.ok) {
          const data = await res.json();
          if (mounted && data.categories?.length > 0) {
            setCategories(data.categories);
          }
        }
      } catch (err) {
        console.warn('Using fallback categories:', err);
      }
    }
    loadCats();
    return () => {
      mounted = false;
    };
  }, []);

  const handleCacheProducts = (items: SearchProductItem[]) => {
    setProductDetailsCache((prev) => {
      const next = { ...prev };
      items.forEach((it) => {
        next[it.id] = it;
      });
      return next;
    });
  };

  // Toggle Included Product
  const handleToggleIncProduct = (id: string) => {
    const current = formData.includedProductIds;
    if (current.includes(id)) {
      onChange('includedProductIds', current.filter((p) => p !== id));
    } else {
      onChange('includedProductIds', [...current, id]);
      onChange('excludedProductIds', formData.excludedProductIds.filter((p) => p !== id));
    }
  };

  // Toggle Excluded Product
  const handleToggleExcProduct = (id: string) => {
    const current = formData.excludedProductIds;
    if (current.includes(id)) {
      onChange('excludedProductIds', current.filter((p) => p !== id));
    } else {
      onChange('excludedProductIds', [...current, id]);
      onChange('includedProductIds', formData.includedProductIds.filter((p) => p !== id));
    }
  };

  // Toggle Included Category
  const handleToggleIncCategory = (catId: string) => {
    const current = formData.includedCategoryIds;
    if (current.includes(catId)) {
      onChange('includedCategoryIds', current.filter((c) => c !== catId));
    } else {
      onChange('includedCategoryIds', [...current, catId]);
      onChange('excludedCategoryIds', formData.excludedCategoryIds.filter((c) => c !== catId));
    }
  };

  // Toggle Excluded Category
  const handleToggleExcCategory = (catId: string) => {
    const current = formData.excludedCategoryIds;
    if (current.includes(catId)) {
      onChange('excludedCategoryIds', current.filter((c) => c !== catId));
    } else {
      onChange('excludedCategoryIds', [...current, catId]);
      onChange('includedCategoryIds', formData.includedCategoryIds.filter((c) => c !== catId));
    }
  };

  return (
    <div className="space-y-6">
      {/* Section Header with Thick 5px Solid Divider */}
      <div>
        <h3 className="text-lg font-bold text-[#4D4D4D] mb-2">Product Control</h3>
        <div className="w-full border-t-[5px] border-[#9CA3AF]" />
      </div>

      {errors.productControl && (
        <div className="p-2.5 bg-red-50 border border-red-200 text-red-700 rounded text-xs font-medium">
          {errors.productControl}
        </div>
      )}

      {/* Sub-block A: Inclusion Rules */}
      <div className="space-y-5">
        <ProductSelectSearchInput
          label="Products (Only):"
          placeholder="Search by Name / SKU / ID"
          helperText="Apply only to these selected products (if not set, apply to all products)"
          selectedIds={formData.includedProductIds}
          productDetailsCache={productDetailsCache}
          onToggleProduct={handleToggleIncProduct}
          onCacheProducts={handleCacheProducts}
        />

        <CategorySelectDropdown
          label="or, Categories (Only)"
          placeholder="Select Category / Sub-Category"
          helperText="Or apply to these categories (if not set, apply to all)"
          categories={categories}
          selectedIds={formData.includedCategoryIds}
          isExclusion={false}
          onToggleCategory={handleToggleIncCategory}
        />
      </div>

      {/* 5px Solid Divider */}
      <div className="w-full border-t-[5px] border-[#9CA3AF] my-6" />

      {/* Sub-block B: Exclusion Rules */}
      <div className="space-y-5">
        <ProductSelectSearchInput
          label="Products (Exclude):"
          placeholder="Search by Name / SKU / ID"
          helperText="Exclude these products from coupon"
          selectedIds={formData.excludedProductIds}
          productDetailsCache={productDetailsCache}
          onToggleProduct={handleToggleExcProduct}
          onCacheProducts={handleCacheProducts}
        />

        <CategorySelectDropdown
          label="or, Categories:"
          placeholder="Select Category / Sub-Category"
          helperText="Or exclude categories"
          categories={categories}
          selectedIds={formData.excludedCategoryIds}
          isExclusion={true}
          onToggleCategory={handleToggleExcCategory}
        />
      </div>

      {/* Bottom 5px Solid Divider */}
      <div className="w-full border-t-[5px] border-[#9CA3AF] my-6" />
    </div>
  );
};
