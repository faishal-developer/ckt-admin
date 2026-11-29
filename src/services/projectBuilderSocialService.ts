import fs from "node:fs";
import path from "node:path";
import { normalizeSocialUrl } from "@/components/project-builder/socialLinkPresets";
import {
  ProjectSocialLink,
  SocialPlacement,
  SocialPlatformKey,
} from "@/components/project-builder/types";
import { pbStore, syncPbCoreFromDisk } from "./projectBuilderStore";

const SOCIAL_STORE_FILE = path.join(process.cwd(), ".data", "social-links.json");

function syncSocialLinksFromDisk(): ProjectSocialLink[] {
  try {
    if (fs.existsSync(SOCIAL_STORE_FILE)) {
      const raw = fs.readFileSync(SOCIAL_STORE_FILE, "utf-8");
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        pbStore.socialLinks = parsed;
      }
    }
  } catch {
    // Fall back safely to in-memory seed
  }
  return pbStore.socialLinks;
}

function persistSocialLinksToDisk(): void {
  try {
    fs.mkdirSync(path.dirname(SOCIAL_STORE_FILE), { recursive: true });
    fs.writeFileSync(SOCIAL_STORE_FILE, JSON.stringify(pbStore.socialLinks, null, 2), "utf-8");
  } catch {
    // Ignore if filesystem is read-only
  }
}

export function getSocialLinks(params?: {
  search?: string;
  projectId?: string;
  status?: "all" | "active" | "inactive";
}): ProjectSocialLink[] {
  const { search = "", projectId = "", status = "all" } = params ?? {};
  syncSocialLinksFromDisk();
  let list = [...pbStore.socialLinks].sort((a, b) => a.serialNumber - b.serialNumber);

  if (projectId === "global") {
    list = list.filter((l) => l.projectId === null);
  } else if (projectId) {
    list = list.filter((l) => l.projectId === projectId);
  }

  if (status === "active") list = list.filter((l) => l.isActive);
  if (status === "inactive") list = list.filter((l) => !l.isActive);

  if (search.trim()) {
    const q = search.trim().toLowerCase();
    list = list.filter(
      (l) =>
        l.name.toLowerCase().includes(q) ||
        l.url.toLowerCase().includes(q) ||
        l.id.toLowerCase().includes(q) ||
        (l.rawHandleOrNumber && l.rawHandleOrNumber.toLowerCase().includes(q)) ||
        l.platformKey.toLowerCase().includes(q)
    );
  }
  return list;
}

export function createSocialLink(payload: {
  projectId?: string | null;
  platformKey: SocialPlatformKey;
  name: string;
  rawUrlOrHandle: string;
  logoUrl?: string | null;
  placements?: SocialPlacement[];
  serialNumber?: number;
  isActive?: boolean;
  openInNewTab?: boolean;
}): ProjectSocialLink {
  syncSocialLinksFromDisk();
  const now = new Date().toISOString();
  const maxSn = pbStore.socialLinks.reduce((m, l) => Math.max(m, l.serialNumber), 0);
  const normalizedUrl = normalizeSocialUrl(payload.platformKey, payload.rawUrlOrHandle);
  const record: ProjectSocialLink = {
    id: `soc-${Date.now()}`,
    projectId: payload.projectId || null,
    platformKey: payload.platformKey,
    name: payload.name.trim(),
    url: normalizedUrl,
    rawHandleOrNumber: payload.rawUrlOrHandle.trim() || null,
    logoUrl: payload.logoUrl ?? null,
    placements: payload.placements?.length ? payload.placements : ["footer"],
    serialNumber: payload.serialNumber && payload.serialNumber >= 1 ? payload.serialNumber : maxSn + 1,
    isActive: payload.isActive ?? true,
    openInNewTab: payload.openInNewTab ?? true,
    createdAt: now,
    updatedAt: now,
  };
  pbStore.socialLinks.push(record);
  persistSocialLinksToDisk();
  return record;
}

