// admin/src/app/products/add/page.tsx
import { Metadata } from "next";
import { AdminShell } from "@/components/layout/AdminShell";
import { AddProductForm } from "@/components/products/add-product/AddProductForm";

export const metadata: Metadata = {
  title: "Add New Product | CKT Admin",
  description: "Create, configure, and publish new electronic components, development kits, and sensor inventory.",
};

export default function AddProductPage() {
  return (
    <AdminShell>
      <AddProductForm mode="create" />
    </AdminShell>
  );
}
