import React from 'react';
import { AdminShell } from '@/components/layout/AdminShell';
import { AttributeListContent } from '@/components/attributes/AttributeListContent';

export const metadata = {
  title: 'Attribute Management | CKT Admin',
  description: 'Manage product attributes, option sets, values, and catalog associations.',
};

export default function AttributesPage() {
  return (
    <AdminShell>
      <AttributeListContent />
    </AdminShell>
  );
}
