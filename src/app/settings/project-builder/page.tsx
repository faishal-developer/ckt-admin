import React, { Suspense } from "react";
import { AdminShell } from "@/components/layout/AdminShell";
import { ProjectGeneralSettingsPage } from "@/components/project-builder/ProjectGeneralSettingsPage";

export const metadata = {
  title: "Project Builder General Settings | CKT Admin",
  description:
    "Configure Project Builder storefront visibility, SEO metadata, localization, contact details, and bundle discount rules.",
};

export default function ProjectBuilderSettingsRoute() {
  return (
    <AdminShell>
      <Suspense
        fallback={
          <div className="w-full max-w-[908px] mx-auto my-4 h-96 rounded-[6px] bg-[#F1F4F7] animate-pulse" />
        }
      >
        <ProjectGeneralSettingsPage />
      </Suspense>
    </AdminShell>
  );
}
