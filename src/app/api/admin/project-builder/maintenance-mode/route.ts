import { NextRequest, NextResponse } from "next/server";
import {
  getAdminMaintenanceConfig,
  updateMaintenanceConfig,
} from "@/services/maintenanceService";

export async function GET(req: NextRequest) {
  void req.nextUrl.searchParams;
  const config = getAdminMaintenanceConfig();
  return NextResponse.json(config, {
    headers: { "Cache-Control": "no-store" },
  });
}

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    const updated = updateMaintenanceConfig(body);
    return NextResponse.json(updated, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to update maintenance mode" },
      { status: 400 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  return PUT(req);
}
