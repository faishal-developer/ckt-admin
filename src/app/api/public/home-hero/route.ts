import { NextRequest } from "next/server";
import { homeHeroAdminService } from "@/services/homeHeroAdminService";
import { corsJson, corsOptions } from "@/lib/cors";

export async function OPTIONS() {
  return corsOptions();
}

export async function GET(request: NextRequest) {
  try {
    void request.nextUrl.searchParams;
    const data = homeHeroAdminService.getPublicHeroData();
    return corsJson({
      status: "success",
      data,
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to fetch public hero data";
    return corsJson({ error: message }, { status: 500 });
  }
}
