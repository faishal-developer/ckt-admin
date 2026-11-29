"use client";

import React from "react";
import { ArrowDown, ArrowUp, ExternalLink, Image as ImageIcon, Pencil, Trash2 } from "lucide-react";
import { AdminHeroBanner } from "@/types/home-hero";

interface BannerListTableProps {
  banners: AdminHeroBanner[];
  isSaving: boolean;
  onEdit: (banner: AdminHeroBanner) => void;
  onDelete: (banner: AdminHeroBanner) => void;
  onToggleActive: (banner: AdminHeroBanner) => void;
  onMove: (index: number, direction: -1 | 1) => void;
}

export function BannerListTable({
  banners,
  isSaving,
  onEdit,
  onDelete,
  onToggleActive,
  onMove,
}: BannerListTableProps) {
  if (banners.length === 0) {
    return (
      <div className="rounded-[8px] border border-dashed border-[#D1D5DB] bg-white p-10 text-center">
        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#F1F4F7] text-[#6B7280]">
          <ImageIcon className="h-6 w-6" />
        </div>
        <h3 className="text-sm font-semibold text-[#111827]">No sliding banners yet</h3>
        <p className="mt-1 text-xs text-[#6B7280]">
          Click &ldquo;+ Add Banner&rdquo; to publish your first homepage promotional slide.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-[8px] border border-[#E5E7EB] bg-white shadow-xs">
      <table className="w-full min-w-[780px] border-collapse text-left text-sm">
        <thead>
          <tr className="border-b border-[#E5E7EB] bg-[#F8FAFC] text-[11px] font-semibold uppercase tracking-wider text-[#6B7280]">
            <th className="px-4 py-3 w-24">Order</th>
            <th className="px-4 py-3 w-44">Preview</th>
            <th className="px-4 py-3">Title &amp; CTA</th>
            <th className="px-4 py-3">Redirect Link</th>
            <th className="px-4 py-3 w-28">Status</th>
            <th className="px-4 py-3 w-28 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#E5E7EB]">
          {banners.map((banner, index) => (
            <tr key={banner.id} className="hover:bg-[#F9FAFB] transition-colors">
              <td className="px-4 py-3">
                <div className="flex items-center gap-1.5">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded bg-[#F1F4F7] text-xs font-semibold text-[#374151]">
                    {index + 1}
                  </span>
                  <div className="flex flex-col">
                    <button
                      type="button"
                      disabled={index === 0 || isSaving}
                      onClick={() => onMove(index, -1)}
                      aria-label={`Move banner ${index + 1} up`}
                      className="rounded p-0.5 text-[#6B7280] hover:bg-[#E5E7EB] hover:text-[#111827] disabled:opacity-30 cursor-pointer"
                    >
                      <ArrowUp className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={index === banners.length - 1 || isSaving}
                      onClick={() => onMove(index, 1)}
                      aria-label={`Move banner ${index + 1} down`}
                      className="rounded p-0.5 text-[#6B7280] hover:bg-[#E5E7EB] hover:text-[#111827] disabled:opacity-30 cursor-pointer"
                    >
                      <ArrowDown className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </td>
              <td className="px-4 py-3">
                <div className="relative h-14 w-36 overflow-hidden rounded-[6px] border border-[#E5E7EB] bg-[#F1F4F7]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={banner.imageUrl}
                    alt={banner.title || "Banner preview"}
                    className="h-full w-full object-cover"
                  />
                </div>
              </td>
              <td className="px-4 py-3">
                <p className="font-medium text-[#111827]">
                  {banner.title || <span className="italic text-[#9CA3AF]">Untitled banner</span>}
                </p>
                {banner.ctaText && (
                  <span className="mt-1 inline-block rounded-full bg-[#EFF6FF] px-2 py-0.5 text-[11px] font-medium text-[#1877F2]">
                    {banner.ctaText}
                  </span>
                )}
              </td>
              <td className="px-4 py-3">
                <div className="flex items-center gap-1.5 text-xs text-[#4B5563]">
                  <span className="max-w-[220px] truncate font-mono">{banner.link || "#"}</span>
                  {banner.openInNewTab && (
                    <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#9CA3AF]" />
                  )}
                </div>
              </td>
              <td className="px-4 py-3">
                <button
                  type="button"
                  role="switch"
                  aria-checked={banner.isActive}
                  disabled={isSaving}
                  onClick={() => onToggleActive(banner)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer ${
                    banner.isActive ? "bg-[#1877F2]" : "bg-[#D1D5DB]"
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      banner.isActive ? "translate-x-6" : "translate-x-1"
                    }`}
                  />
                </button>
              </td>
              <td className="px-4 py-3 text-right">
                <div className="inline-flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => onEdit(banner)}
                    aria-label="Edit banner"
                    className="rounded-[6px] p-1.5 text-[#4B5563] hover:bg-[#F1F4F7] hover:text-[#1877F2] cursor-pointer"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(banner)}
                    aria-label="Delete banner"
                    className="rounded-[6px] p-1.5 text-[#4B5563] hover:bg-[#FEF2F2] hover:text-[#DC2626] cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