export function updateSocialLink(
  id: string,
  payload: Partial<ProjectSocialLink> & { rawUrlOrHandle?: string }
): ProjectSocialLink | null {
  syncSocialLinksFromDisk();
  const idx = pbStore.socialLinks.findIndex((l) => l.id === id);
  if (idx < 0) return null;
  const cur = pbStore.socialLinks[idx];
  const nextPlatform = payload.platformKey ?? cur.platformKey;
  const nextRaw = payload.rawUrlOrHandle ?? payload.url ?? cur.url;
  const updated: ProjectSocialLink = {
    ...cur,
    ...payload,
    platformKey: nextPlatform,
    url: payload.rawUrlOrHandle ? normalizeSocialUrl(nextPlatform, nextRaw) : (payload.url ?? cur.url),
    rawHandleOrNumber: payload.rawUrlOrHandle ?? payload.rawHandleOrNumber ?? cur.rawHandleOrNumber,
    updatedAt: new Date().toISOString(),
  };
  pbStore.socialLinks[idx] = updated;
  persistSocialLinksToDisk();
  return updated;
}

export function reorderSocialLinks(items: Array<{ id: string; serialNumber: number }>) {
  syncSocialLinksFromDisk();
  const map = new Map(items.map((i) => [i.id, i.serialNumber]));
  pbStore.socialLinks.forEach((l) => {
    if (map.has(l.id)) l.serialNumber = map.get(l.id)!;
  });
  persistSocialLinksToDisk();
  return getSocialLinks();
}

export function deleteSocialLink(id: string): boolean {
  syncSocialLinksFromDisk();
  const before = pbStore.socialLinks.length;
  pbStore.socialLinks = pbStore.socialLinks.filter((l) => l.id !== id);
  const removed = pbStore.socialLinks.length < before;
  if (removed) persistSocialLinksToDisk();
  return removed;
}

export function bulkActionSocialLinks(
  ids: string[],
  action: "activate" | "deactivate" | "delete"
): number {
  syncSocialLinksFromDisk();
  const idSet = new Set(ids);
  if (action === "delete") {
    const before = pbStore.socialLinks.length;
    pbStore.socialLinks = pbStore.socialLinks.filter((l) => !idSet.has(l.id));
    const deleted = before - pbStore.socialLinks.length;
    if (deleted > 0) persistSocialLinksToDisk();
    return deleted;
  }
  let count = 0;
  pbStore.socialLinks.forEach((l) => {
    if (idSet.has(l.id)) {
      l.isActive = action === "activate";
      l.updatedAt = new Date().toISOString();
      count += 1;
    }
  });
  if (count > 0) persistSocialLinksToDisk();
  return count;
}

export function exportSocialLinksCsv(params?: {
  search?: string;
  projectId?: string;
  status?: "all" | "active" | "inactive";
}): string {
  const items = getSocialLinks(params);
  const headers = ["S.N", "ID", "Platform", "Name", "URL", "Scope", "Placements", "Status"];
  const esc = (v: string | number) => `"${String(v).replace(/"/g, '""')}"`;
  const rows = items.map((l) =>
    [
      l.serialNumber,
      l.id,
      l.platformKey,
      l.name,
      l.url,
      l.projectId ?? "Global",
      l.placements.join("; "),
      l.isActive ? "Active" : "Inactive",
    ]
      .map(esc)
      .join(",")
  );
  return [headers.join(","), ...rows].join("\n");
}

export function getPublicSocialLinks(slug?: string | null, placement?: SocialPlacement | null) {
  syncPbCoreFromDisk();
  syncSocialLinksFromDisk();
  const project = slug ? pbStore.projects.find((p) => p.slug === slug) : null;
  let links = pbStore.socialLinks
    .filter((l) => l.isActive && (l.projectId === null || (project && l.projectId === project.id)))
    .sort((a, b) => a.serialNumber - b.serialNumber);

  if (placement) {
    links = links.filter((l) => l.placements.includes(placement));
  }
  return links;
}
