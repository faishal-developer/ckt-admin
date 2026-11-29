import React, { Suspense } from "react";
import { AdminShell } from "@/components/layout/AdminShell";
import { ProjectAppearanceDesignPage } from "@/components/project-builder/ProjectAppearanceDesignPage";

export const metadata = {
  title: "Appearance Design | CKT Admin",
  description:
    "Configure client-side Project Builder colors, typography, and brand media assets.",
};

export default function AppearanceDesignRoute() {
  return (
    <AdminShell>
      <Suspense
        fallback={
          <div className="w-full max-w-[908px] mx-auto my-4 h-96 rounded-[6px] bg-[#F1F4F7] animate-pulse" />
        }
      >
        <ProjectAppearanceDesignPage />
      </Suspense>
    </AdminShell>
  );
}
