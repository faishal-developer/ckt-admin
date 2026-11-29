import { NextRequest, NextResponse } from "next/server";
import { homeHeroAdminService } from "@/services/homeHeroAdminService";

export async function PATCH(request: NextRequest) {
  try {
    const body = await request.json();
    if (!Array.isArray(body.ids)) {
      return NextResponse.json({ error: "ids array is required." }, { status: 400 });
    }
    const videos = homeHeroAdminService.reorderVideos(body.ids);
    return NextResponse.json({ videos });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to reorder videos";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
