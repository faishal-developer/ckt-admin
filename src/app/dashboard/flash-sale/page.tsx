import React from "react";
import { AdminShell } from "@/components/layout/AdminShell";
import { FlashSalePageContent } from "@/components/flash-sale/FlashSalePageContent";

export const metadata = {
  title: "Flash Sale Insights & Campaign Management | CKT Admin",
  description: "Real-time flash sale campaign performance and analytics dashboard.",
};

export default function FlashSaleDashboardPage() {
  return (
    <AdminShell>
      <FlashSalePageContent />
    </AdminShell>
  );
}
