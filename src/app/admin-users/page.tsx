import React from "react";
import { AdminShell } from "@/components/layout/AdminShell";
import { AdminUsersPageContent } from "@/components/admin-users/AdminUsersPageContent";

export const metadata = {
  title: "Admin / Moderator | CKT Admin",
  description: "Manage admin and moderator accounts, roles, status, and security settings.",
};

export default function AdminUsersPage() {
  return (
    <AdminShell>
      <AdminUsersPageContent />
    </AdminShell>
  );
}
