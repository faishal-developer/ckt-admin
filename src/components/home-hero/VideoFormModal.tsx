"use client";

import React, { useMemo, useState } from "react";
import { Image as ImageIcon, Play, X } from "lucide-react";
import { AdminHeroVideo, CreateHeroVideoDto } from "@/types/home-hero";
import { getYouTubeThumbnailUrl, parseYouTubeVideoId } from "@/lib/youtube";
import { MediaCenterModal } from "@/components/products/add-product/MediaCenterModal";

interface VideoFormModalProps {
  isOpen: boolean;
  initialVideo: AdminHeroVideo | null;
  isSaving: boolean;
  onClose: () => void;
  onSubmit: (dto: CreateHeroVideoDto) => Promise<void>;
}

export function VideoFormModal({
  isOpen,
  initialVideo,
  isSaving,
  onClose,
  onSubmit,
}: VideoFormModalProps) {
  const [title, setTitle] = useState(initialVideo?.title ?? "");
  const [youtubeUrl, setYoutubeUrl] = useState(initialVideo?.youtubeUrl ?? "");
  const [useCustomThumbnail, setUseCustomThumbnail] = useState(
    initialVideo?.useCustomThumbnail ?? false
  );
  const [customThumbnailUrl, setCustomThumbnailUrl] = useState(
    initialVideo?.customThumbnailUrl ?? ""
  );
  const [isActive, setIsActive] = useState(initialVideo?.isActive ?? true);
  const [mediaOpen, setMediaOpen] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const parsedId = useMemo(() => parseYouTubeVideoId(youtubeUrl), [youtubeUrl]);

  if (!isOpen) return null;

  const previewThumbnail =
    useCustomThumbnail && customThumbnailUrl.trim()
      ? customThumbnailUrl.trim()
      : parsedId
        ? getYouTubeThumbnailUrl(parsedId)
        : "";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setFormError("Video title is required.");
      return;
    }
    if (!parsedId) {
      setFormError(
        "Invalid YouTube URL. Supported formats: watch?v=, youtu.be/, shorts/, embed/, or 11-char ID."
      );
      return;
    }
    setFormError(null);
    await onSubmit({
      title: title.trim(),
      youtubeUrl: youtubeUrl.trim(),
      useCustomThumbnail,
      customThumbnailUrl: customThumbnailUrl.trim() || undefined,
      isActive,
    });
  };

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
        <div className="w-full max-w-xl rounded-[10px] border border-[#E5E7EB] bg-white shadow-xl">
          <div className="flex items-center justify-between border-b border-[#E5E7EB] px-5 py-4">
            <h2 className="text-base font-semibold text-[#111827]">
              {initialVideo ? "Edit YouTube Video" : "Add YouTube Video"}
            </h2>
            <button
              type="button"
              onClick={onClose}
              className="rounded-full p-1 text-[#6B7280] hover:bg-[#F1F4F7] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 p-5">
            {formError && (
              <div className="rounded-[6px] border border-[#FCA5A5] bg-[#FEF2F2] px-3 py-2 text-xs text-[#B91C1C]">
                {formError}
              </div>
            )}

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#374151]">
                Video Title <span className="text-[#DC2626]">*</span>
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Arduino Obstacle Avoiding Robot Tutorial"
                className="w-full rounded-[6px] border border-[#D1D5DB] px-3 py-2 text-sm focus:border-[#1877F2] focus:outline-hidden"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#374151]">
                YouTube URL or Video ID <span className="text-[#DC2626]">*</span>
              </label>
              <input
                type="text"
                value={youtubeUrl}
                onChange={(e) => setYoutubeUrl(e.target.value)}
                placeholder="https://www.youtube.com/watch?v=... or https://youtu.be/..."
                className="w-full rounded-[6px] border border-[#D1D5DB] px-3 py-2 text-sm font-mono focus:border-[#1877F2] focus:outline-hidden"
              />
              {youtubeUrl.trim() && (
                <p
                  className={`mt-1 text-[11px] ${
                    parsedId ? "text-[#059669]" : "text-[#DC2626]"
                  }`}
                >
                  {parsedId
                    ? `Detected YouTube ID: ${parsedId}`
                    : "Could not parse a valid YouTube video ID."}
                </p>
              )}
            </div>

            <div>
              <label className="inline-flex items-center gap-2 text-xs font-medium text-[#374151] cursor-pointer">
                <input
                  type="checkbox"
                  checked={useCustomThumbnail}
                  onChange={(e) => setUseCustomThumbnail(e.target.checked)}
                  className="h-4 w-4 rounded border-[#D1D5DB] text-[#1877F2]"
                />
                Override auto-parsed YouTube thumbnail with a custom image
              </label>

              {useCustomThumbnail && (
                <div className="mt-2 flex gap-2">
                  <input
                    type="text"
                    value={customThumbnailUrl}
                    onChange={(e) => setCustomThumbnailUrl(e.target.value)}
                    placeholder="https://... custom thumbnail URL"
                    className="flex-1 rounded-[6px] border border-[#D1D5DB] px-3 py-2 text-sm focus:border-[#1877F2] focus:outline-hidden"
                  />
                  <button
                    type="button"
                    onClick={() => setMediaOpen(true)}
                    className="inline-flex items-center gap-1.5 rounded-[6px] border border-[#D1D5DB] bg-[#F9FAFB] px-3 py-2 text-xs font-medium text-[#374151] hover:bg-[#F1F4F7] cursor-pointer"
                  >
                    <ImageIcon className="h-4 w-4" />
                    Media Center
                  </button>
                </div>
              )}
            </div>

            {previewThumbnail && (
              <div className="relative aspect-video w-56 overflow-hidden rounded-[6px] border border-[#E5E7EB] bg-neutral-900">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={previewThumbnail}
                  alt={title || "Video thumbnail preview"}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/25">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-black/60 text-white">
                    <Play className="h-4 w-4 fill-white translate-x-0.5" />
                  </div>
                </div>
              </div>
            )}

            <label className="inline-flex items-center gap-2 text-xs font-medium text-[#374151] cursor-pointer">
              <input
                type="checkbox"
                checked={isActive}
                onChange={(e) => setIsActive(e.target.checked)}
                className="h-4 w-4 rounded border-[#D1D5DB] text-[#1877F2]"
              />
              Active on Storefront
            </label>

            <div className="flex items-center justify-end gap-2 border-t border-[#E5E7EB] pt-4">
              <button
                type="button"
                onClick={onClose}
                className="rounded-[6px] border border-[#D1D5DB] px-4 py-2 text-xs font-semibold text-[#374151] hover:bg-[#F9FAFB] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isSaving}
                className="rounded-[6px] bg-[#1877F2] px-4 py-2 text-xs font-semibold text-white hover:bg-[#166FE5] disabled:opacity-60 cursor-pointer"
              >
                {isSaving ? "Saving..." : initialVideo ? "Save Changes" : "Add Video"}
              </button>
            </div>
          </form>
        </div>
      </div>

      <MediaCenterModal
        isOpen={mediaOpen}
        onClose={() => setMediaOpen(false)}
        filterType="image"
        onSelectMedia={(asset) => setCustomThumbnailUrl(asset.url)}
      />
    </>
  );
}
