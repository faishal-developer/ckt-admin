import { ProjectSocialLink, SocialPlacement, SocialPlatformKey } from "./types";

export interface SocialPlatformPreset {
  key: SocialPlatformKey;
  label: string;
  badgeText: string;
  brandColor: string;
  urlHint: string;
}

export const SOCIAL_PLATFORM_PRESETS: SocialPlatformPreset[] = [
  { key: "facebook_page", label: "Facebook Page", badgeText: "FB", brandColor: "#1877F2", urlHint: "https://facebook.com/yourpage" },
  { key: "facebook_group", label: "Facebook Group", badgeText: "FG", brandColor: "#1877F2", urlHint: "https://facebook.com/groups/yourgroup" },
  { key: "youtube", label: "YouTube", badgeText: "YT", brandColor: "#FF0000", urlHint: "https://youtube.com/@yourchannel" },
  { key: "whatsapp", label: "WhatsApp", badgeText: "WA", brandColor: "#25D366", urlHint: "01712345678 or https://wa.me/88017..." },
  { key: "messenger", label: "Messenger", badgeText: "MS", brandColor: "#0084FF", urlHint: "username or https://m.me/username" },
  { key: "instagram", label: "Instagram", badgeText: "IG", brandColor: "#E4405F", urlHint: "https://instagram.com/yourhandle" },
  { key: "tiktok", label: "TikTok", badgeText: "TT", brandColor: "#000000", urlHint: "https://tiktok.com/@yourhandle" },
  { key: "twitter_x", label: "Twitter (X)", badgeText: "X", brandColor: "#111827", urlHint: "https://x.com/yourhandle" },
  { key: "linkedin", label: "LinkedIn", badgeText: "IN", brandColor: "#0A66C2", urlHint: "https://linkedin.com/company/yourco" },
  { key: "telegram", label: "Telegram", badgeText: "TG", brandColor: "#26A5E4", urlHint: "@username or https://t.me/username" },
  { key: "imo", label: "Imo", badgeText: "IM", brandColor: "#00AFF0", urlHint: "01712345678 or https://imo.im/..." },
  { key: "pinterest", label: "Pinterest", badgeText: "PT", brandColor: "#E60023", urlHint: "https://pinterest.com/yourhandle" },
  { key: "custom", label: "Custom Platform", badgeText: "WEB", brandColor: "#1877F2", urlHint: "https://..." },
];

export const SOCIAL_PLACEMENT_OPTIONS: Array<{ key: SocialPlacement; label: string }> = [
  { key: "header", label: "Storefront Header" },
  { key: "footer", label: "Storefront Footer" },
  { key: "builder_support", label: "Project Builder Support Bar" },
  { key: "quote_invoice", label: "Build Quote / Invoice Share" },
];

