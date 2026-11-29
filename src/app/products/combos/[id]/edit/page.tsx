// admin/src/app/products/combos/[id]/edit/page.tsx
import { Suspense } from "react";
import { Metadata } from "next";
import { AdminShell } from "@/components/layout/AdminShell";
import { AdminComboBuilder } from "@/components/combos/builder/AdminComboBuilder";

export const metadata: Metadata = {
  title: "Edit Combo Package | CKT Admin",
  description:
    "Figma-accurate Create and Edit Product Combo builder with real-time proportional pricing, stock calculation, and multi-variant support.",
};

export function generateStaticParams() {
  return [
    { id: "combo-starter-kit" },
    { id: "combo-esp32-iot" },
    { id: "combo-1" },
    { id: "combo-2" },
    { id: "combo-3" },
    { id: "combo-4" },
    { id: "combo-5" },
    { id: "C2126" },
  ];
}

interface EditComboPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function EditComboPage({ params }: EditComboPageProps) {
  const resolved = await params;

  return (
    <AdminShell>
      <div className="w-full px-2 sm:px-4 py-6">
        <Suspense
          fallback={
            <div className="p-10 text-center text-gray-500">
              Loading combo builder...
            </div>
          }
        >
          <AdminComboBuilder initialComboId={resolved.id} />
        </Suspense>
      </div>
    </AdminShell>
  );
}
