import { NextRequest, NextResponse } from "next/server";
import { exportSocialLinksCsv } from "@/services/projectBuilderSocialService";

export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams;
  const csv = exportSocialLinksCsv({
    search: sp.get("search") ?? "",
    projectId: sp.get("projectId") ?? "",
    status: (sp.get("status") ?? "all") as "all" | "active" | "inactive",
  });
  return new NextResponse(csv, {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="project-social-links.csv"`,
    },
  });
}
