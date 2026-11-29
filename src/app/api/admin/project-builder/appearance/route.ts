import { NextRequest, NextResponse } from "next/server";
import {
  getAppearanceConfig,
  upsertAppearanceConfig,
} from "@/services/projectBuilderPublicService";

export async function GET(req: NextRequest) {
  const projectId = req.nextUrl.searchParams.get("projectId") || null;
  const config = getAppearanceConfig(projectId);
  return NextResponse.json(config, {
    headers: { "Cache-Control": "no-store" },
  });
}

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    const updated = upsertAppearanceConfig(body);
    return NextResponse.json(updated, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to save appearance" },
      { status: 400 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  return PUT(req);
}
