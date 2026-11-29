import React from "react";
import { AdminShell } from "@/components/layout/AdminShell";
import { PackageDiscountPageContent } from "@/components/package-discount/PackageDiscountPageContent";

export const metadata = {
  title: "Package Discount Insights | CKT Admin",
  description: "Real-time product package discount analytics and bundle performance tracking.",
};

export default function PackageDiscountDashboardPage() {
  return (
    <AdminShell>
      <PackageDiscountPageContent />
    </AdminShell>
  );
}
