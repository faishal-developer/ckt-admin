import fs from "node:fs";
import path from "node:path";
import {
  AdminHeroBanner,
  AdminHeroVideo,
  CreateHeroBannerDto,
  CreateHeroVideoDto,
  HomeHeroAdminResponse,
  UpdateHeroBannerDto,
  UpdateHeroVideoDto,
} from "@/types/home-hero";
import { getYouTubeThumbnailUrl, normalizeYouTubeUrl, parseYouTubeVideoId } from "@/lib/youtube";
import { INITIAL_HERO_BANNERS, INITIAL_HERO_VIDEOS } from "./homeHeroSeed";

const nowIso = () => new Date().toISOString();

interface HomeHeroStore {
  banners: AdminHeroBanner[];
  videos: AdminHeroVideo[];
}

const STORE_FILE = path.join(process.cwd(), ".data", "home-hero.json");

const globalForHero = globalThis as unknown as {
  __cktHomeHeroStore?: HomeHeroStore;
};

function readPersistedStore(): HomeHeroStore | null {
  try {
    if (!fs.existsSync(STORE_FILE)) return null;
    const raw = fs.readFileSync(STORE_FILE, "utf-8");
    const parsed = JSON.parse(raw) as Partial<HomeHeroStore>;
    if (Array.isArray(parsed.banners) && Array.isArray(parsed.videos)) {
      return { banners: parsed.banners, videos: parsed.videos };
    }
  } catch {
    // Ignore corrupt or unavailable cache and fall back to seed
  }
  return null;
}

function persistStore(store: HomeHeroStore): void {
  try {
    fs.mkdirSync(path.dirname(STORE_FILE), { recursive: true });
    fs.writeFileSync(STORE_FILE, JSON.stringify(store, null, 2), "utf-8");
  } catch {
    // Safe fallback if filesystem is read-only
  }
}

function getStore(): HomeHeroStore {
  if (!globalForHero.__cktHomeHeroStore) {
    const persisted = readPersistedStore();
    globalForHero.__cktHomeHeroStore = persisted ?? {
      banners: [...INITIAL_HERO_BANNERS],
      videos: [...INITIAL_HERO_VIDEOS],
    };
    if (!persisted) {
      persistStore(globalForHero.__cktHomeHeroStore);
    }
  }
  return globalForHero.__cktHomeHeroStore;
}

