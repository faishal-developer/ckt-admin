import type { Metadata } from "next";
import { AdminShell } from "@/components/layout/AdminShell";
import { CustomersPageContent } from "@/components/admin-users/CustomersPageContent";

export const metadata: Metadata = {
  title: "Customers | CKT Admin Panel",
  description:
    "Manage customer directory, repeat order metrics, lifetime value, coin balance, remarks, and fraud/ban status.",
};

export default function CustomersPage() {
  return (
    <AdminShell>
      <CustomersPageContent />
    </AdminShell>
  );
}
