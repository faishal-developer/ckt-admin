import React, { Suspense } from "react";
import { AdminShell } from "@/components/layout/AdminShell";
import { RemindersPageContent } from "@/components/reminders/RemindersPageContent";

export const metadata = {
  title: "Reminder & Note | CKT Admin",
  description:
    "Manage reminders, internal notes, customer feedback, and system notifications.",
};

export default function RemindersPage() {
  return (
    <AdminShell>
      <div className="w-full max-w-[1080px] mx-auto py-2">
        <Suspense
          fallback={
            <div className="py-12 text-center text-sm text-[#64748B]">
              Loading reminders...
            </div>
          }
        >
          <RemindersPageContent />
        </Suspense>
      </div>
    </AdminShell>
  );
}
