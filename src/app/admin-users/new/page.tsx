import React, { Suspense } from "react";
import { AdminShell } from "@/components/layout/AdminShell";
import { AddEditAdminUserContent } from "@/components/admin-users/AddEditAdminUserContent";

export const metadata = {
  title: "Add Admin / Moderator | CKT Admin",
  description:
    "Create or edit admin and moderator accounts with granular module permissions.",
};

export default function AddAdminUserPage() {
  return (
    <AdminShell>
      <Suspense
        fallback={
          <div className="py-12 text-center text-sm text-[#64748B]">
            Loading user form...
          </div>
        }
      >
        <AddEditAdminUserContent />
      </Suspense>
    </AdminShell>
  );
}
