import React from "react";
import { AdminShell } from "@/components/layout/AdminShell";
import { SingleOrderDetailsContent } from "@/components/orders/details/SingleOrderDetailsContent";

export const metadata = {
  title: "Order Details | CKT Admin",
  description:
    "Figma-accurate Single Order Details page with real-time quantity adjustments, granular discounts transparency, and partial payment tracking.",
};

export function generateStaticParams() {
  return [{ id: "O-125" }, { id: "O-235" }, { id: "O-236" }];
}

interface OrderDetailPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function OrderDetailPage({ params }: OrderDetailPageProps) {
  const resolvedParams = await params;
  return (
    <AdminShell>
      <div className="w-full max-w-[1100px] mx-auto px-2 sm:px-4 py-4">
        <SingleOrderDetailsContent initialOrderId={resolvedParams.id} />
      </div>
    </AdminShell>
  );
}
