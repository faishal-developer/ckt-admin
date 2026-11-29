import React, { Suspense } from "react";
import { AdminShell } from "@/components/layout/AdminShell";
import { SocialMediaLinksPage } from "@/components/project-builder/SocialMediaLinksPage";

export const metadata = {
  title: "Social Media Links | CKT Admin",
  description:
    "Manage global and project-specific social media, community, and support links for the storefront.",
};

export default function SocialMediaLinksRoute() {
  return (
    <AdminShell>
      <Suspense
        fallback={
          <div className="w-full max-w-[1342px] mx-auto my-4 h-96 rounded-[6px] bg-[#F1F4F7] animate-pulse" />
        }
      >
        <SocialMediaLinksPage />
      </Suspense>
    </AdminShell>
  );
}
