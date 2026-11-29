import { NextRequest, NextResponse } from "next/server";
import { homeHeroAdminService } from "@/services/homeHeroAdminService";

export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json();
    if (!Array.isArray(body.ids)) {
      return NextResponse.json({ error: "ids array is required." }, { status: 400 });
    }
    const banners = homeHeroAdminService.reorderBanners(body.ids);
    return NextResponse.json({ banners });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to reorder banners";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
