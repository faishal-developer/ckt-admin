"use client";

import React, { useState } from "react";
import { Image as ImageIcon, X } from "lucide-react";
import { AdminHeroBanner, CreateHeroBannerDto } from "@/types/home-hero";
import { MediaCenterModal } from "@/components/products/add-product/MediaCenterModal";

interface BannerFormModalProps {
  isOpen: boolean;
  initialBanner: AdminHeroBanner | null;
  isSaving: boolean;
  onClose: () => void;
  onSubmit: (dto: CreateHeroBannerDto) => Promise<void>;
}

export function BannerFormModal({
  isOpen,
  initialBanner,
  isSaving,
  onClose,
  onSubmit,
}: BannerFormModalProps) {
  const [title, setTitle] = useState(initialBanner?.title ?? "");
  const [imageUrl, setImageUrl] = useState(initialBanner?.imageUrl ?? "");
  const [link, setLink] = useState(initialBanner?.link ?? "/products");
  const [ctaText, setCtaText] = useState(initialBanner?.ctaText ?? "");
  const [openInNewTab, setOpenInNewTab] = useState(initialBanner?.openInNewTab ?? false);
  const [isActive, setIsActive] = useState(initialBanner?.isActive ?? true);
  const [mediaOpen, setMediaOpen] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!imageUrl.trim()) {
      setFormError("Banner image URL is required.");
      return;
    }
    setFormError(null);
    await onSubmit({
      title: title.trim(),
      imageUrl: imageUrl.trim(),
      link: link.trim() || "#",
      ctaText: ctaText.trim() || undefined,
      openInNewTab,
      isActive,
    });
  };

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
        <div className="w-full max-w-xl rounded-[10px] border border-[#E5E7EB] bg-white shadow-xl">
          <div className="flex items-center justify-between border-b border-[#E5E7EB] px-5 py-4">
            <h2 className="text-base font-semibold text-[#111827]">
              {initialBanner ? "Edit Sliding Banner" : "Add Sliding Banner"}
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
                Banner Image <span className="text-[#DC2626]">*</span>
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="https://... or select from Media Center"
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
              {imageUrl.trim() && (
                <div className="mt-2 relative aspect-[1000/400] w-full overflow-hidden rounded-[6px] border border-[#E5E7EB] bg-[#F1F4F7]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={imageUrl}
                    alt={title || "Banner preview"}
                    className="h-full w-full object-cover"
                  />
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#374151]">
                  Banner Title (Optional)
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Robotics Kits & Sensors"
                  className="w-full rounded-[6px] border border-[#D1D5DB] px-3 py-2 text-sm focus:border-[#1877F2] focus:outline-hidden"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#374151]">
                  CTA Badge Text (Optional)
                </label>
                <input
                  type="text"
                  value={ctaText}
                  onChange={(e) => setCtaText(e.target.value)}
                  placeholder="e.g., Shop Now"
                  className="w-full rounded-[6px] border border-[#D1D5DB] px-3 py-2 text-sm focus:border-[#1877F2] focus:outline-hidden"
                />
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-[#374151]">
                Redirect Link
              </label>
              <input
                type="text"
                value={link}
                onChange={(e) => setLink(e.target.value)}
                placeholder="/products?category=robotics or https://..."
                className="w-full rounded-[6px] border border-[#D1D5DB] px-3 py-2 text-sm font-mono focus:border-[#1877F2] focus:outline-hidden"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <label className="inline-flex items-center gap-2 text-xs font-medium text-[#374151] cursor-pointer">
                <input
                  type="checkbox"
                  checked={openInNewTab}
                  onChange={(e) => setOpenInNewTab(e.target.checked)}
                  className="h-4 w-4 rounded border-[#D1D5DB] text-[#1877F2]"
                />
                Open redirect link in new tab
              </label>

              <label className="inline-flex items-center gap-2 text-xs font-medium text-[#374151] cursor-pointer">
                <input
                  type="checkbox"
                  checked={isActive}
                  onChange={(e) => setIsActive(e.target.checked)}
                  className="h-4 w-4 rounded border-[#D1D5DB] text-[#1877F2]"
                />
                Active on Storefront
              </label>
            </div>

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
                {isSaving ? "Saving..." : initialBanner ? "Save Changes" : "Create Banner"}
              </button>
            </div>
          </form>
        </div>
      </div>

      <MediaCenterModal
        isOpen={mediaOpen}
        onClose={() => setMediaOpen(false)}
        filterType="image"
        onSelectMedia={(asset) => setImageUrl(asset.url)}
      />
    </>
  );
}
