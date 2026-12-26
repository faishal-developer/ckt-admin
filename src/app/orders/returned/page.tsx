import React from "react";
import { AdminShell } from "@/components/layout/AdminShell";
import { OrderPageWrapper } from "@/components/orders/OrderPageWrapper";

export const metadata = {
  title: "Returned Orders | CKT Admin",
  description:
    "Review and process returned customer orders and restock checks.",
};

export default function ReturnedOrdersPage() {
  return (
    <AdminShell>
      <div className="w-full max-w-[1340px] mx-auto px-2 sm:px-4 py-2">
        <OrderPageWrapper lockedStatus="Returned" />
      </div>
    </AdminShell>
  );
}