export function normalizeSocialUrl(platformKey: SocialPlatformKey, rawInput: string): string {
  const trimmed = rawInput.trim();
  if (!trimmed) return "";
  if (/^https?:\/\//i.test(trimmed)) return trimmed;

  if (platformKey === "whatsapp") {
    const digits = trimmed.replace(/[^\d+]/g, "");
    const normalized = digits.startsWith("01") ? `88${digits}` : digits.replace(/^\+/, "");
    return `https://wa.me/${normalized}`;
  }
  if (platformKey === "messenger") {
    return `https://m.me/${trimmed.replace(/^@/, "")}`;
  }
  if (platformKey === "telegram") {
    return `https://t.me/${trimmed.replace(/^@/, "")}`;
  }
  if (platformKey === "imo") {
    const digits = trimmed.replace(/[^\d+]/g, "");
    const normalized = digits.startsWith("01") ? `+88${digits}` : digits;
    return `https://imo.im/${normalized}`;
  }
  return `https://${trimmed}`;
}

const ts = "2026-11-28T08:00:00Z";

export const INITIAL_SOCIAL_LINKS: ProjectSocialLink[] = [
  { id: "soc-1", projectId: null, platformKey: "facebook_page", name: "Facebook Page", url: "https://facebook.com/circuitpointbd", rawHandleOrNumber: "circuitpointbd", logoUrl: null, placements: ["header", "footer", "builder_support"], serialNumber: 1, isActive: true, openInNewTab: true, createdAt: ts, updatedAt: ts },
  { id: "soc-2", projectId: "proj-drone", platformKey: "facebook_group", name: "Drone Builders BD Group", url: "https://facebook.com/groups/dronebuildersbd", rawHandleOrNumber: "dronebuildersbd", logoUrl: null, placements: ["builder_support"], serialNumber: 2, isActive: true, openInNewTab: true, createdAt: ts, updatedAt: ts },
  { id: "soc-3", projectId: null, platformKey: "youtube", name: "YouTube", url: "https://youtube.com/@circuitpointbd", rawHandleOrNumber: "@circuitpointbd", logoUrl: null, placements: ["header", "footer", "builder_support"], serialNumber: 3, isActive: true, openInNewTab: true, createdAt: ts, updatedAt: ts },
  { id: "soc-4", projectId: null, platformKey: "whatsapp", name: "WhatsApp Support", url: "https://wa.me/8801712345678", rawHandleOrNumber: "01712345678", logoUrl: null, placements: ["header", "builder_support", "quote_invoice"], serialNumber: 4, isActive: true, openInNewTab: true, createdAt: ts, updatedAt: ts },
  { id: "soc-5", projectId: null, platformKey: "messenger", name: "Messenger", url: "https://m.me/circuitpointbd", rawHandleOrNumber: "circuitpointbd", logoUrl: null, placements: ["builder_support"], serialNumber: 5, isActive: true, openInNewTab: true, createdAt: ts, updatedAt: ts },
  { id: "soc-6", projectId: null, platformKey: "instagram", name: "Instagram", url: "https://instagram.com/circuitpointbd", rawHandleOrNumber: "circuitpointbd", logoUrl: null, placements: ["footer"], serialNumber: 6, isActive: true, openInNewTab: true, createdAt: ts, updatedAt: ts },
  { id: "soc-7", projectId: null, platformKey: "twitter_x", name: "Twitter (X)", url: "https://x.com/circuitpointbd", rawHandleOrNumber: "circuitpointbd", logoUrl: null, placements: ["footer"], serialNumber: 7, isActive: true, openInNewTab: true, createdAt: ts, updatedAt: ts },
  { id: "soc-8", projectId: null, platformKey: "telegram", name: "Telegram", url: "https://t.me/circuitpointbd", rawHandleOrNumber: "@circuitpointbd", logoUrl: null, placements: ["builder_support", "footer"], serialNumber: 8, isActive: true, openInNewTab: true, createdAt: ts, updatedAt: ts },
  { id: "soc-9", projectId: null, platformKey: "tiktok", name: "TikTok", url: "https://tiktok.com/@circuitpointbd", rawHandleOrNumber: "@circuitpointbd", logoUrl: null, placements: ["footer"], serialNumber: 9, isActive: false, openInNewTab: true, createdAt: ts, updatedAt: ts },
  { id: "soc-10", projectId: null, platformKey: "linkedin", name: "LinkedIn", url: "https://linkedin.com/company/circuitpointbd", rawHandleOrNumber: "circuitpointbd", logoUrl: null, placements: ["footer"], serialNumber: 10, isActive: true, openInNewTab: true, createdAt: ts, updatedAt: ts },
  { id: "soc-11", projectId: null, platformKey: "pinterest", name: "Pinterest", url: "https://pinterest.com/circuitpointbd", rawHandleOrNumber: "circuitpointbd", logoUrl: null, placements: ["footer"], serialNumber: 11, isActive: false, openInNewTab: true, createdAt: ts, updatedAt: ts },
];
