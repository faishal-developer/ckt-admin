"use client";

import React, { useCallback, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { CheckCircle2, ArrowLeft } from "lucide-react";
import { BuildProject, ProjectGeneralSettings } from "./types";
import { DEFAULT_PROJECT_SETTINGS } from "./mockProjectBuilder";
import { GeneralSettingsCards } from "./GeneralSettingsCards";
import { AddEditProjectModal } from "./AddEditProjectModal";
import { MaintenanceModeSettingsCard } from "./MaintenanceModeSettingsCard";

export const ProjectGeneralSettingsPage: React.FC = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const queryProjectId = searchParams.get("projectId");

  const [projects, setProjects] = useState<BuildProject[]>([]);
  const [activeProjectId, setActiveProjectId] = useState<string>("");
  const [projectName, setProjectName] = useState<string>("");
  const [isActive, setIsActive] = useState<boolean>(true);
  const [isFrontView, setIsFrontView] = useState<boolean>(true);
  const [settings, setSettings] = useState<ProjectGeneralSettings>(
    DEFAULT_PROJECT_SETTINGS("DRONE")
  );

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [isStructureModalOpen, setIsStructureModalOpen] = useState(false);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3200);
  };

  const loadSettings = useCallback(async (projectId: string) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/admin/project-builder/projects/${projectId}/settings`);
      if (!res.ok) return;
      const data = await res.json();
      setActiveProjectId(data.id);
      setProjectName(data.name);
      setIsActive(Boolean(data.isActive));
      setIsFrontView(Boolean(data.isFrontView));
      setSettings(data.settings);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchProjectsList = useCallback(async () => {
    const res = await fetch("/api/admin/project-builder/projects");
    if (!res.ok) return;
    const data = await res.json();
    const list: BuildProject[] = data.projects ?? [];
    setProjects(list);
    const targetId =
      (queryProjectId && list.some((p) => p.id === queryProjectId) && queryProjectId) ||
      list[0]?.id ||
      "";
    if (targetId) loadSettings(targetId);
  }, [queryProjectId, loadSettings]);

  useEffect(() => {
    fetchProjectsList();
  }, [fetchProjectsList]);

  const handleUpdateField = <K extends keyof ProjectGeneralSettings>(
    key: K,
    value: ProjectGeneralSettings[K]
  ) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeProjectId || !projectName.trim()) return;
    setSaving(true);
    try {
      const res = await fetch(
        `/api/admin/project-builder/projects/${activeProjectId}/settings`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: projectName.trim(),
            isActive,
            isFrontView,
            settings,
          }),
        }
      );
      if (res.ok) {
        showToast("Project General Settings saved successfully!");
        fetchProjectsList();
      }
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    if (activeProjectId) {
      loadSettings(activeProjectId);
    } else {
      router.push("/products/project-builder");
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
          {/* Left Pill Badge + Project Switcher */}
          <div className="flex items-center gap-2">
            <span className="min-w-[149px] h-[29px] px-3 rounded-full border border-[#4D4D4D] text-[11px] font-bold text-[#4D4D4D] inline-flex items-center justify-center">
              Generated ID: {activeProjectId || "..."}
            </span>
            <select
              value={activeProjectId}
              onChange={(e) => loadSettings(e.target.value)}
              className="h-[29px] px-2.5 rounded-full border border-[#9CA3AF] bg-[#F9FAFB] text-xs font-semibold text-[#4D4D4D] focus:outline-none focus:border-[#1877F2]"
            >
              {projects.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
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

        {/* Center Banner Pill (366px x 50px) */}
        <div className="w-full max-w-[366px] h-[50px] rounded-full bg-[#1877F2] text-white flex items-center justify-center text-lg font-bold shadow-xs">
          General Settings
        </div>

        {/* Sub-header Action Link */}
        <button
          type="button"
          onClick={() => setIsStructureModalOpen(true)}
          className="text-xs font-bold text-[#1877F2] hover:underline cursor-pointer"
        >
          Manage And Update All Category
        </button>
      </div>

      {/* Section Heading & Master Visibility Toggles */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
        <h2 className="text-base font-bold text-[#4D4D4D]">
          Project / Store Information:
        </h2>

        <div className="flex flex-wrap items-center gap-5">
          {/* Status Toggle */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-[#4D4D4D]">Status:</span>
            <button
              type="button"
              onClick={() => setIsActive((v) => !v)}
              className={`relative w-[99px] h-[39px] rounded-full transition-colors cursor-pointer flex items-center px-1.5 ${
                isActive ? "bg-[#25D366]" : "bg-[#FF3300]"
              }`}
            >
              <span
                className={`w-[29px] h-[29px] rounded-full bg-white shadow transition-transform ${
                  isActive ? "translate-x-[58px]" : "translate-x-0"
                }`}
              />
              <span
                className={`absolute text-xs font-bold text-white pointer-events-none ${
                  isActive ? "left-3" : "right-3"
                }`}
              >
                {isActive ? "ON" : "OFF"}
              </span>
            </button>
          </div>

          {/* Front View Toggle */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-[#4D4D4D]">Front View:</span>
            <button
              type="button"
              onClick={() => setIsFrontView((v) => !v)}
              className={`relative w-[99px] h-[39px] rounded-full transition-colors cursor-pointer flex items-center px-1.5 ${
                isFrontView ? "bg-[#25D366]" : "bg-[#FF3300]"
              }`}
            >
              <span
                className={`w-[29px] h-[29px] rounded-full bg-white shadow transition-transform ${
                  isFrontView ? "translate-x-[58px]" : "translate-x-0"
                }`}
              />
              <span
                className={`absolute text-xs font-bold text-white pointer-events-none ${
                  isFrontView ? "left-3" : "right-3"
                }`}
              >
                {isFrontView ? "Show" : "Hide"}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Form & 3 Cards */}
      {loading ? (
        <div className="h-96 rounded-[10px] bg-[#F1F4F7] animate-pulse" />
      ) : (
        <form onSubmit={handleSave} className="flex flex-col gap-6">
          <GeneralSettingsCards
            projectName={projectName}
            onProjectNameChange={setProjectName}
            settings={settings}
            onUpdateField={handleUpdateField}
          />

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
              onClick={handleCancel}
              className="w-[153px] h-[57px] rounded-[10px] bg-[#E5E5E5] hover:bg-[#D4D4D4] text-[#868686] text-base font-bold cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <AddEditProjectModal
        isOpen={isStructureModalOpen}
        projects={projects}
        initialProjectId={activeProjectId}
        focusSection="top"
        onClose={() => setIsStructureModalOpen(false)}
        onSaved={async (savedId) => {
          await fetchProjectsList();
          await loadSettings(savedId);
        }}
      />

      <MaintenanceModeSettingsCard />
    </div>
  );
};
