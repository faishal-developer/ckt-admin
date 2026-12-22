import React, { Suspense } from "react";
import { Metadata } from "next";
import { AdminShell } from "@/components/layout/AdminShell";
import { EditProductClient } from "@/components/products/add-product/EditProductClient";

export const metadata: Metadata = {
  title: "Edit Product | CKT Admin",
  description: "Edit existing product details, pricing, inventory, and analytics metadata.",
};

export default function EditProductPage() {
  return (
    <AdminShell>
      <Suspense
        fallback={
          <div className="w-full py-16 text-center text-sm text-[#808080]">
            Loading product editor…
          </div>
        }
      >
        <EditProductClient />
      </Suspense>
    </AdminShell>
  );
}
