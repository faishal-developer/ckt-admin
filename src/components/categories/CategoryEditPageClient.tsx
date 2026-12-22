'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { CategoryFormView } from '@/components/categories/CategoryFormView';
import { CategoryItem } from '@/components/categories/types';
import { CategoryAdminService } from '@/services/categoryAdminService';

interface CategoryEditPageClientProps {
  id: string;
}

export default function CategoryEditPageClient({ id }: CategoryEditPageClientProps) {
  const router = useRouter();

  const [category] = useState<CategoryItem | null>(() => {
    return CategoryAdminService.getCategoryById(id);
  });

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
