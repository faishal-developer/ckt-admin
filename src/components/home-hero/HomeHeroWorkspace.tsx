"use client";

import React, { useEffect, useState } from "react";
import { Image as ImageIcon, Plus, Video, AlertCircle, X } from "lucide-react";
import { useHomeHeroStore } from "@/store/useHomeHeroStore";
import {
  AdminHeroBanner,
  AdminHeroVideo,
  CreateHeroBannerDto,
  CreateHeroVideoDto,
} from "@/types/home-hero";
import { BannerListTable } from "./BannerListTable";
import { VideoListTable } from "./VideoListTable";
import { BannerFormModal } from "./BannerFormModal";
import { VideoFormModal } from "./VideoFormModal";

export function HomeHeroWorkspace() {
  const {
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
  } = useHomeHeroStore();

  const [bannerModalOpen, setBannerModalOpen] = useState(false);
  const [editingBanner, setEditingBanner] = useState<AdminHeroBanner | null>(null);
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [editingVideo, setEditingVideo] = useState<AdminHeroVideo | null>(null);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  const activeBannersCount = banners.filter((b) => b.isActive).length;
  const activeVideosCount = videos.filter((v) => v.isActive).length;

  const handleMoveBanner = async (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= banners.length) return;
    const nextIds = banners.map((b) => b.id);
    const [moved] = nextIds.splice(index, 1);
    nextIds.splice(target, 0, moved);
    await reorderBanners(nextIds);
  };

  const handleMoveVideo = async (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= videos.length) return;
    const nextIds = videos.map((v) => v.id);
    const [moved] = nextIds.splice(index, 1);
    nextIds.splice(target, 0, moved);
    await reorderVideos(nextIds);
  };

  const handleBannerSubmit = async (dto: CreateHeroBannerDto) => {
    const ok = editingBanner
      ? await updateBanner(editingBanner.id, dto)
      : await createBanner(dto);
    if (ok) {
      setBannerModalOpen(false);
      setEditingBanner(null);
    }
  };

  const handleVideoSubmit = async (dto: CreateHeroVideoDto) => {
    const ok = editingVideo
      ? await updateVideo(editingVideo.id, dto)
      : await createVideo(dto);
    if (ok) {
      setVideoModalOpen(false);
      setEditingVideo(null);
    }
  };

  return (
    <div className="mx-auto w-full max-w-[1140px] space-y-5 px-4 py-6">
      {/* Header */}
      <div className="flex flex-col gap-4 rounded-[10px] border border-[#E5E7EB] bg-white p-5 sm:flex-row sm:items-center sm:justify-between shadow-xs">
        <div>
          <h1 className="text-lg font-bold text-[#111827]">
            Home Page Banner &amp; Video Showcase
          </h1>
          <p className="mt-1 text-xs text-[#6B7280]">
            Manage sliding promotional banners and featured YouTube videos displayed on the storefront homepage.
          </p>
          <div className="mt-2.5 flex flex-wrap items-center gap-2 text-xs">
            <span className="inline-flex items-center gap-1 rounded-full bg-[#EFF6FF] px-2.5 py-0.5 font-medium text-[#1877F2]">
              Active Banners: {activeBannersCount} / {banners.length}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-[#ECFDF5] px-2.5 py-0.5 font-medium text-[#059669]">
              Active Videos: {activeVideosCount} / {videos.length}
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            if (activeTab === "banners") {
              setEditingBanner(null);
              setBannerModalOpen(true);
            } else {
              setEditingVideo(null);
              setVideoModalOpen(true);
            }
          }}
          className="inline-flex items-center justify-center gap-1.5 rounded-[8px] bg-[#1877F2] px-4 py-2.5 text-xs font-semibold text-white shadow-xs hover:bg-[#166FE5] transition-colors cursor-pointer shrink-0"
        >
          <Plus className="h-4 w-4" />
          {activeTab === "banners" ? "Add Banner" : "Add Video"}
        </button>
      </div>

      {/* Error Alert */}
      {error && (
        <div className="flex items-center justify-between rounded-[8px] border border-[#FCA5A5] bg-[#FEF2F2] px-4 py-3 text-xs text-[#B91C1C]">
          <div className="flex items-center gap-2">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>{error}</span>
          </div>
          <button type="button" onClick={clearError} className="p-0.5 hover:opacity-75 cursor-pointer">
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-[#E5E7EB]">
        <button
          type="button"
          onClick={() => setActiveTab("banners")}
          className={`inline-flex items-center gap-2 border-b-2 px-4 py-2.5 text-sm font-semibold transition-colors cursor-pointer ${
            activeTab === "banners"
              ? "border-[#1877F2] text-[#1877F2]"
              : "border-transparent text-[#6B7280] hover:text-[#111827]"
          }`}
        >
          <ImageIcon className="h-4 w-4" />
          Sliding Banners ({banners.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("videos")}
          className={`inline-flex items-center gap-2 border-b-2 px-4 py-2.5 text-sm font-semibold transition-colors cursor-pointer ${
            activeTab === "videos"
              ? "border-[#1877F2] text-[#1877F2]"
              : "border-transparent text-[#6B7280] hover:text-[#111827]"
          }`}
        >
          <Video className="h-4 w-4" />
          YouTube Videos ({videos.length})
        </button>
      </div>

      {/* Content */}
      {isLoading ? (
        <div className="h-64 rounded-[8px] bg-[#F1F4F7] animate-pulse" />
      ) : activeTab === "banners" ? (
        <BannerListTable
          banners={banners}
          isSaving={isSaving}
          onEdit={(banner) => {
            setEditingBanner(banner);
            setBannerModalOpen(true);
          }}
          onDelete={(banner) => {
            if (window.confirm(`Delete banner "${banner.title || banner.id}"?`)) {
              deleteBanner(banner.id);
            }
          }}
          onToggleActive={(banner) => updateBanner(banner.id, { isActive: !banner.isActive })}
          onMove={handleMoveBanner}
        />
      ) : (
        <VideoListTable
          videos={videos}
          isSaving={isSaving}
          onEdit={(video) => {
            setEditingVideo(video);
            setVideoModalOpen(true);
          }}
          onDelete={(video) => {
            if (window.confirm(`Delete video "${video.title}"?`)) {
              deleteVideo(video.id);
            }
          }}
          onToggleActive={(video) => updateVideo(video.id, { isActive: !video.isActive })}
          onMove={handleMoveVideo}
        />
      )}

      {/* Modals */}
      {bannerModalOpen && (
        <BannerFormModal
          key={editingBanner?.id ?? "new-banner"}
          isOpen={bannerModalOpen}
          initialBanner={editingBanner}
          isSaving={isSaving}
          onClose={() => {
            setBannerModalOpen(false);
            setEditingBanner(null);
          }}
          onSubmit={handleBannerSubmit}
        />
      )}

      {videoModalOpen && (
        <VideoFormModal
          key={editingVideo?.id ?? "new-video"}
          isOpen={videoModalOpen}
          initialVideo={editingVideo}
          isSaving={isSaving}
          onClose={() => {
            setVideoModalOpen(false);
            setEditingVideo(null);
          }}
          onSubmit={handleVideoSubmit}
        />
      )}
    </div>
  );
}
