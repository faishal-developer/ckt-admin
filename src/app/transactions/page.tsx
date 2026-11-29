import React from "react";
import { AdminShell } from "@/components/layout/AdminShell";
import { TransactionManagementContent } from "@/components/transactions/TransactionManagementContent";

export const metadata = {
  title: "Transaction Management & Manual Verification | CKT Admin",
  description:
    "Audit mobile banking payments (bKash, Nagad, Bank, Rocket), verify TrxIDs, inspect receipt screenshots, flag fake submissions, and credit verified payments to orders.",
};

export default function TransactionsPage() {
  return (
    <AdminShell>
      <div className="w-full max-w-[1080px] mx-auto px-2 sm:px-4 py-4">
        <TransactionManagementContent />
      </div>
    </AdminShell>
  );
}
