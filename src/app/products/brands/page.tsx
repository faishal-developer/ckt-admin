import React from 'react';
import { AdminShell } from '@/components/layout/AdminShell';
import { BrandListContent } from '@/components/brands/BrandListContent';

export const metadata = {
  title: 'Brand Management | CKT Admin',
  description: 'Manage manufacturer and vendor brands, logos, banners, and catalog associations.',
};

export default function BrandsPage() {
  return (
    <AdminShell>
      <BrandListContent />
    </AdminShell>
  );
}
