import React from 'react';
import { AdminShell } from '@/components/layout/AdminShell';
import { CategoryManagementPage } from '@/components/categories/CategoryManagementPage';
import { INITIAL_MOCK_CATEGORIES } from '@/components/categories/mockCategories';

export const metadata = {
  title: 'Edit Category | CKT Admin',
  description: 'Update category details, 3-tier hierarchy, and media assets.',
};

export function generateStaticParams() {
  return INITIAL_MOCK_CATEGORIES.map((c) => ({ id: c.id }));
}

interface CategoryEditPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function CategoryEditPage({ params }: CategoryEditPageProps) {
  const resolvedParams = await params;
  return (
    <AdminShell>
      <div className="py-6 px-4 sm:px-6">
        <CategoryManagementPage initialCategoryId={resolvedParams.id} initialMode="edit" />
      </div>
    </AdminShell>
  );
}
