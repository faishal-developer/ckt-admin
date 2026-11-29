'use client';

import React, { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { CategoryFormView } from '@/components/categories/CategoryFormView';
import { CategoryLevel } from '@/components/categories/types';
import { Loader2 } from 'lucide-react';

function CategoryNewPageInner() {
  const searchParams = useSearchParams();
  const levelParam = searchParams.get('level');
  const parentId = searchParams.get('parentId') || undefined;
  const rootId = searchParams.get('rootCategoryId') || undefined;

  const initialLevel =
    levelParam !== null && levelParam !== undefined
      ? (parseInt(levelParam, 10) as CategoryLevel)
      : undefined;

  return (
    <CategoryFormView
      initialLevel={initialLevel}
      initialParentId={parentId}
      initialRootId={rootId}
    />
  );
}

export default function CategoryNewPage() {
  return (
    <Suspense
      fallback={
        <div className="py-20 flex flex-col items-center justify-center gap-3">
          <Loader2 className="w-8 h-8 animate-spin text-[#1877F2]" />
          <p className="text-sm text-gray-500">Loading category form...</p>
        </div>
      }
    >
      <CategoryNewPageInner />
    </Suspense>
  );
}