export const homeHeroAdminService = {
  getAll(): HomeHeroAdminResponse {
    const store = getStore();
    return {
      banners: [...store.banners].sort((a, b) => a.sortOrder - b.sortOrder),
      videos: [...store.videos].sort((a, b) => a.sortOrder - b.sortOrder),
    };
  },

  getPublicHeroData() {
    const store = getStore();
    const banners = store.banners
      .filter((b) => b.isActive)
      .sort((a, b) => a.sortOrder - b.sortOrder)
      .map((b) => ({
        id: b.id,
        title: b.title,
        imageUrl: b.imageUrl,
        link: b.link,
        ctaText: b.ctaText,
        openInNewTab: b.openInNewTab,
        sortOrder: b.sortOrder,
        isActive: b.isActive,
      }));

    const videos = store.videos
      .filter((v) => v.isActive)
      .sort((a, b) => a.sortOrder - b.sortOrder)
      .map((v) => ({
        id: v.id,
        title: v.title,
        youtubeUrl: v.youtubeUrl,
        youtubeId: v.youtubeId,
        thumbnailUrl:
          v.useCustomThumbnail && v.customThumbnailUrl
            ? v.customThumbnailUrl
            : getYouTubeThumbnailUrl(v.youtubeId),
        customThumbnailUrl: v.customThumbnailUrl,
        sortOrder: v.sortOrder,
        isActive: v.isActive,
      }));

    return { banners, videos };
  },

  createBanner(dto: CreateHeroBannerDto): AdminHeroBanner {
    const store = getStore();
    const imageUrl = dto.imageUrl?.trim();
    if (!imageUrl) {
      throw new Error("Banner image URL is required.");
    }

    const maxOrder = store.banners.reduce((max, b) => Math.max(max, b.sortOrder), 0);
    const timestamp = nowIso();
    const created: AdminHeroBanner = {
      id: `banner-${Date.now()}`,
      title: dto.title?.trim() || "",
      imageUrl,
      link: dto.link?.trim() || "#",
      ctaText: dto.ctaText?.trim() || undefined,
      openInNewTab: Boolean(dto.openInNewTab),
      sortOrder: maxOrder + 1,
      isActive: dto.isActive ?? true,
      createdAt: timestamp,
      updatedAt: timestamp,
    };
    store.banners.push(created);
    persistStore(store);
    return created;
  },

  updateBanner(id: string, dto: UpdateHeroBannerDto): AdminHeroBanner {
    const store = getStore();
    const idx = store.banners.findIndex((b) => b.id === id);
    if (idx === -1) {
      throw new Error("Banner not found.");
    }

    const current = store.banners[idx];
    const nextImage = dto.imageUrl !== undefined ? dto.imageUrl.trim() : current.imageUrl;
    if (!nextImage) {
      throw new Error("Banner image URL cannot be empty.");
    }

    const updated: AdminHeroBanner = {
      ...current,
      title: dto.title !== undefined ? dto.title.trim() : current.title,
      imageUrl: nextImage,
      link: dto.link !== undefined ? dto.link.trim() || "#" : current.link,
      ctaText: dto.ctaText !== undefined ? dto.ctaText.trim() || undefined : current.ctaText,
      openInNewTab: dto.openInNewTab !== undefined ? dto.openInNewTab : current.openInNewTab,
      isActive: dto.isActive !== undefined ? dto.isActive : current.isActive,
      updatedAt: nowIso(),
    };
    store.banners[idx] = updated;
    persistStore(store);
    return updated;
  },

  deleteBanner(id: string): void {
    const store = getStore();
    const next = store.banners.filter((b) => b.id !== id);
    if (next.length === store.banners.length) {
      throw new Error("Banner not found.");
    }
    store.banners = next
      .sort((a, b) => a.sortOrder - b.sortOrder)
      .map((b, i) => ({ ...b, sortOrder: i + 1 }));
    persistStore(store);
  },

  reorderBanners(ids: string[]): AdminHeroBanner[] {
    const store = getStore();
    const map = new Map(store.banners.map((b) => [b.id, b]));
    const reordered: AdminHeroBanner[] = [];

    ids.forEach((id) => {
      const item = map.get(id);
      if (item) {
        reordered.push(item);
        map.delete(id);
      }
    });

    // Preserve any remaining items not included in ids
    for (const remaining of map.values()) {
      reordered.push(remaining);
    }

    const timestamp = nowIso();
    store.banners = reordered.map((b, index) => ({
      ...b,
      sortOrder: index + 1,
      updatedAt: timestamp,
    }));
    persistStore(store);
    return store.banners;
  },

  createVideo(dto: CreateHeroVideoDto): AdminHeroVideo {
    const store = getStore();
    const title = dto.title?.trim();
    if (!title) {
      throw new Error("Video title is required.");
    }

    const youtubeId = parseYouTubeVideoId(dto.youtubeUrl || "");
    if (!youtubeId) {
      throw new Error("Please enter a valid YouTube video URL or 11-character video ID.");
    }

    const useCustom = Boolean(dto.useCustomThumbnail && dto.customThumbnailUrl?.trim());
    const customThumb = dto.customThumbnailUrl?.trim() || undefined;
    const thumbnailUrl = useCustom && customThumb ? customThumb : getYouTubeThumbnailUrl(youtubeId);
    const maxOrder = store.videos.reduce((max, v) => Math.max(max, v.sortOrder), 0);
    const timestamp = nowIso();

    const created: AdminHeroVideo = {
      id: `vid-${Date.now()}`,
      title,
      youtubeUrl: normalizeYouTubeUrl(youtubeId),
      youtubeId,
      thumbnailUrl,
      customThumbnailUrl: customThumb,
      useCustomThumbnail: useCustom,
      sortOrder: maxOrder + 1,
      isActive: dto.isActive ?? true,
      createdAt: timestamp,
      updatedAt: timestamp,
    };
    store.videos.push(created);
    persistStore(store);
    return created;
  },

  updateVideo(id: string, dto: UpdateHeroVideoDto): AdminHeroVideo {
    const store = getStore();
    const idx = store.videos.findIndex((v) => v.id === id);
    if (idx === -1) {
      throw new Error("Video not found.");
    }

    const current = store.videos[idx];
    let youtubeId = current.youtubeId;
    let youtubeUrl = current.youtubeUrl;

    if (dto.youtubeUrl !== undefined) {
      const parsed = parseYouTubeVideoId(dto.youtubeUrl);
      if (!parsed) {
        throw new Error("Please enter a valid YouTube video URL or 11-character video ID.");
      }
      youtubeId = parsed;
      youtubeUrl = normalizeYouTubeUrl(parsed);
    }

    const nextTitle = dto.title !== undefined ? dto.title.trim() : current.title;
    if (!nextTitle) {
      throw new Error("Video title cannot be empty.");
    }

    const useCustom =
      dto.useCustomThumbnail !== undefined ? dto.useCustomThumbnail : current.useCustomThumbnail;
    const customThumb =
      dto.customThumbnailUrl !== undefined
        ? dto.customThumbnailUrl.trim() || undefined
        : current.customThumbnailUrl;

    const thumbnailUrl =
      useCustom && customThumb ? customThumb : getYouTubeThumbnailUrl(youtubeId);

    const updated: AdminHeroVideo = {
      ...current,
      title: nextTitle,
      youtubeUrl,
      youtubeId,
      thumbnailUrl,
      customThumbnailUrl: customThumb,
      useCustomThumbnail: Boolean(useCustom && customThumb),
      isActive: dto.isActive !== undefined ? dto.isActive : current.isActive,
      updatedAt: nowIso(),
    };
    store.videos[idx] = updated;
    persistStore(store);
    return updated;
  },

  deleteVideo(id: string): void {
    const store = getStore();
    const next = store.videos.filter((v) => v.id !== id);
    if (next.length === store.videos.length) {
      throw new Error("Video not found.");
    }
    store.videos = next
      .sort((a, b) => a.sortOrder - b.sortOrder)
      .map((v, i) => ({ ...v, sortOrder: i + 1 }));
    persistStore(store);
  },

  reorderVideos(ids: string[]): AdminHeroVideo[] {
    const store = getStore();
    const map = new Map(store.videos.map((v) => [v.id, v]));
    const reordered: AdminHeroVideo[] = [];

    ids.forEach((id) => {
      const item = map.get(id);
      if (item) {
        reordered.push(item);
        map.delete(id);
      }
    });

    for (const remaining of map.values()) {
      reordered.push(remaining);
    }

    const timestamp = nowIso();
    store.videos = reordered.map((v, index) => ({
      ...v,
      sortOrder: index + 1,
      updatedAt: timestamp,
    }));
    persistStore(store);
    return store.videos;
  },
};
