// admin/src/app/products/combos/new/page.tsx
import { Metadata } from "next";
import { AdminShell } from "@/components/layout/AdminShell";
import { AdminComboBuilder } from "@/components/combos/builder/AdminComboBuilder";

export const metadata: Metadata = {
  title: "New Combo / Edit Combo | CKT Admin",
  description:
    "Figma-accurate Create and Edit Product Combo builder with real-time proportional pricing, stock calculation, and multi-variant support.",
};

export default function NewComboPage() {
  return (
    <AdminShell>
      <div className="w-full px-2 sm:px-4 py-6">
        <AdminComboBuilder />
      </div>
    </AdminShell>
  );
}
