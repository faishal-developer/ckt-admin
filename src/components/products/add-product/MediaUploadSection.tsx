// admin/src/components/products/add-product/MediaUploadSection.tsx
"use client";

import React, { useState } from "react";
import {
  ImagePlus,
  FolderPlus,
  Folder,
  Trash2,
  Video as VideoIcon,
  Play,
} from "lucide-react";
import { MediaAsset } from "./types";
import { MediaCenterModal } from "./MediaCenterModal";

const YoutubeIcon: React.FC<{ className?: string }> = ({ className = "w-5 h-5" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  </svg>
);

interface MediaUploadSectionProps {
  images: Array<{ slotIndex: number; url: string; altText?: string }>;
  alternativeText: string;
  videoFileUrl?: string;
  videoFileName?: string;
  videoYoutubeUrl?: string;
  videoTitle?: string;
  videoAltText?: string;
  onChangeField: (field: string, value: unknown) => void;
}

export const MediaUploadSection: React.FC<MediaUploadSectionProps> = ({
  images,
  alternativeText,
  videoFileUrl,
  videoFileName,
  videoYoutubeUrl,
  videoTitle,
  videoAltText,
  onChangeField,
}) => {
  const [isMediaCenterOpen, setIsMediaCenterOpen] = useState(false);
  const [mediaTarget, setMediaTarget] = useState<"image-slot" | "video">("image-slot");
  const [activeSlotTarget, setActiveSlotTarget] = useState<number>(0);

  // Helper to extract YouTube embed URL
  const getYoutubeEmbedUrl = (url?: string) => {
    if (!url) return null;
    const match = url.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([\w-]{11})/);
    return match ? `https://www.youtube.com/embed/${match[1]}` : null;
  };

  const youtubeEmbedUrl = getYoutubeEmbedUrl(videoYoutubeUrl);

  const handleImageUpload = (slotIndex: number, file: File) => {
    const url = URL.createObjectURL(file);
    const existing = images.filter((img) => img.slotIndex !== slotIndex);
    onChangeField("images", [...existing, { slotIndex, url, altText: alternativeText }]);
  };

  const handleRemoveImage = (slotIndex: number, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = images.filter((img) => img.slotIndex !== slotIndex);
    onChangeField("images", updated);
  };

  const handleSelectFromMediaCenter = (asset: MediaAsset) => {
    if (mediaTarget === "image-slot") {
      const existing = images.filter((img) => img.slotIndex !== activeSlotTarget);
      onChangeField("images", [...existing, { slotIndex: activeSlotTarget, url: asset.url }]);
    } else if (mediaTarget === "video") {
      onChangeField("videoFileUrl", asset.url);
      onChangeField("videoFileName", asset.name);
    }
  };

  const openMediaCenterForSlot = (slotIndex: number) => {
    setMediaTarget("image-slot");
    setActiveSlotTarget(slotIndex);
    setIsMediaCenterOpen(true);
  };

  const openMediaCenterForVideo = () => {
    setMediaTarget("video");
    setIsMediaCenterOpen(true);
  };

  const getImageAtSlot = (slotIndex: number) => {
    return images.find((img) => img.slotIndex === slotIndex);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-[5px] p-5 shadow-xs">
      <h2 className="text-base font-bold text-[#4D4D4D] mb-4">Image * & Video</h2>

      {/* A. Product Images */}
      <div className="mb-6">
        <label className="block text-xs font-semibold text-[#4D4D4D] mb-2">
          Image * (First slot is Primary Thumbnail)
        </label>

        <div className="bg-[#F1F4F7] border border-dashed border-slate-200 rounded-[5px] p-5">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            {/* 4 Image Slots */}
            <div className="flex flex-wrap items-center gap-4">
              {[0, 1, 2, 3].map((slotIdx) => {
                const img = getImageAtSlot(slotIdx);
                const isThumbnail = slotIdx === 0;

                return (
                  <div key={slotIdx} className="flex flex-col items-center">
                    {isThumbnail && (
                      <span className="text-[11px] font-bold text-[#1877F2] mb-1">
                        Thumbnail Img *
                      </span>
                    )}
                    {!isThumbnail && <span className="h-[17px] mb-1" />}

                    <div
                      onClick={() => openMediaCenterForSlot(slotIdx)}
                      className={`relative w-[100px] h-[100px] rounded-[5px] bg-[#E2E8F0] flex flex-col items-center justify-center cursor-pointer overflow-hidden transition-all group ${
                        isThumbnail
                          ? "border-2 border-dashed border-slate-300 hover:border-[#1877F2]"
                          : "border-2 border-solid border-slate-300 hover:border-[#1877F2]"
                      }`}
                    >
                      {img ? (
                        <>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={img.url}
                            alt={`Product Slot ${slotIdx + 1}`}
                            className="w-full h-full object-cover"
                          />
                          <button
                            type="button"
                            onClick={(e) => handleRemoveImage(slotIdx, e)}
                            className="absolute top-1 right-1 w-6 h-6 rounded-full bg-red-600 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-xs"
                            title="Remove image"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </>
                      ) : (
                        <div className="flex flex-col items-center text-[#4D4D4D] group-hover:text-[#1877F2]">
                          <ImagePlus className="w-6 h-6 stroke-[1.75]" />
                          <span className="text-[10px] mt-1 font-semibold">Slot {slotIdx + 1}</span>
                        </div>
                      )}

                      {/* Native file input overlay */}
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) handleImageUpload(slotIdx, file);
                        }}
                        className="absolute inset-0 opacity-0 cursor-pointer"
                        title="Click to upload"
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right-Side Action Stack (w-[142px]) */}
            <div className="w-[142px] shrink-0 flex flex-col gap-2">
              <label className="h-[30px] bg-white border border-slate-200 hover:border-[#1877F2] rounded-[5px] flex items-center justify-center gap-1.5 text-xs font-semibold text-[#4D4D4D] cursor-pointer transition-colors shadow-2xs">
                <FolderPlus className="w-3.5 h-3.5 text-[#1877F2]" />
                <span>Upload</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleImageUpload(0, file);
                  }}
                  className="hidden"
                />
              </label>

              <button
                type="button"
                onClick={() => openMediaCenterForSlot(0)}
                className="h-[30px] bg-white border border-slate-200 hover:border-[#1877F2] rounded-[5px] flex items-center justify-center gap-1.5 text-xs font-semibold text-[#4D4D4D] cursor-pointer transition-colors shadow-2xs"
              >
                <Folder className="w-3.5 h-3.5 text-[#1877F2]" />
                <span>Media Center</span>
              </button>
            </div>
          </div>

          {/* Bottom Input: Alternative Text */}
          <div className="mt-4 pt-3 border-t border-slate-200/40">
            <input
              type="text"
              value={alternativeText}
              onChange={(e) => onChangeField("alternativeText", e.target.value)}
              placeholder="Alternative Text (Alt text for SEO & image accessibility)"
              className="w-full h-[40px] bg-white border border-slate-200 rounded-[5px] px-3 text-xs text-[#4D4D4D] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#1877F2] transition-colors"
            />
          </div>
        </div>
      </div>

      {/* B. Video & Live Preview (2-Column Grid) */}
      <div>
        <label className="block text-xs font-semibold text-[#4D4D4D] mb-2">
          Video & Live Preview
        </label>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Left Column: Video Controls */}
          <div className="bg-[#F1F4F7] rounded-[5px] p-5 space-y-4">
            {/* Top row: Video File Dropzone + Action Stack */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <VideoIcon className="w-6 h-6 text-[#4D4D4D] shrink-0" />
                <label className="relative w-[240px] h-[68px] bg-[#E2E8F0] border border-dashed border-slate-300 hover:border-[#1877F2] rounded-[5px] flex flex-col items-center justify-center cursor-pointer transition-colors px-2 text-center">
                  <span className="text-xs font-semibold text-[#4D4D4D]">
                    {videoFileName ? videoFileName : "Add Video File"}
                  </span>
                  <span className="text-[10px] text-[#9CA3AF]">MP4, WEBM (Max 50MB)</span>
                  <input
                    type="file"
                    accept="video/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        onChangeField("videoFileUrl", URL.createObjectURL(file));
                        onChangeField("videoFileName", file.name);
                      }
                    }}
                    className="hidden"
                  />
                </label>
              </div>

              {/* Action Buttons */}
              <div className="w-[142px] shrink-0 flex flex-col gap-1.5">
                <label className="h-[30px] bg-white border border-slate-200 hover:border-[#1877F2] rounded-[5px] flex items-center justify-center gap-1.5 text-xs font-semibold text-[#4D4D4D] cursor-pointer transition-colors shadow-2xs">
                  <FolderPlus className="w-3.5 h-3.5 text-[#1877F2]" />
                  <span>Upload</span>
                  <input
                    type="file"
                    accept="video/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        onChangeField("videoFileUrl", URL.createObjectURL(file));
                        onChangeField("videoFileName", file.name);
                      }
                    }}
                    className="hidden"
                  />
                </label>
                <button
                  type="button"
                  onClick={openMediaCenterForVideo}
                  className="h-[30px] bg-white border border-slate-200 hover:border-[#1877F2] rounded-[5px] flex items-center justify-center gap-1.5 text-xs font-semibold text-[#4D4D4D] cursor-pointer transition-colors shadow-2xs"
                >
                  <Folder className="w-3.5 h-3.5 text-[#1877F2]" />
                  <span>Media Center</span>
                </button>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex-1 h-[1px] bg-[#9CA3AF]/40" />
              <span className="text-xs font-semibold text-[#4D4D4D]">Or</span>
              <div className="flex-1 h-[1px] bg-[#9CA3AF]/40" />
            </div>

            {/* YouTube Link Row */}
            <div>
              <div className="relative flex items-center">
                <div className="absolute left-3 flex items-center pointer-events-none text-[#4D4D4D]">
                  <YoutubeIcon className="w-5 h-5 text-[#4D4D4D]" />
                </div>
                <input
                  type="url"
                  value={videoYoutubeUrl || ""}
                  onChange={(e) => onChangeField("videoYoutubeUrl", e.target.value)}
                  placeholder="Paste YouTube Link (e.g. https://www.youtube.com/watch?v=...)"
                  className="w-full h-[50px] bg-white border border-slate-200 rounded-[5px] pl-11 pr-3 text-xs text-[#4D4D4D] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#1877F2] transition-colors"
                />
              </div>
            </div>

            {/* Video Title */}
            <div>
              <label className="block text-xs font-semibold text-[#4D4D4D] mb-1">Video Title</label>
              <input
                type="text"
                value={videoTitle || ""}
                onChange={(e) => onChangeField("videoTitle", e.target.value)}
                placeholder="Product introduction or tutorial video title"
                className="w-full h-[50px] bg-white border border-slate-200 rounded-[5px] px-3 text-xs text-[#4D4D4D] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#1877F2] transition-colors"
              />
            </div>

            {/* Video Alternative Text */}
            <div>
              <label className="block text-xs font-semibold text-[#4D4D4D] mb-1">
                Alternative Text
              </label>
              <textarea
                value={videoAltText || ""}
                onChange={(e) => onChangeField("videoAltText", e.target.value)}
                placeholder="Describe video content for accessibility"
                className="w-full h-[70px] bg-white border border-slate-200 rounded-[5px] p-2.5 text-xs text-[#4D4D4D] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#1877F2] resize-y transition-colors"
              />
            </div>
          </div>

          {/* Right Column: Live Preview Card (h-[350px]) */}
          <div className="bg-[#F1F4F7] rounded-[5px] min-h-[350px] flex flex-col items-center justify-center p-3 border border-[#E2E8F0] relative overflow-hidden">
            {youtubeEmbedUrl ? (
              <iframe
                src={youtubeEmbedUrl}
                title="Product YouTube Video Preview"
                className="w-full h-full rounded-[4px] min-h-[320px]"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : videoFileUrl ? (
              <video
                src={videoFileUrl}
                controls
                className="w-full h-full max-h-[320px] rounded-[4px] object-contain bg-black/90"
              />
            ) : (
              <div className="flex flex-col items-center justify-center text-center p-6">
                <div className="w-16 h-16 rounded-full bg-white border-2 border-[#0C3B79] flex items-center justify-center shadow-md mb-3">
                  <Play className="w-8 h-8 text-[#0C3B79] fill-[#0C3B79]/20 ml-1 stroke-[2]" />
                </div>
                <p className="text-xs font-bold text-[#4D4D4D] mb-1">No Video Attached</p>
                <p className="text-[11px] text-[#9CA3AF] max-w-[220px]">
                  Upload an MP4 video file or paste a YouTube URL on the left to see the live player preview here.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Media Center Modal */}
      <MediaCenterModal
        isOpen={isMediaCenterOpen}
        onClose={() => setIsMediaCenterOpen(false)}
        onSelectMedia={handleSelectFromMediaCenter}
        filterType={mediaTarget === "video" ? "video" : "image"}
      />
    </div>
  );
};
