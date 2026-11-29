import React from 'react';
import { AdminShell } from '@/components/layout/AdminShell';
import { FaqListContent } from '@/components/faqs/FaqListContent';

export const metadata = {
  title: 'FAQ & Product Q&A Management | CKT Admin',
  description: 'Manage, moderate, answer customer questions, create FAQ entries, and publish product Q&A.',
};

export default function DashboardFaqsPage() {
  return (
    <AdminShell>
      <FaqListContent />
    </AdminShell>
  );
}
