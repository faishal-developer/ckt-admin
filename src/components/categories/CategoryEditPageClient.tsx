'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { CategoryFormView } from '@/components/categories/CategoryFormView';
import { CategoryItem } from '@/components/categories/types';
import { INITIAL_MOCK_CATEGORIES } from '@/components/categories/mockCategories';

interface CategoryEditPageClientProps {
  id: string;
}

export default function CategoryEditPageClient({ id }: CategoryEditPageClientProps) {
  const router = useRouter();

  // Find initial category synchronously from mock catalog so SSR/prerender never bails out
  const [category, setCategory] = useState<CategoryItem | null>(() => {
    return INITIAL_MOCK_CATEGORIES.find((c) => c.id === id) || null;
  });

  useEffect(() => {
    let mounted = true;
    async function loadCategory() {
      try {
        const res = await fetch(`/api/admin/categories/${id}`);
        if (res.ok) {
          const data = await res.json();
          if (mounted && data.category) {
            setCategory(data.category);
          }
        }
      } catch (err) {
        console.warn('Could not refresh category from API, using cached state:', err);
      }
    }
    loadCategory();
    return () => {
      mounted = false;
    };
  }, [id]);

  if (!category) {
    return (
      <div className="w-full max-w-md mx-auto p-6 bg-white border border-red-200 rounded text-center space-y-4">
        <h3 className="text-lg font-bold text-red-600">Failed to Load Category</h3>
        <p className="text-sm text-gray-600">Category #{id} could not be found.</p>
        <button
          type="button"
          onClick={() => router.push('/products/categories')}
          className="px-4 py-2 bg-[#1877F2] text-white rounded text-sm font-medium hover:bg-[#166fe5]"
        >
          Return to Categories
        </button>
      </div>
    );
  }

  return <CategoryFormView initialCategory={category} />;
}
