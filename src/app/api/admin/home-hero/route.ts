import { NextRequest, NextResponse } from "next/server";
import { homeHeroAdminService } from "@/services/homeHeroAdminService";

export async function GET(request: NextRequest) {
  try {
    // Reference request.url so Next.js 16 cacheComponents treats this route as dynamic
    void request.nextUrl.searchParams;
    const data = homeHeroAdminService.getAll();
    return NextResponse.json(data, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to load home hero data";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
