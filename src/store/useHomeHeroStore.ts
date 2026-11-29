"use client";

import { useCallback, useState } from "react";
import {
  AdminHeroBanner,
  AdminHeroVideo,
  CreateHeroBannerDto,
  CreateHeroVideoDto,
  HomeHeroAdminResponse,
  UpdateHeroBannerDto,
  UpdateHeroVideoDto,
} from "@/types/home-hero";

export function useHomeHeroStore() {
  const [banners, setBanners] = useState<AdminHeroBanner[]>([]);
  const [videos, setVideos] = useState<AdminHeroVideo[]>([]);
  const [activeTab, setActiveTab] = useState<"banners" | "videos">("banners");
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const clearError = useCallback(() => setError(null), []);

  const fetchAll = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/home-hero", { cache: "no-store" });
      if (!res.ok) throw new Error("Failed to load home hero items.");
      const data: HomeHeroAdminResponse = await res.json();
      setBanners(data.banners ?? []);
      setVideos(data.videos ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load home hero items.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  const createBanner = useCallback(async (dto: CreateHeroBannerDto) => {
    setIsSaving(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/home-hero/banners", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dto),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Failed to create banner.");
      setBanners((prev) => [...prev, json].sort((a, b) => a.sortOrder - b.sortOrder));
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create banner.");
      return false;
    } finally {
      setIsSaving(false);
    }
  }, []);

  const updateBanner = useCallback(async (id: string, dto: UpdateHeroBannerDto) => {
    setIsSaving(true);
    setError(null);
    try {
      const res = await fetch(`/api/admin/home-hero/banners/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dto),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Failed to update banner.");
      setBanners((prev) => prev.map((b) => (b.id === id ? json : b)));
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update banner.");
      return false;
    } finally {
      setIsSaving(false);
    }
  }, []);

  const deleteBanner = useCallback(async (id: string) => {
    setIsSaving(true);
    setError(null);
    try {
      const res = await fetch(`/api/admin/home-hero/banners/${id}`, { method: "DELETE" });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Failed to delete banner.");
      setBanners((prev) =>
        prev.filter((b) => b.id !== id).map((b, i) => ({ ...b, sortOrder: i + 1 }))
      );
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete banner.");
      return false;
    } finally {
      setIsSaving(false);
    }
  }, []);

  const reorderBanners = useCallback(async (ids: string[]) => {
    setIsSaving(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/home-hero/banners/reorder", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ids }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Failed to reorder banners.");
      setBanners(json.banners);
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to reorder banners.");
      return false;
    } finally {
      setIsSaving(false);
    }
  }, []);

  const createVideo = useCallback(async (dto: CreateHeroVideoDto) => {
    setIsSaving(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/home-hero/videos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dto),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Failed to create video.");
      setVideos((prev) => [...prev, json].sort((a, b) => a.sortOrder - b.sortOrder));
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create video.");
      return false;
    } finally {
      setIsSaving(false);
    }
  }, []);

  const updateVideo = useCallback(async (id: string, dto: UpdateHeroVideoDto) => {
    setIsSaving(true);
    setError(null);
    try {
      const res = await fetch(`/api/admin/home-hero/videos/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dto),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Failed to update video.");
      setVideos((prev) => prev.map((v) => (v.id === id ? json : v)));
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update video.");
      return false;
    } finally {
      setIsSaving(false);
    }
  }, []);

  const deleteVideo = useCallback(async (id: string) => {
    setIsSaving(true);
    setError(null);
    try {
      const res = await fetch(`/api/admin/home-hero/videos/${id}`, { method: "DELETE" });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Failed to delete video.");
      setVideos((prev) =>
        prev.filter((v) => v.id !== id).map((v, i) => ({ ...v, sortOrder: i + 1 }))
      );
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete video.");
      return false;
    } finally {
      setIsSaving(false);
    }
  }, []);

  const reorderVideos = useCallback(async (ids: string[]) => {
    setIsSaving(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/home-hero/videos/reorder", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ids }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Failed to reorder videos.");
      setVideos(json.videos);
      return true;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to reorder videos.");
      return false;
    } finally {
      setIsSaving(false);
    }
  }, []);

  return {
    banners,
    videos,
    activeTab,
    isLoading,
    isSaving,
    error,
    setActiveTab,
    clearError,
    fetchAll,
    createBanner,
    updateBanner,
    deleteBanner,
    reorderBanners,
    createVideo,
    updateVideo,
    deleteVideo,
    reorderVideos,
  };
}
