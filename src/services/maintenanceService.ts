import fs from "node:fs";
import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { SiteMaintenanceConfig } from "@/components/project-builder/types";
import { CORS_HEADERS } from "@/lib/cors";
import { pbStore } from "./projectBuilderStore";

const STORE_FILE = path.join(process.cwd(), ".data", "maintenance.json");
const CACHE_TTL_MS = 2000;
let cachedConfig: { data: SiteMaintenanceConfig; expiresAt: number } | null = null;

function readPersistedMaintenance(): SiteMaintenanceConfig | null {
  try {
    if (!fs.existsSync(STORE_FILE)) return null;
    const raw = fs.readFileSync(STORE_FILE, "utf-8");
    const parsed = JSON.parse(raw) as Partial<SiteMaintenanceConfig>;
    if (typeof parsed.isMaintenanceMode === "boolean" && parsed.scope) {
      return { ...pbStore.maintenance, ...parsed };
    }
  } catch {
    // Safe fallback to in-memory seed
  }
  return null;
}

function persistMaintenance(cfg: SiteMaintenanceConfig): void {
  try {
    fs.mkdirSync(path.dirname(STORE_FILE), { recursive: true });
    fs.writeFileSync(STORE_FILE, JSON.stringify(cfg, null, 2), "utf-8");
  } catch {
    // Safe fallback if filesystem is read-only
  }
}

function readCachedConfig(): SiteMaintenanceConfig {
  const now = Date.now();
  if (cachedConfig && cachedConfig.expiresAt > now) {
    return cachedConfig.data;
  }
  const persisted = readPersistedMaintenance();
  if (persisted) {
    pbStore.maintenance = persisted;
  }
  const snapshot = structuredClone(pbStore.maintenance);
  cachedConfig = { data: snapshot, expiresAt: now + CACHE_TTL_MS };
  return snapshot;
}

export function invalidateMaintenanceCache() {
  cachedConfig = null;
}

export function getAdminMaintenanceConfig(): SiteMaintenanceConfig {
  return readCachedConfig();
}

export function updateMaintenanceConfig(
  payload: Partial<SiteMaintenanceConfig>
): SiteMaintenanceConfig {
  const cur = readCachedConfig();
  const next: SiteMaintenanceConfig = {
    ...cur,
    ...(typeof payload.isMaintenanceMode === "boolean"
      ? { isMaintenanceMode: payload.isMaintenanceMode }
      : {}),
    ...(payload.scope ? { scope: payload.scope } : {}),
    ...(typeof payload.title === "string" ? { title: payload.title.trim() || cur.title } : {}),
    ...(typeof payload.message === "string" ? { message: payload.message.trim() } : {}),
    ...(payload.estimatedEndAt !== undefined ? { estimatedEndAt: payload.estimatedEndAt || null } : {}),
    ...(payload.supportContact !== undefined
      ? { supportContact: payload.supportContact?.trim() || null }
      : {}),
    ...(typeof payload.allowAdminBypass === "boolean"
      ? { allowAdminBypass: payload.allowAdminBypass }
      : {}),
    ...(payload.bypassToken !== undefined
      ? { bypassToken: payload.bypassToken?.trim() || null }
      : {}),
    updatedBy: payload.updatedBy ?? "Admin",
    updatedAt: new Date().toISOString(),
  };
  pbStore.maintenance = next;
  persistMaintenance(next);
  invalidateMaintenanceCache();
  return next;
}

export function isRequestBypassed(req?: NextRequest | null): boolean {
  const cfg = readCachedConfig();
  if (!cfg.isMaintenanceMode) return true;
  if (!req) return false;

  const queryToken = req.nextUrl.searchParams.get("maintenance_bypass");
  const headerToken = req.headers.get("x-maintenance-bypass");
  const cookieToken = req.cookies.get("ckt_maintenance_bypass")?.value;
  if (
    cfg.bypassToken &&
    (queryToken === cfg.bypassToken ||
      headerToken === cfg.bypassToken ||
      cookieToken === cfg.bypassToken)
  ) {
    return true;
  }
  if (cfg.allowAdminBypass && req.cookies.get("ckt_admin_session")?.value === "1") {
    return true;
  }
  return false;
}

export function getPublicMaintenanceStatus(req?: NextRequest | null) {
  const cfg = readCachedConfig();
  const bypassed = cfg.isMaintenanceMode ? isRequestBypassed(req) : false;

  return {
    isMaintenanceMode: bypassed ? false : cfg.isMaintenanceMode,
    scope: cfg.scope,
    title: cfg.title,
    message: cfg.message,
    estimatedEndAt: cfg.estimatedEndAt,
    supportContact: cfg.supportContact,
    bypassed,
  };
}

export function checkMaintenanceGuard(req?: NextRequest | null): NextResponse | null {
  const cfg = readCachedConfig();
  if (!cfg.isMaintenanceMode) return null;
  if (isRequestBypassed(req)) return null;

  return NextResponse.json(
    {
      statusCode: 503,
      code: "MAINTENANCE_MODE",
      message: "The site is currently in maintenance mode. Please try again later.",
    },
    { status: 503, headers: CORS_HEADERS }
  );
}
