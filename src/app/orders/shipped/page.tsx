import React from "react";
import { AdminShell } from "@/components/layout/AdminShell";
import { OrderPageWrapper } from "@/components/orders/OrderPageWrapper";

export const metadata = {
  title: "Shipped Orders | CKT Admin",
  description:
    "Track and manage orders handed over to courier partners and currently in transit.",
};

export default function ShippedOrdersPage() {
  return (
    <AdminShell>
      <div className="w-full max-w-[1340px] mx-auto px-2 sm:px-4 py-2">
        <OrderPageWrapper lockedStatus="Shipped" />
      </div>
    </AdminShell>
  );
}
