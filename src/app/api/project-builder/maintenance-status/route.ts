import { NextRequest, NextResponse } from "next/server";
import {
  getAdminMaintenanceConfig,
  getPublicMaintenanceStatus,
} from "@/services/maintenanceService";
import { CORS_HEADERS, corsOptions } from "@/lib/cors";

export async function OPTIONS() {
  return corsOptions();
}

export async function GET(req: NextRequest) {
  const status = getPublicMaintenanceStatus(req);
  const res = NextResponse.json(status, { headers: CORS_HEADERS });

  const queryToken = req.nextUrl.searchParams.get("maintenance_bypass");
  const headerToken = req.headers.get("x-maintenance-bypass");
  const token = queryToken || headerToken;
  const cfg = getAdminMaintenanceConfig();
  if (token && cfg.bypassToken && token === cfg.bypassToken) {
    res.cookies.set("ckt_maintenance_bypass", token, {
      httpOnly: true,
      sameSite: "lax",
      maxAge: 60 * 60 * 4,
      path: "/",
    });
  }

  return res;
}
