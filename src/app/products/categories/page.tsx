import React from 'react';
import { AdminShell } from '@/components/layout/AdminShell';
import { CategoryManagementPage } from '@/components/categories/CategoryManagementPage';

export const metadata = {
  title: 'Category Management | CKT Admin',
  description: 'Manage 3-tier product categories, subcategories, image uploads, and product-count aggregation.',
};

export default function CategoriesPage() {
  return (
    <AdminShell>
      <div className="py-6 px-4 sm:px-6">
        <CategoryManagementPage />
      </div>
    </AdminShell>
  );
}
