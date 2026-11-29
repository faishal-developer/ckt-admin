"use client";

import React from "react";
import { ArrowDown, ArrowUp, Pencil, Play, Trash2, Video } from "lucide-react";
import { AdminHeroVideo } from "@/types/home-hero";

interface VideoListTableProps {
  videos: AdminHeroVideo[];
  isSaving: boolean;
  onEdit: (video: AdminHeroVideo) => void;
  onDelete: (video: AdminHeroVideo) => void;
  onToggleActive: (video: AdminHeroVideo) => void;
  onMove: (index: number, direction: -1 | 1) => void;
}

export function VideoListTable({
  videos,
  isSaving,
  onEdit,
  onDelete,
  onToggleActive,
  onMove,
}: VideoListTableProps) {
  if (videos.length === 0) {
    return (
      <div className="rounded-[8px] border border-dashed border-[#D1D5DB] bg-white p-10 text-center">
        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#F1F4F7] text-[#6B7280]">
          <Video className="h-6 w-6" />
        </div>
        <h3 className="text-sm font-semibold text-[#111827]">No YouTube videos yet</h3>
        <p className="mt-1 text-xs text-[#6B7280]">
          Click &ldquo;+ Add Video&rdquo; to feature tutorial or product showcase videos on the homepage.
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
            <th className="px-4 py-3 w-40">Thumbnail</th>
            <th className="px-4 py-3">Video Title</th>
            <th className="px-4 py-3">YouTube ID / URL</th>
            <th className="px-4 py-3 w-28">Status</th>
            <th className="px-4 py-3 w-28 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#E5E7EB]">
          {videos.map((video, index) => (
            <tr key={video.id} className="hover:bg-[#F9FAFB] transition-colors">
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
                      aria-label={`Move video ${index + 1} up`}
                      className="rounded p-0.5 text-[#6B7280] hover:bg-[#E5E7EB] hover:text-[#111827] disabled:opacity-30 cursor-pointer"
                    >
                      <ArrowUp className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={index === videos.length - 1 || isSaving}
                      onClick={() => onMove(index, 1)}
                      aria-label={`Move video ${index + 1} down`}
                      className="rounded p-0.5 text-[#6B7280] hover:bg-[#E5E7EB] hover:text-[#111827] disabled:opacity-30 cursor-pointer"
                    >
                      <ArrowDown className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </td>
              <td className="px-4 py-3">
                <div className="relative h-14 w-28 overflow-hidden rounded-[6px] border border-[#E5E7EB] bg-neutral-900">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={video.thumbnailUrl}
                    alt={video.title}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/25">
                    <div className="flex h-6 w-6 items-center justify-center rounded-full bg-black/60 text-white">
                      <Play className="h-3 w-3 fill-white translate-x-0.5" />
                    </div>
                  </div>
                </div>
              </td>
              <td className="px-4 py-3">
                <p className="font-medium text-[#111827]">{video.title}</p>
                {video.useCustomThumbnail && (
                  <span className="mt-1 inline-block rounded bg-[#FEF3C7] px-1.5 py-0.5 text-[10px] font-medium text-[#92400E]">
                    Custom Thumbnail
                  </span>
                )}
              </td>
              <td className="px-4 py-3">
                <div className="space-y-0.5">
                  <span className="inline-block rounded bg-[#F1F4F7] px-2 py-0.5 text-xs font-mono font-medium text-[#111827]">
                    {video.youtubeId}
                  </span>
                  <p className="max-w-[240px] truncate text-[11px] text-[#6B7280]">
                    {video.youtubeUrl}
                  </p>
                </div>
              </td>
              <td className="px-4 py-3">
                <button
                  type="button"
                  role="switch"
                  aria-checked={video.isActive}
                  disabled={isSaving}
                  onClick={() => onToggleActive(video)}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors cursor-pointer ${
                    video.isActive ? "bg-[#1877F2]" : "bg-[#D1D5DB]"
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      video.isActive ? "translate-x-6" : "translate-x-1"
                    }`}
                  />
                </button>
              </td>
              <td className="px-4 py-3 text-right">
                <div className="inline-flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => onEdit(video)}
                    aria-label="Edit video"
                    className="rounded-[6px] p-1.5 text-[#4B5563] hover:bg-[#F1F4F7] hover:text-[#1877F2] cursor-pointer"
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onDelete(video)}
                    aria-label="Delete video"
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
