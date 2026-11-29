"use client";

import React, { useEffect, useMemo, useState } from "react";
import { X } from "lucide-react";
import {
  normalizeSocialUrl,
  SOCIAL_PLACEMENT_OPTIONS,
  SOCIAL_PLATFORM_PRESETS,
} from "./socialLinkPresets";
import {
  BuildProject,
  ProjectSocialLink,
  SocialPlacement,
  SocialPlatformKey,
} from "./types";
import { MediaIconPicker } from "./MediaIconPicker";

interface AddEditSocialLinkModalProps {
  isOpen: boolean;
  editingLink: ProjectSocialLink | null;
  projects: BuildProject[];
  defaultProjectId?: string;
  onClose: () => void;
  onSaved: () => Promise<void>;
}

export const AddEditSocialLinkModal: React.FC<AddEditSocialLinkModalProps> = ({
  isOpen,
  editingLink,
  projects,
  defaultProjectId = "",
  onClose,
  onSaved,
}) => {
  const [platformKey, setPlatformKey] = useState<SocialPlatformKey>("facebook_page");
  const [name, setName] = useState("Facebook Page");
  const [rawUrlOrHandle, setRawUrlOrHandle] = useState("");
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const [projectId, setProjectId] = useState<string>("");
  const [placements, setPlacements] = useState<SocialPlacement[]>(["footer", "builder_support"]);
  const [serialNumber, setSerialNumber] = useState<number>(1);
  const [isActive, setIsActive] = useState(true);
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setErrorMsg(null);
    if (editingLink) {
      setPlatformKey(editingLink.platformKey);
      setName(editingLink.name);
      setRawUrlOrHandle(editingLink.rawHandleOrNumber || editingLink.url);
      setLogoUrl(editingLink.logoUrl);
      setProjectId(editingLink.projectId ?? "");
      setPlacements(editingLink.placements);
      setSerialNumber(editingLink.serialNumber);
      setIsActive(editingLink.isActive);
    } else {
      setPlatformKey("facebook_page");
      setName("Facebook Page");
      setRawUrlOrHandle("");
      setLogoUrl(null);
      setProjectId(defaultProjectId === "global" ? "" : defaultProjectId);
      setPlacements(["footer", "builder_support"]);
      setSerialNumber(1);
      setIsActive(true);
    }
  }, [isOpen, editingLink, defaultProjectId]);

  const currentPreset = useMemo(
    () => SOCIAL_PLATFORM_PRESETS.find((p) => p.key === platformKey) ?? SOCIAL_PLATFORM_PRESETS[0],
    [platformKey]
  );

  const normalizedPreview = useMemo(
    () => normalizeSocialUrl(platformKey, rawUrlOrHandle),
    [platformKey, rawUrlOrHandle]
  );

  if (!isOpen) return null;

  const handlePlatformChange = (nextKey: SocialPlatformKey) => {
    setPlatformKey(nextKey);
    const preset = SOCIAL_PLATFORM_PRESETS.find((p) => p.key === nextKey);
    if (preset && !editingLink) {
      setName(preset.label);
    }
  };

  const togglePlacement = (key: SocialPlacement) => {
    setPlacements((prev) =>
      prev.includes(key) ? prev.filter((p) => p !== key) : [...prev, key]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !rawUrlOrHandle.trim()) {
      setErrorMsg("Display Name and URL / Handle are required.");
      return;
    }
    setSaving(true);
    setErrorMsg(null);
    try {
      const payload = {
        platformKey,
        name: name.trim(),
        rawUrlOrHandle: rawUrlOrHandle.trim(),
        logoUrl,
        projectId: projectId || null,
        placements: placements.length ? placements : ["footer"],
        serialNumber: Math.max(1, Number(serialNumber) || 1),
        isActive,
        openInNewTab: true,
      };
      const url = editingLink
        ? `/api/admin/project-builder/social-links/${editingLink.id}`
        : "/api/admin/project-builder/social-links";
      const res = await fetch(url, {
        method: editingLink ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const d = await res.json();
        throw new Error(d.error || "Failed to save social link");
      }
      await onSaved();
      onClose();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Save failed");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
      <form
        onSubmit={handleSubmit}
        className="bg-white w-full max-w-[680px] rounded-[6px] border border-[#9CA3AF] shadow-2xl flex flex-col max-h-[90vh] overflow-hidden"
      >
        <div className="px-5 py-3.5 bg-[#F1F4F7] border-b border-[#E2E8F0] flex items-center justify-between">
          <h3 className="text-base font-bold text-[#1877F2]">
            {editingLink ? "Edit Social Media Link" : "+ Add New Social Media Link"}
          </h3>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-black/5 text-[#4D4D4D] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {errorMsg && (
          <div className="mx-5 mt-3 px-3 py-2 rounded bg-[#FF3300]/10 border border-[#FF3300] text-xs font-semibold text-[#FF3300]">
            {errorMsg}
          </div>
        )}

        <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-[#4D4D4D] mb-1">
                Platform Preset
              </label>
              <select
                value={platformKey}
                onChange={(e) => handlePlatformChange(e.target.value as SocialPlatformKey)}
                className="w-full h-[40px] px-3 rounded-[4px] bg-white border border-[#9CA3AF] text-xs font-semibold text-[#4D4D4D]"
              >
                {SOCIAL_PLATFORM_PRESETS.map((p) => (
                  <option key={p.key} value={p.key}>
                    {p.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-[#4D4D4D] mb-1">
                Display Name <span className="text-[#FF3300]">*</span>
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full h-[40px] px-3 rounded-[4px] bg-white border border-[#9CA3AF] text-xs text-[#4D4D4D]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#4D4D4D] mb-1">
              URL or Phone / Handle <span className="text-[#FF3300]">*</span>
            </label>
            <input
              type="text"
              required
              value={rawUrlOrHandle}
              onChange={(e) => setRawUrlOrHandle(e.target.value)}
              placeholder={currentPreset.urlHint}
              className="w-full h-[40px] px-3 rounded-[4px] bg-white border border-[#9CA3AF] text-xs text-[#4D4D4D]"
            />
            {normalizedPreview && (
              <p className="text-[11px] text-[#1877F2] mt-1 truncate">
                Normalized Link: {normalizedPreview}
              </p>
            )}
          </div>

          <div className="bg-[#F1F4F7] rounded-[5px] p-3.5 flex flex-wrap items-center justify-between gap-4">
            <MediaIconPicker iconUrl={logoUrl} onChange={setLogoUrl} label="Custom Logo" />
            <div className="flex flex-col gap-2 flex-1 min-w-[200px]">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-bold text-[#4D4D4D] mb-1">
                    Project Scope
                  </label>
                  <select
                    value={projectId}
                    onChange={(e) => setProjectId(e.target.value)}
                    className="w-full h-[36px] px-2.5 rounded-[4px] bg-white border border-[#9CA3AF] text-xs text-[#4D4D4D]"
                  >
                    <option value="">Global (All Projects)</option>
                    {projects.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-[#4D4D4D] mb-1">
                    Sort Order (S.N)
                  </label>
                  <input
                    type="number"
                    min={1}
                    value={serialNumber}
                    onChange={(e) => setSerialNumber(Number(e.target.value))}
                    className="w-full h-[36px] px-2.5 rounded-[4px] bg-white border border-[#9CA3AF] text-xs text-[#4D4D4D]"
                  />
                </div>
              </div>

              <label className="flex items-center justify-between bg-white px-3 py-1.5 rounded border border-[#E2E8F0] cursor-pointer">
                <span className="text-xs font-bold text-[#4D4D4D]">Active Status</span>
                <input
                  type="checkbox"
                  checked={isActive}
                  onChange={(e) => setIsActive(e.target.checked)}
                  className="w-4 h-4 accent-[#25D366]"
                />
              </label>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#4D4D4D] mb-1.5">
              Where to Show on Client Storefront
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {SOCIAL_PLACEMENT_OPTIONS.map((opt) => (
                <label
                  key={opt.key}
                  className="flex items-center gap-2 px-3 py-2 rounded border border-[#E2E8F0] bg-[#F9FAFB] text-xs font-medium text-[#4D4D4D] cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={placements.includes(opt.key)}
                    onChange={() => togglePlacement(opt.key)}
                    className="w-3.5 h-3.5 accent-[#1877F2]"
                  />
                  <span>{opt.label}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        <div className="px-5 py-3 bg-[#F1F4F7] border-t border-[#E2E8F0] flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="h-[38px] px-5 rounded-[6px] bg-[#E5E5E5] text-xs font-bold text-[#4D4D4D] cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={saving}
            className="h-[38px] px-6 rounded-[6px] bg-[#1877F2] text-white text-xs font-bold cursor-pointer disabled:opacity-50"
          >
            {saving ? "Saving..." : "Save"}
          </button>
        </div>
      </form>
    </div>
  );
};
