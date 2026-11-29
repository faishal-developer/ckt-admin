import React from "react";
import { AdminShell } from "@/components/layout/AdminShell";
import { OrderPageWrapper } from "@/components/orders/OrderPageWrapper";

export const metadata = {
  title: "Pending Orders | CKT Admin",
  description:
    "Review and manage pending customer orders awaiting confirmation, stock verification, and dispatch.",
};

export default function PendingOrdersPage() {
  return (
    <AdminShell>
      <div className="w-full max-w-[1340px] mx-auto px-2 sm:px-4 py-2">
        <OrderPageWrapper lockedStatus="Pending" />
      </div>
    </AdminShell>
  );
}
