import React from "react";
import { AdminShell } from "@/components/layout/AdminShell";
import { OrderPageWrapper } from "@/components/orders/OrderPageWrapper";

export const metadata = {
  title: "Cancelled Orders | CKT Admin",
  description:
    "Review and manage cancelled customer orders.",
};

export default function CancelledOrdersPage() {
  return (
    <AdminShell>
      <div className="w-full max-w-[1340px] mx-auto px-2 sm:px-4 py-2">
        <OrderPageWrapper lockedStatus="Cancel" />
      </div>
    </AdminShell>
  );
}
