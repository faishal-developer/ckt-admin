import React, { Suspense } from "react";
import { AdminShell } from "@/components/layout/AdminShell";
import { HomeHeroWorkspace } from "@/components/home-hero/HomeHeroWorkspace";

export const metadata = {
  title: "Home Banner & Videos | CKT Admin",
  description: "Manage homepage sliding banners and featured YouTube video showcase.",
};

export default function HomeHeroPage() {
  return (
    <AdminShell>
      <Suspense
        fallback={
          <div className="mx-auto my-6 h-96 w-full max-w-[1140px] rounded-[8px] bg-[#F1F4F7] animate-pulse" />
        }
      >
        <HomeHeroWorkspace />
      </Suspense>
    </AdminShell>
  );
}
