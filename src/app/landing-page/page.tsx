import type { Metadata } from "next";
import { AdminShell } from "@/components/layout/AdminShell";
import { LandingPagesContent } from "@/components/landing-page/LandingPagesContent";

export const metadata: Metadata = {
  title: "Landing Pages | CKT Admin Panel",
  description:
    "Create, edit, publish, and track campaign landing pages linked to featured products and combos.",
};

export default function LandingPage() {
  return (
    <AdminShell>
      <LandingPagesContent />
    </AdminShell>
  );
}
