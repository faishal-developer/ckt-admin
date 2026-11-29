import React from 'react';
import { AdminShell } from '@/components/layout/AdminShell';
import { ReviewListContent } from '@/components/reviews/ReviewListContent';

export const metadata = {
  title: 'Rating & Review Management | CKT Admin',
  description: 'Manage, moderate, create, approve, and reply to customer and product reviews.',
};

export default function ReviewsPage() {
  return (
    <AdminShell>
      <ReviewListContent />
    </AdminShell>
  );
}
