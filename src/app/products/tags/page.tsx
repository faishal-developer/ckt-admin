import React from 'react';
import { AdminShell } from '@/components/layout/AdminShell';
import { TagListContent } from '@/components/tags/TagListContent';

export const metadata = {
  title: 'Tag Management | CKT Admin',
  description: 'Manage product tags, keywords, search discovery, and similar product associations.',
};

export default function TagsPage() {
  return (
    <AdminShell>
      <TagListContent />
    </AdminShell>
  );
}
