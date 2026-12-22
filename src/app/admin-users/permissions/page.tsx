import React from "react";
import { AdminShell } from "@/components/layout/AdminShell";
import { PermissionsPageContent } from "@/components/admin-users/PermissionsPageContent";

export const metadata = {
  title: "Permissions | CKT Admin",
  description:
    "Manage role-based access control (RBAC) templates and per-user permission overrides.",
};

export default function AdminPermissionsPage() {
  return (
    <AdminShell>
      <PermissionsPageContent />
    </AdminShell>
  );
}
