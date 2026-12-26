import React from "react";
import { AdminShell } from "@/components/layout/AdminShell";
import { OrderPageWrapper } from "@/components/orders/OrderPageWrapper";

export const metadata = {
  title: "Lost & Damage Orders | CKT Admin",
  description:
    "Track and resolve lost or damaged courier shipments and claims.",
};

export default function LostDamageOrdersPage() {
  return (
    <AdminShell>
      <div className="w-full max-w-[1340px] mx-auto px-2 sm:px-4 py-2">
        <OrderPageWrapper lockedStatus="Lost & Damage" />
      </div>
    </AdminShell>
  );
}
