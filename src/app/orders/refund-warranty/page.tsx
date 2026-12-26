import React from "react";
import { AdminShell } from "@/components/layout/AdminShell";
import { OrderPageWrapper } from "@/components/orders/OrderPageWrapper";

export const metadata = {
  title: "Refund & Warranty Orders | CKT Admin",
  description:
    "Handle customer refund requests, replacements, and warranty claims.",
};

export default function RefundWarrantyOrdersPage() {
  return (
    <AdminShell>
      <div className="w-full max-w-[1340px] mx-auto px-2 sm:px-4 py-2">
        <OrderPageWrapper lockedStatus="Refund / Warranty" />
      </div>
    </AdminShell>
  );
}
