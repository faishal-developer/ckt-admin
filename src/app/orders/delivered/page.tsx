import React from "react";
import { AdminShell } from "@/components/layout/AdminShell";
import { OrderPageWrapper } from "@/components/orders/OrderPageWrapper";

export const metadata = {
  title: "Delivered Orders | CKT Admin",
  description:
    "Browse completed and successfully delivered customer orders.",
};

export default function DeliveredOrdersPage() {
  return (
    <AdminShell>
      <div className="w-full max-w-[1340px] mx-auto px-2 sm:px-4 py-2">
        <OrderPageWrapper lockedStatus="Delivered" />
      </div>
    </AdminShell>
  );
}
