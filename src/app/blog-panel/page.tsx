import { Suspense } from "react";
import type { Metadata } from "next";
import { AdminShell } from "@/components/layout/AdminShell";
import { BlogPanelContent } from "@/components/blog/BlogPanelContent";

export const metadata: Metadata = {
  title: "Blog Management | CKT Admin Panel",
  description:
    "Moderate client-submitted blog posts, edit content, approve or reject publications, and mention highlighted products for blog details pages.",
};

export default function BlogPanelPage() {
  return (
    <AdminShell>
      <Suspense
        fallback={
          <div className="p-8 text-center text-sm text-[#64748B]">
            Loading blog moderation panel...
          </div>
        }
      >
        <BlogPanelContent />
      </Suspense>
    </AdminShell>
  );
}
