import React from "react";
import { AdminShell } from "@/components/layout/AdminShell";
import { OrderPageWrapper } from "@/components/orders/OrderPageWrapper";

export const metadata = {
  title: "Partial Orders | CKT Admin",
  description:
    "Manage orders with partial delivery or partial payment balances.",
};

export default function PartialOrdersPage() {
  return (
    <AdminShell>
      <div className="w-full max-w-[1340px] mx-auto px-2 sm:px-4 py-2">
        <OrderPageWrapper lockedStatus="Partial" />
      </div>
    </AdminShell>
  );
}
