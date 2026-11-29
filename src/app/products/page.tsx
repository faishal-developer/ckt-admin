import { AdminShell } from "@/components/layout/AdminShell";
import { ProductListContent } from "@/components/products/ProductListContent";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Product List | CKT Admin",
  description: "Manage electronics parts, development kits, price schedules, and SKU inventory.",
};

export default function ProductsPage() {
  return (
    <AdminShell>
      <ProductListContent />
    </AdminShell>
  );
}
