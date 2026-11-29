import React from 'react';
import { AdminShell } from '@/components/layout/AdminShell';
import { FinancialExpensePageContent } from '@/components/financial-expense/FinancialExpensePageContent';

export const metadata = {
  title: 'Financial & Expense Management | CKT Admin',
  description:
    "Overview of your store's financial health, auto-calculated revenue, and operational expense ledger.",
};

export default function FinancialExpenseDashboardPage() {
  return (
    <AdminShell>
      <FinancialExpensePageContent />
    </AdminShell>
  );
}
