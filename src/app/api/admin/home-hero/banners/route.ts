import { NextRequest, NextResponse } from "next/server";
import { homeHeroAdminService } from "@/services/homeHeroAdminService";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const created = homeHeroAdminService.createBanner({
      title: body.title,
      imageUrl: body.imageUrl,
      link: body.link,
      ctaText: body.ctaText,
      openInNewTab: body.openInNewTab,
      isActive: body.isActive,
    });
    return NextResponse.json(created, { status: 201 });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to create banner";
    const status = message.includes("required") ? 400 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}
