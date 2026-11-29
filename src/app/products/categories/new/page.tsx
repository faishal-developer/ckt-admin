import React from 'react';
import { AdminShell } from '@/components/layout/AdminShell';
import { CategoryManagementPage } from '@/components/categories/CategoryManagementPage';

export const metadata = {
  title: 'Add New Category | CKT Admin',
  description: 'Create a new category, subcategory, or child category.',
};

export default function NewCategoryPage() {
  return (
    <AdminShell>
      <div className="py-6 px-4 sm:px-6">
        <CategoryManagementPage initialMode="create" />
      </div>
    </AdminShell>
  );
}
