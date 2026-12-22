import type { Metadata } from "next";
import { AdminShell } from "@/components/layout/AdminShell";
import { CourierApiContent } from "@/components/api-integration/CourierApiContent";

export const metadata: Metadata = {
  title: "Courier API Integration | CKT Admin Panel",
  description:
    "Configure Steadfast, Pathao, RedX, and Paperfly courier API credentials, webhooks, and auto-dispatch rules.",
};

export default function CourierApiPage() {
  return (
    <AdminShell>
      <CourierApiContent />
    </AdminShell>
  );
}
