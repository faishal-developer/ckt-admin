// admin/src/app/products/combos/page.tsx
import { Metadata } from "next";
import { AdminShell } from "@/components/layout/AdminShell";
import { ComboListContent } from "@/components/combos/ComboListContent";

export const metadata: Metadata = {
  title: "All Combo Packages | CKT Admin",
  description:
    "Manage product bundle packages, bundle pricing, component inventory, and promotions.",
};

export default function CombosPage() {
  return (
    <AdminShell>
      <div className="w-full px-2 sm:px-4 py-4">
        <ComboListContent />
      </div>
    </AdminShell>
  );
}
