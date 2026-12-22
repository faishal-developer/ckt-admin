import React from "react";
import { AdminShell } from "@/components/layout/AdminShell";
import { OrderPageWrapper } from "@/components/orders/OrderPageWrapper";

export const metadata = {
  title: "On Hold Orders | CKT Admin",
  description:
    "Review and follow up on customer orders currently placed on hold.",
};

export default function HoldOrdersPage() {
  return (
    <AdminShell>
      <div className="w-full max-w-[1340px] mx-auto px-2 sm:px-4 py-2">
        <OrderPageWrapper lockedStatus="On Hold" />
      </div>
    </AdminShell>
  );
}
