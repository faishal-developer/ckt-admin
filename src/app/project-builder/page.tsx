import React from "react";
import { AdminShell } from "@/components/layout/AdminShell";
import { ProjectBuilderPage } from "@/components/project-builder/ProjectBuilderPage";

export const metadata = {
  title: "Project Builder | CKT Admin",
  description:
    "Configure custom buildable project templates, ranked component tiers, component slots, and catalog product assignments.",
};

export default function ProjectBuilderAliasRoute() {
  return (
    <AdminShell>
      <ProjectBuilderPage />
    </AdminShell>
  );
}
