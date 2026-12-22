import type { Metadata } from "next";
import { AdminShell } from "@/components/layout/AdminShell";
import { AiManagementContent } from "@/components/ai-management/AiManagementContent";

export const metadata: Metadata = {
  title: "AI Management | CKT Admin Panel",
  description:
    "Configure AI providers, model settings, automation feature toggles, and prompt testing.",
};

export default function AiManagementPage() {
  return (
    <AdminShell>
      <AiManagementContent />
    </AdminShell>
  );
}
