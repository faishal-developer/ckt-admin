import React from "react";
import { AdminShell } from "@/components/layout/AdminShell";
import { OrderPageWrapper } from "@/components/orders/OrderPageWrapper";

export const metadata = {
  title: "Processing Orders | CKT Admin",
  description:
    "Review and manage customer orders currently being packed and processed for dispatch.",
};

export default function ProcessingOrdersPage() {
  return (
    <AdminShell>
      <div className="w-full max-w-[1340px] mx-auto px-2 sm:px-4 py-2">
        <OrderPageWrapper lockedStatus="Processing" />
      </div>
    </AdminShell>
  );
}
