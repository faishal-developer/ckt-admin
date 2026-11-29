import React from "react";
import { AdminShell } from "@/components/layout/AdminShell";
import { OrderPageWrapper } from "@/components/orders/OrderPageWrapper";

export const metadata = {
  title: "Order Details & Management | CKT Admin",
  description:
    "Comprehensive order details, single top filter toolbar, customer metadata, product line items, and fulfillment actions.",
};

export default function OrdersPage() {
  return (
    <AdminShell>
      <div className="w-full max-w-[1340px] mx-auto px-2 sm:px-4 py-2">
        <OrderPageWrapper />
      </div>
    </AdminShell>
  );
}
