import { SiteMaintenanceConfig } from "@/components/project-builder/types";
import { pbStore } from "./projectBuilderStore";

const CACHE_TTL_MS = 2000;
let cachedConfig: { data: SiteMaintenanceConfig; expiresAt: number } | null = null;

function persistMaintenance(_cfg: SiteMaintenanceConfig): void {
  void _cfg;
}

function readCachedConfig(): SiteMaintenanceConfig {
  const now = Date.now();
  if (cachedConfig && cachedConfig.expiresAt > now) {
    return cachedConfig.data;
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

export function isRequestBypassed(bypassToken?: string | null): boolean {
  const cfg = readCachedConfig();
  if (!cfg.isMaintenanceMode) return true;
  if (cfg.bypassToken && bypassToken === cfg.bypassToken) {
    return true;
  }
  return false;
}

export function getPublicMaintenanceStatus(bypassToken?: string | null) {
  const cfg = readCachedConfig();
  const bypassed = cfg.isMaintenanceMode ? isRequestBypassed(bypassToken) : false;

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
