"use client";

import React, { useState } from "react";
import { MoreVertical, Pencil, Share2 } from "lucide-react";
import { SOCIAL_PLATFORM_PRESETS } from "./socialLinkPresets";
import { BuildProject, ProjectSocialLink } from "./types";

interface SocialLinksTableProps {
  links: ProjectSocialLink[];
  projects: BuildProject[];
  selectedIds: string[];
  loading: boolean;
  onToggleSelect: (id: string) => void;
  onToggleSelectAll: () => void;
  onToggleStatus: (link: ProjectSocialLink) => void;
  onCommitSn: (link: ProjectSocialLink, nextSn: number) => void;
  onCopyUrl: (url: string) => void;
  onEdit: (link: ProjectSocialLink) => void;
  onDuplicate: (link: ProjectSocialLink) => void;
  onDelete: (link: ProjectSocialLink) => void;
}

export const SocialLinksTable: React.FC<SocialLinksTableProps> = ({
  links,
  projects,
  selectedIds,
  loading,
  onToggleSelect,
  onToggleSelectAll,
  onToggleStatus,
  onCommitSn,
  onCopyUrl,
  onEdit,
  onDuplicate,
  onDelete,
}) => {
  const [editingSnId, setEditingSnId] = useState<string | null>(null);
  const [snDraft, setSnDraft] = useState("");
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);

  const allSelected = links.length > 0 && links.every((l) => selectedIds.includes(l.id));

  const commitSn = (link: ProjectSocialLink) => {
    const num = Number(snDraft);
    if (Number.isFinite(num) && num >= 1 && num !== link.serialNumber) {
      onCommitSn(link, Math.floor(num));
    }
    setEditingSnId(null);
  };

  return (
    <div className="w-full overflow-x-auto no-scrollbar">
      <div className="min-w-[1000px] flex flex-col gap-1">
        <div className="h-[42px] bg-[#F9FAFB] border border-[#9CA3AF] rounded-[5px] px-3 grid grid-cols-[44px_60px_260px_80px_1fr_105px_130px] items-center text-xs font-bold text-[#4D4D4D]">
          <div className="flex items-center justify-center">
            <input
              type="checkbox"
              checked={allSelected}
              onChange={onToggleSelectAll}
              className="w-[20px] h-[20px] rounded-[5px] accent-[#1877F2] cursor-pointer"
            />
          </div>
          <div className="text-center">S.N</div>
          <div>Social Media</div>
          <div className="text-center">Logo</div>
          <div>URL</div>
          <div className="text-center">Status</div>
          <div className="text-center">Action</div>
        </div>

        {loading ? (
          <div className="h-48 rounded bg-white border-2 border-[#E2E8F0] animate-pulse" />
        ) : links.length === 0 ? (
          <div className="py-12 text-center bg-white border-2 border-dashed border-[#E2E8F0] rounded-[4px] text-xs text-[#9CA3AF]">
            No social media links found.
          </div>
        ) : (
          links.map((link) => {
            const preset =
              SOCIAL_PLATFORM_PRESETS.find((p) => p.key === link.platformKey) ??
              SOCIAL_PLATFORM_PRESETS[0];
            const projName = link.projectId
              ? projects.find((p) => p.id === link.projectId)?.name ?? link.projectId
              : "Global";

            return (
              <div
                key={link.id}
                className="min-h-[108px] bg-white border-2 border-[#E2E8F0] rounded-[4px] px-3 py-2 grid grid-cols-[44px_60px_260px_80px_1fr_105px_130px] items-center gap-2"
              >
                <div className="flex items-center justify-center">
                  <input
                    type="checkbox"
                    checked={selectedIds.includes(link.id)}
                    onChange={() => onToggleSelect(link.id)}
                    className="w-[20px] h-[20px] rounded-[5px] accent-[#1877F2] cursor-pointer"
                  />
                </div>

                {/* S.N Badge */}
                <div className="flex items-center justify-center">
                  {editingSnId === link.id ? (
                    <input
                      type="number"
                      min={1}
                      autoFocus
                      value={snDraft}
                      onChange={(e) => setSnDraft(e.target.value)}
                      onBlur={() => commitSn(link)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") commitSn(link);
                        if (e.key === "Escape") setEditingSnId(null);
                      }}
                      className="w-11 h-7 text-center text-xs font-bold border border-[#1877F2] rounded"
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingSnId(link.id);
                        setSnDraft(String(link.serialNumber));
                      }}
                      className="w-[25px] h-[26px] rounded-[5px] bg-[#EEEEEE] text-xs font-bold text-[#4D4D4D] flex items-center justify-center cursor-pointer hover:border hover:border-[#1877F2]"
                    >
                      {link.serialNumber}
                    </button>
                  )}
                </div>

                {/* Social Media Name + Scope & Placements */}
                <div className="min-w-0 pr-2">
                  <p className="text-sm font-bold text-[#4D4D4D] truncate">{link.name}</p>
                  <div className="flex flex-wrap items-center gap-1 mt-1">
                    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-[#E2EDF4] text-[#1877F2]">
                      {projName}
                    </span>
                    {link.placements.map((pl) => (
                      <span
                        key={pl}
                        className="text-[10px] px-1.5 py-0.5 rounded bg-[#F1F4F7] text-[#4D4D4D]"
                      >
                        {pl.replace("_", " ")}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Logo */}
                <div className="flex items-center justify-center">
                  <div className="w-[49px] h-[49px] rounded-[5px] bg-[#F2F2F2] border border-[#4D4D4D] overflow-hidden flex items-center justify-center">
                    {link.logoUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={link.logoUrl} alt={link.name} className="w-full h-full object-contain" />
                    ) : (
                      <span
                        className="w-8 h-8 rounded-full text-white text-[11px] font-extrabold flex items-center justify-center"
                        style={{ backgroundColor: preset.brandColor }}
                      >
                        {preset.badgeText}
                      </span>
                    )}
                  </div>
                </div>

                {/* URL */}
                <div className="min-w-0 pr-3">
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-medium text-[#4D4D4D] hover:text-[#1877F2] hover:underline truncate block"
                  >
                    {link.url}
                  </a>
                </div>

                {/* Status Toggle */}
                <div className="flex items-center justify-center">
                  <button
                    type="button"
                    onClick={() => onToggleStatus(link)}
                    className="relative w-[75px] h-[30px] rounded-full bg-white border border-[#4D4D4D] flex items-center px-1 cursor-pointer"
                  >
                    <span
                      className={`w-[22px] h-[22px] rounded-full transition-transform ${
                        link.isActive ? "translate-x-[43px] bg-[#25D366]" : "translate-x-0 bg-[#FF3300]"
                      }`}
                    />
                  </button>
                </div>

                {/* Action Cluster */}
                <div className="flex items-center justify-center gap-2 relative">
                  <button
                    type="button"
                    onClick={() => onCopyUrl(link.url)}
                    title="Copy Link"
                    className="w-[30px] h-[30px] rounded-[5px] bg-[#F8F6F6] hover:bg-[#E2EDF4] flex items-center justify-center text-[#4D4D4D] cursor-pointer"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onEdit(link)}
                    title="Edit Link"
                    className="w-[30px] h-[30px] rounded-[5px] bg-[#F8F6F6] hover:bg-[#E2EDF4] flex items-center justify-center text-[#4D4D4D] cursor-pointer"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setOpenMenuId((cur) => (cur === link.id ? null : link.id))}
                    title="More actions"
                    className="w-[30px] h-[30px] rounded-[5px] bg-[#F8F6F6] hover:bg-[#E2EDF4] flex items-center justify-center text-[#4D4D4D] cursor-pointer"
                  >
                    <MoreVertical className="w-3.5 h-3.5" />
                  </button>

                  {openMenuId === link.id && (
                    <div className="absolute right-0 top-[34px] z-30 w-44 bg-white border border-[#9CA3AF] rounded-[5px] shadow-lg overflow-hidden text-xs">
                      <a
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setOpenMenuId(null)}
                        className="block px-3 py-2 text-[#4D4D4D] hover:bg-[#F1F4F7]"
                      >
                        Open Link in New Tab
                      </a>
                      <button
                        type="button"
                        onClick={() => {
                          setOpenMenuId(null);
                          onDuplicate(link);
                        }}
                        className="w-full text-left px-3 py-2 text-[#4D4D4D] hover:bg-[#F1F4F7] cursor-pointer"
                      >
                        Duplicate
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setOpenMenuId(null);
                          onDelete(link);
                        }}
                        className="w-full text-left px-3 py-2 text-[#FF3300] font-semibold hover:bg-[#FF3300]/10 cursor-pointer"
                      >
                        Delete
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
