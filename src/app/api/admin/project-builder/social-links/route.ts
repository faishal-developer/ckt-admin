import { NextRequest, NextResponse } from "next/server";
import { createSocialLink, getSocialLinks } from "@/services/projectBuilderSocialService";

export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams;
  const search = sp.get("search") ?? "";
  const projectId = sp.get("projectId") ?? "";
  const status = (sp.get("status") ?? "all") as "all" | "active" | "inactive";
  const items = getSocialLinks({ search, projectId, status });
  return NextResponse.json({ items }, { headers: { "Cache-Control": "no-store" } });
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    if (!body?.name || !body?.rawUrlOrHandle) {
      return NextResponse.json(
        { error: "name and rawUrlOrHandle are required" },
        { status: 400 }
      );
    }
    const created = createSocialLink(body);
    return NextResponse.json({ item: created }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to create social link" },
      { status: 400 }
    );
  }
}
