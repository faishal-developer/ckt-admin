import React from "react";
import { AdminShell } from "@/components/layout/AdminShell";
import { HotNewsPageContent } from "@/components/banner-news/HotNewsPageContent";

export const metadata = {
  title: "Topbar Hot News | CKT Admin",
  description:
    "Manage storefront topbar marquee announcements and scrolling news headlines.",
};

export default function HotNewsPage() {
  return (
    <AdminShell>
      <HotNewsPageContent />
    </AdminShell>
  );
}
