import React from "react";
import { AdminShell } from "@/components/layout/AdminShell";
import { OrderPageWrapper } from "@/components/orders/OrderPageWrapper";

export const metadata = {
  title: "Approved Orders | CKT Admin",
  description:
    "View and manage approved customer orders ready for warehouse processing and packaging.",
};

export default function ApprovedOrdersPage() {
  return (
    <AdminShell>
      <div className="w-full max-w-[1340px] mx-auto px-2 sm:px-4 py-2">
        <OrderPageWrapper lockedStatus="Approved" />
      </div>
    </AdminShell>
  );
}
