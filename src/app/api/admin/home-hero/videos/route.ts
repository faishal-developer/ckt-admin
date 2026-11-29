import { NextRequest, NextResponse } from "next/server";
import { homeHeroAdminService } from "@/services/homeHeroAdminService";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const created = homeHeroAdminService.createVideo({
      title: body.title,
      youtubeUrl: body.youtubeUrl,
      customThumbnailUrl: body.customThumbnailUrl,
      useCustomThumbnail: body.useCustomThumbnail,
      isActive: body.isActive,
    });
    return NextResponse.json(created, { status: 201 });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to create video";
    const status = message.includes("required") || message.includes("valid YouTube") ? 400 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}
