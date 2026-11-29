import React from 'react';
import { AdminShell } from '@/components/layout/AdminShell';
import { LoyaltyProgramPageContent } from '@/components/loyalty-program/LoyaltyProgramPageContent';

export const metadata = {
  title: 'Loyalty Program & Discounts | CKT Admin',
  description:
    'Track and manage customer rewards, loyalty tier distributions, and discount qualification rules.',
};

export default function LoyaltyProgramDashboardPage() {
  return (
    <AdminShell>
      <LoyaltyProgramPageContent />
    </AdminShell>
  );
}
