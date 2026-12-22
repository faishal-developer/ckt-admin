import type { Metadata } from "next";
import { AdminShell } from "@/components/layout/AdminShell";
import { ClearCacheContent } from "@/components/clear-cache/ClearCacheContent";

export const metadata: Metadata = {
  title: "Clear Cache | CKT Admin Panel",
  description:
    "Inspect and purge catalog, banner, search, blog, media CDN, and route caches.",
};

export default function ClearCachePage() {
  return (
    <AdminShell>
      <ClearCacheContent />
    </AdminShell>
  );
}
