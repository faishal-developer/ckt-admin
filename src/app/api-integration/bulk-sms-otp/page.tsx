import type { Metadata } from "next";
import { AdminShell } from "@/components/layout/AdminShell";
import { BulkSmsOtpContent } from "@/components/api-integration/BulkSmsOtpContent";

export const metadata: Metadata = {
  title: "Bulk SMS & OTP Integration | CKT Admin Panel",
  description:
    "Configure BulkSMSBD, GreenWeb, SSL Wireless, and Alpha SMS gateways, OTP security rules, and automated SMS templates.",
};

export default function BulkSmsOtpPage() {
  return (
    <AdminShell>
      <BulkSmsOtpContent />
    </AdminShell>
  );
}
