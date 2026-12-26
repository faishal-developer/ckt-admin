import React from "react";
import { AdminShell } from "@/components/layout/AdminShell";
import { OrderDashboardContent } from "@/components/orders/OrderDashboardContent";

export const metadata = {
  title: "Order Insights & Analytics | CKT Admin",
  description:
    "Order performance overview, analytics, status metrics, and fulfillment insights.",
};

export default function OrdersPage() {
  return (
    <AdminShell>
      <div className="w-full max-w-[1340px] mx-auto px-2 sm:px-4 py-2">
        <OrderDashboardContent />
      </div>
    </AdminShell>
  );
}
