"use client";

import React from "react";
import { AdminShell } from "@/components/layout/AdminShell";
import { ProductBasePageContent } from "@/components/product-base-engagement/ProductBasePageContent";

export default function ProductBaseDashboardPage() {
  return (
    <AdminShell>
      <div className="w-full mx-auto py-6 space-y-5">
        <ProductBasePageContent />
      </div>
    </AdminShell>
  );
}
