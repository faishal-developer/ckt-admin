"use client";

import { useCallback, useState } from "react";
import {
  AdminHeroBanner,
  AdminHeroVideo,
  CreateHeroBannerDto,
  CreateHeroVideoDto,
  UpdateHeroBannerDto,
  UpdateHeroVideoDto,
} from "@/types/home-hero";
import { homeHeroAdminService } from "@/services/homeHeroAdminService";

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
      const data = homeHeroAdminService.getAll();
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
      const created = homeHeroAdminService.createBanner(dto);
      setBanners((prev) => [...prev, created].sort((a, b) => a.sortOrder - b.sortOrder));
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
      const updated = homeHeroAdminService.updateBanner(id, dto);
      if (!updated) throw new Error("Banner not found.");
      setBanners((prev) => prev.map((b) => (b.id === id ? updated : b)));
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
      homeHeroAdminService.deleteBanner(id);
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
      const next = homeHeroAdminService.reorderBanners(ids);
      setBanners(next);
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
      const created = homeHeroAdminService.createVideo(dto);
      setVideos((prev) => [...prev, created].sort((a, b) => a.sortOrder - b.sortOrder));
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
      const updated = homeHeroAdminService.updateVideo(id, dto);
      if (!updated) throw new Error("Video not found.");
      setVideos((prev) => prev.map((v) => (v.id === id ? updated : v)));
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
      homeHeroAdminService.deleteVideo(id);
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
      const next = homeHeroAdminService.reorderVideos(ids);
      setVideos(next);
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
