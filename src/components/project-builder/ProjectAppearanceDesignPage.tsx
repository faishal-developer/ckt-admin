"use client";

import React, { useCallback, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { APPEARANCE_PRESET_PALETTES, DEFAULT_APPEARANCE_CONFIG } from "./appearancePresets";
import { BuildProject, ProjectAppearanceConfig } from "./types";
import { AppearanceColorsCard } from "./AppearanceColorsCard";
import { AppearanceMediaCard } from "./AppearanceMediaCard";
import { AddEditProjectModal } from "./AddEditProjectModal";

export const ProjectAppearanceDesignPage: React.FC = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialScope = searchParams.get("projectId") || "";

  const [projects, setProjects] = useState<BuildProject[]>([]);
  const [scopeProjectId, setScopeProjectId] = useState<string>(initialScope);
  const [config, setConfig] = useState<ProjectAppearanceConfig>(DEFAULT_APPEARANCE_CONFIG);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [isStructureOpen, setIsStructureOpen] = useState(false);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3200);
  };

  const fetchProjects = useCallback(async () => {
    const res = await fetch("/api/admin/project-builder/projects");
    if (res.ok) {
      const d = await res.json();
      setProjects(d.projects ?? []);
    }
  }, []);

  const loadAppearance = useCallback(async (projectId: string) => {
    setLoading(true);
    try {
      const qs = projectId ? `?projectId=${encodeURIComponent(projectId)}` : "";
      const res = await fetch(`/api/admin/project-builder/appearance${qs}`);
      if (res.ok) {
        const data: ProjectAppearanceConfig = await res.json();
        setConfig(data);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProjects();
    loadAppearance(scopeProjectId);
  }, [fetchProjects, loadAppearance, scopeProjectId]);

  const handleFieldChange = <K extends keyof ProjectAppearanceConfig>(
    key: K,
    val: ProjectAppearanceConfig[K]
  ) => {
    setConfig((prev) => ({
      ...prev,
      [key]: val,
      ...(key === "primaryColor" || key === "backgroundColor" ? { presetPaletteKey: null } : {}),
    }));
  };

  const handleApplyPreset = (presetKey: string) => {
    const preset = APPEARANCE_PRESET_PALETTES.find((p) => p.key === presetKey);
    if (!preset) {
      setConfig((prev) => ({ ...prev, presetPaletteKey: null }));
      return;
    }
    setConfig((prev) => ({
      ...prev,
      presetPaletteKey: preset.key,
      primaryColor: preset.primaryColor,
      backgroundColor: preset.backgroundColor,
      surfaceColor: preset.surfaceColor,
      accentColor: preset.accentColor,
      textColor: preset.textColor,
    }));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/admin/project-builder/appearance", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...config, projectId: scopeProjectId || null }),
      });
      if (res.ok) {
        const saved = await res.json();
        setConfig(saved);
        showToast("Appearance Design saved & applied to storefront!");
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="w-full max-w-[908px] mx-auto my-4 bg-white border border-[#9CA3AF] rounded-[6px] p-5 sm:p-7 shadow-xs">
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 bg-[#25D366] text-white px-4 py-2.5 rounded-[5px] shadow-lg text-xs font-bold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          <span>{toast}</span>
        </div>
      )}

      {/* Top Header Row */}
      <div className="flex flex-col items-center gap-3 mb-6">
        <div className="w-full flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="min-w-[149px] h-[29px] px-3 rounded-full border border-[#4D4D4D] text-[11px] font-bold text-[#4D4D4D] inline-flex items-center justify-center">
              Generated ID: {config.id}
            </span>
            <select
              value={scopeProjectId}
              onChange={(e) => setScopeProjectId(e.target.value)}
              className="h-[29px] px-3 rounded-full border border-[#9CA3AF] bg-[#F9FAFB] text-xs font-semibold text-[#4D4D4D] focus:outline-none focus:border-[#1877F2]"
            >
              <option value="">Global Storefront Default</option>
              {projects.map((p) => (
                <option key={p.id} value={p.id}>
                  Override: {p.name}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={() => router.push("/products/project-builder")}
            className="h-[29px] px-3 rounded-full border border-[#9CA3AF] text-xs font-semibold text-[#4D4D4D] hover:border-[#1877F2] hover:text-[#1877F2] flex items-center gap-1 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Workspace</span>
          </button>
        </div>

        <div className="w-full max-w-[366px] h-[50px] rounded-full bg-[#1877F2] text-white flex items-center justify-center text-lg font-bold shadow-xs">
          Appearance Design
        </div>

        <button
          type="button"
          onClick={() => setIsStructureOpen(true)}
          className="text-xs font-bold text-[#1877F2] hover:underline cursor-pointer"
        >
          Manage And Update All Category
        </button>
      </div>

      {/* Section 1 Heading & Master Toggles */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-3">
        <h2 className="text-base font-bold text-[#4D4D4D]">Colors &amp; Typography</h2>
        <div className="flex flex-wrap items-center gap-5">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-[#4D4D4D]">Status:</span>
            <button
              type="button"
              onClick={() => handleFieldChange("isActive", !config.isActive)}
              className={`relative w-[99px] h-[39px] rounded-full transition-colors cursor-pointer flex items-center px-1.5 ${
                config.isActive ? "bg-[#25D366]" : "bg-[#FF3300]"
              }`}
            >
              <span
                className={`w-[29px] h-[29px] rounded-full bg-white shadow transition-transform ${
                  config.isActive ? "translate-x-[58px]" : "translate-x-0"
                }`}
              />
              <span
                className={`absolute text-xs font-bold text-white pointer-events-none ${
                  config.isActive ? "left-3" : "right-3"
                }`}
              >
                {config.isActive ? "ON" : "OFF"}
              </span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-[#4D4D4D]">Front View:</span>
            <button
              type="button"
              onClick={() => handleFieldChange("isFrontView", !config.isFrontView)}
              className={`relative w-[99px] h-[39px] rounded-full transition-colors cursor-pointer flex items-center px-1.5 ${
                config.isFrontView ? "bg-[#25D366]" : "bg-[#FF3300]"
              }`}
            >
              <span
                className={`w-[29px] h-[29px] rounded-full bg-white shadow transition-transform ${
                  config.isFrontView ? "translate-x-[58px]" : "translate-x-0"
                }`}
              />
              <span
                className={`absolute text-xs font-bold text-white pointer-events-none ${
                  config.isFrontView ? "left-3" : "right-3"
                }`}
              >
                {config.isFrontView ? "Show" : "Hide"}
              </span>
            </button>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="h-96 rounded-[10px] bg-[#F1F4F7] animate-pulse" />
      ) : (
        <form onSubmit={handleSave} className="flex flex-col gap-5">
          <AppearanceColorsCard
            config={config}
            onChange={handleFieldChange}
            onApplyPreset={handleApplyPreset}
          />

          <h2 className="text-base font-bold text-[#4D4D4D] mt-2">Media</h2>
          <AppearanceMediaCard config={config} onChange={handleFieldChange} />

          {/* Bottom Divider & Action Buttons */}
          <div className="border-t-2 border-[#1877F2] pt-5 flex flex-wrap items-center justify-center gap-4">
            <button
              type="submit"
              disabled={saving}
              className="w-[227px] h-[57px] rounded-[10px] bg-[#1877F2] hover:bg-[#1565D8] text-white text-base font-bold cursor-pointer disabled:opacity-50"
            >
              {saving ? "Saving..." : "Save"}
            </button>
            <button
              type="button"
              onClick={() => loadAppearance(scopeProjectId)}
              className="w-[153px] h-[57px] rounded-[10px] bg-[#E5E5E5] hover:bg-[#D4D4D4] text-[#4D4D4D] text-base font-bold cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <AddEditProjectModal
        isOpen={isStructureOpen}
        projects={projects}
        initialProjectId={scopeProjectId || projects[0]?.id || null}
        focusSection="top"
        onClose={() => setIsStructureOpen(false)}
        onSaved={async () => {
          await fetchProjects();
        }}
      />
    </div>
  );
};
