"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { ChevronDown, X } from "lucide-react";
import {
  BuildProject,
  ProjectComponentSlot,
  ProjectComponentType,
  SlotTemplateOption,
  UpsertProjectStructurePayload,
} from "./types";
import { MediaIconPicker } from "./MediaIconPicker";
import { ProjectTypesSection } from "./ProjectTypesSection";
import { ProjectSlotsSection } from "./ProjectSlotsSection";

interface AddEditProjectModalProps {
  isOpen: boolean;
  projects: BuildProject[];
  initialProjectId: string | null;
  initialTypeId?: string | null;
  focusSection?: "top" | "slots";
  onClose: () => void;
  onSaved: (projectId: string) => Promise<void>;
}

const DEFAULT_TYPES = (): ProjectComponentType[] => [
  { id: "temp-a", projectId: "", badgeCode: "A", name: "Basic", isRequiredDefault: true, displayOrder: 1 },
  { id: "temp-b", projectId: "", badgeCode: "B", name: "Important", isRequiredDefault: false, displayOrder: 2 },
  { id: "temp-c", projectId: "", badgeCode: "C", name: "Accessories", isRequiredDefault: false, displayOrder: 3 },
];

export const AddEditProjectModal: React.FC<AddEditProjectModalProps> = ({
  isOpen,
  projects,
  initialProjectId,
  initialTypeId,
  focusSection = "top",
  onClose,
  onSaved,
}) => {
  const [editingProjectId, setEditingProjectId] = useState<string | undefined>(undefined);
  const [projectName, setProjectName] = useState("");
  const [projectIcon, setProjectIcon] = useState<string | null>(null);
  const [showProjectDropdown, setShowProjectDropdown] = useState(false);

  const [componentTypes, setComponentTypes] = useState<ProjectComponentType[]>(DEFAULT_TYPES());
  const [activeTypeId, setActiveTypeId] = useState<string>("temp-a");

  const [componentSlots, setComponentSlots] = useState<ProjectComponentSlot[]>([]);
  const [slotTemplates, setSlotTemplates] = useState<SlotTemplateOption[]>([]);

  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const section3Ref = useRef<HTMLDivElement>(null);

  const loadProjectIntoModal = async (projectId: string | null) => {
    setErrorMsg(null);
    if (!projectId) {
      setEditingProjectId(undefined);
      setProjectName("");
      setProjectIcon(null);
      const defaults = DEFAULT_TYPES();
      setComponentTypes(defaults);
      setActiveTypeId(defaults[0].id);
      setComponentSlots([]);
      return;
    }

    const res = await fetch(`/api/admin/project-builder/projects/${projectId}/structure`);
    if (!res.ok) return;
    const data = await res.json();
    setEditingProjectId(data.project.id);
    setProjectName(data.project.name);
    setProjectIcon(data.project.iconUrl);
    const loadedTypes: ProjectComponentType[] = data.componentTypes?.length ? data.componentTypes : DEFAULT_TYPES();
    setComponentTypes(loadedTypes);
    const targetType = loadedTypes.find((t) => t.id === initialTypeId) ?? loadedTypes[0];
    setActiveTypeId(targetType?.id ?? "temp-a");
    setComponentSlots(data.componentSlots ?? []);
  };

  useEffect(() => {
    if (!isOpen) return;
    fetch("/api/admin/project-builder/slot-templates")
      .then((r) => r.json())
      .then((d) => setSlotTemplates(d.templates ?? []))
      .catch(() => {});
    loadProjectIntoModal(initialProjectId);
    if (focusSection === "slots") {
      setTimeout(() => section3Ref.current?.scrollIntoView({ behavior: "smooth" }), 120);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, initialProjectId]);

  const activeType = useMemo(
    () => componentTypes.find((t) => t.id === activeTypeId) ?? componentTypes[0],
    [componentTypes, activeTypeId]
  );

  const slotsForActiveType = useMemo(
    () =>
      componentSlots
        .filter((s) => s.componentTypeId === activeTypeId)
        .sort((a, b) => a.displayOrder - b.displayOrder),
    [componentSlots, activeTypeId]
  );

  if (!isOpen) return null;

  const handleAddNewType = () => {
    const nextIdx = componentTypes.length;
    const badgeCode = String.fromCharCode(65 + nextIdx);
    const newId = `temp-type-${Date.now()}`;
    const newType: ProjectComponentType = {
      id: newId,
      projectId: editingProjectId ?? "",
      badgeCode,
      name: `Custom Type ${badgeCode}`,
      isRequiredDefault: false,
      displayOrder: nextIdx + 1,
    };
    setComponentTypes((prev) => [...prev, newType]);
    setActiveTypeId(newId);
  };

  const handleRemoveType = (type: ProjectComponentType) => {
    if (componentTypes.length <= 1) {
      setErrorMsg("A project must have at least one Component Type.");
      return;
    }
    const childSlots = componentSlots.filter((s) => s.componentTypeId === type.id);
    const hasProducts = childSlots.some((s) => (s.assignedProductCount ?? 0) > 0);
    if (childSlots.length > 0 || hasProducts) {
      const confirmed = window.confirm(
        `Removing "${type.name}" will also delete ${childSlots.length} component slot(s)${
          hasProducts ? " with assigned products" : ""
        }. Continue?`
      );
      if (!confirmed) return;
    }
    const remaining = componentTypes
      .filter((t) => t.id !== type.id)
      .map((t, idx) => ({ ...t, badgeCode: String.fromCharCode(65 + idx), displayOrder: idx + 1 }));
    setComponentTypes(remaining);
    setComponentSlots((prev) => prev.filter((s) => s.componentTypeId !== type.id));
    if (activeTypeId === type.id && remaining[0]) {
      setActiveTypeId(remaining[0].id);
    }
  };

  const handleUpsertSlot = (
    draft: Omit<ProjectComponentSlot, "id" | "projectId" | "componentTypeId" | "displayOrder" | "isActive" | "assignedProductCount">,
    editingId: string | null
  ) => {
    setErrorMsg(null);
    if (editingId) {
      setComponentSlots((prev) =>
        prev.map((s) => (s.id === editingId ? { ...s, ...draft } : s))
      );
    } else {
      const newSlot: ProjectComponentSlot = {
        id: `temp-slot-${Date.now()}`,
        projectId: editingProjectId ?? "",
        componentTypeId: activeTypeId,
        ...draft,
        displayOrder: slotsForActiveType.length + 1,
        isActive: true,
        assignedProductCount: 0,
      };
      setComponentSlots((prev) => [...prev, newSlot]);
    }
  };

  const handleDeleteSlot = (slot: ProjectComponentSlot) => {
    if ((slot.assignedProductCount ?? 0) > 0) {
      const ok = window.confirm(
        `"${slot.name}" has ${slot.assignedProductCount} assigned product(s). Deleting it will unlink those products. Continue?`
      );
      if (!ok) return;
    }
    setComponentSlots((prev) => prev.filter((s) => s.id !== slot.id));
  };

  const handleReorderSlots = (draggedId: string, targetId: string) => {
    const list = [...slotsForActiveType];
    const fromIdx = list.findIndex((s) => s.id === draggedId);
    const toIdx = list.findIndex((s) => s.id === targetId);
    if (fromIdx < 0 || toIdx < 0) return;
    const [moved] = list.splice(fromIdx, 1);
    list.splice(toIdx, 0, moved);
    const reorderedMap = new Map(list.map((s, idx) => [s.id, idx + 1]));
    setComponentSlots((prev) =>
      prev.map((s) => (reorderedMap.has(s.id) ? { ...s, displayOrder: reorderedMap.get(s.id)! } : s))
    );
  };

  const handleSaveAll = async () => {
    if (!projectName.trim()) {
      setErrorMsg("Project Name is required in Section 1.");
      return;
    }
    setSaving(true);
    setErrorMsg(null);
    try {
      const payload: UpsertProjectStructurePayload = {
        projectId: editingProjectId,
        name: projectName.trim(),
        iconUrl: projectIcon,
        isActive: true,
        componentTypes: componentTypes.map((t, idx) => ({
          id: t.id,
          tempId: t.id,
          badgeCode: t.badgeCode,
          name: t.name,
          isRequiredDefault: t.isRequiredDefault,
          displayOrder: idx + 1,
        })),
        componentSlots: componentSlots.map((s) => ({
          id: s.id,
          componentTypeId: s.componentTypeId,
          name: s.name,
          helperText: s.helperText,
          iconUrl: s.iconUrl,
          isRequired: s.isRequired,
          allowMultiple: s.allowMultiple,
          defaultQty: s.defaultQty,
          maxQty: s.maxQty,
          displayOrder: s.displayOrder,
          isActive: s.isActive,
        })),
      };
      const res = await fetch("/api/admin/project-builder/projects/upsert-structure", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to save project");
      await onSaved(data.project.id);
      onClose();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Save failed");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/50 backdrop-blur-xs">
      <div className="bg-white w-full max-w-[800px] rounded-[6px] border border-[#9CA3AF] shadow-2xl flex flex-col max-h-[92vh] overflow-hidden">
        {/* Header */}
        <div className="relative px-6 py-4 border-b border-[#E2E8F0] flex flex-col items-center justify-center">
          <h2 className="text-lg font-bold text-[#4D4D4D]">Add New/Edit Project</h2>
          <div className="w-28 h-[3px] bg-[#4D4D4D] rounded-full mt-1" />
          <button
            type="button"
            onClick={onClose}
            className="absolute right-4 top-4 p-1.5 rounded-full hover:bg-black/5 text-[#4D4D4D] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {errorMsg && (
          <div className="mx-5 mt-3 px-3 py-2 rounded bg-[#FF3300]/10 border border-[#FF3300] text-xs font-semibold text-[#FF3300]">
            {errorMsg}
          </div>
        )}

        <div className="flex-1 overflow-y-auto p-4 sm:p-5 flex flex-col gap-4">
          {/* Section 1: Create New Project (or Edit) */}
          <div className="bg-[#F1F4F7] rounded-[5px] p-4 flex flex-col gap-3">
            <label className="text-xs font-bold text-[#4D4D4D]">Create New Project (or Edit):</label>
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="relative flex-1 min-w-[240px] max-w-[450px]">
                <input
                  type="text"
                  value={projectName}
                  onChange={(e) => setProjectName(e.target.value)}
                  onFocus={() => setShowProjectDropdown(true)}
                  placeholder="Type New Project"
                  className="w-full h-[40px] px-3 pr-9 rounded-[4px] bg-white border border-[#9CA3AF] text-sm font-semibold text-[#4D4D4D] focus:outline-none focus:border-[#1877F2]"
                />
                <button
                  type="button"
                  onClick={() => setShowProjectDropdown((v) => !v)}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#4D4D4D] cursor-pointer"
                >
                  <ChevronDown className="w-4 h-4" />
                </button>
                {showProjectDropdown && (
                  <div className="absolute left-0 right-0 top-[42px] z-20 bg-white border border-[#9CA3AF] rounded-[4px] shadow-lg max-h-48 overflow-y-auto">
                    <button
                      type="button"
                      onClick={() => {
                        loadProjectIntoModal(null);
                        setShowProjectDropdown(false);
                      }}
                      className="w-full px-3 py-2 text-left text-xs font-bold text-[#1877F2] hover:bg-[#F1F4F7] border-b border-[#E2E8F0] cursor-pointer"
                    >
                      + Create Brand New Project
                    </button>
                    {projects.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => {
                          loadProjectIntoModal(p.id);
                          setShowProjectDropdown(false);
                        }}
                        className="w-full px-3 py-2 text-left text-xs font-medium text-[#4D4D4D] hover:bg-[#E2EDF4] cursor-pointer"
                      >
                        Edit: {p.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <MediaIconPicker iconUrl={projectIcon} onChange={setProjectIcon} label="Icon" />
            </div>
          </div>

          {/* Section 2: Set Category Type */}
          <ProjectTypesSection
            componentTypes={componentTypes}
            activeTypeId={activeTypeId}
            onSelectType={setActiveTypeId}
            onRenameType={(id, name) =>
              setComponentTypes((prev) => prev.map((t) => (t.id === id ? { ...t, name } : t)))
            }
            onToggleRequiredType={(id, req) =>
              setComponentTypes((prev) =>
                prev.map((t) => (t.id === id ? { ...t, isRequiredDefault: req } : t))
              )
            }
            onAddNewType={handleAddNewType}
            onRemoveType={handleRemoveType}
          />

          <ProjectSlotsSection
            sectionRef={section3Ref}
            activeType={activeType}
            slotsForActiveType={slotsForActiveType}
            slotTemplates={slotTemplates}
            onUpsertSlot={handleUpsertSlot}
            onDeleteSlot={handleDeleteSlot}
            onReorderSlots={handleReorderSlots}
          />
        </div>

        {/* Sticky Footer Save Pill */}
        <div className="px-6 py-3.5 border-t border-[#E2E8F0] bg-[#F9FAFB] flex justify-center">
          <button
            type="button"
            onClick={handleSaveAll}
            disabled={saving}
            className="w-[200px] h-[40px] rounded-full bg-[#1877F2] hover:bg-[#1565D8] text-white text-sm font-bold cursor-pointer disabled:opacity-50"
          >
            {saving ? "Saving..." : "Save"}
          </button>
        </div>
      </div>
    </div>
  );
};
