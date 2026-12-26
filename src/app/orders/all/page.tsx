import React from "react";
import { AdminShell } from "@/components/layout/AdminShell";
import { OrderManagementContent } from "@/components/orders/OrderManagementContent";

export const metadata = {
  title: "All Orders | CKT Admin",
  description:
    "Browse, filter, search, and manage all customer orders, line items, and fulfillment actions.",
};

export default function AllOrdersPage() {
  return (
    <AdminShell>
      <div className="w-full max-w-[1340px] mx-auto px-2 sm:px-4 py-2">
        <OrderManagementContent />
      </div>
    </AdminShell>
  );
}
