"use client";

import React, { useState } from "react";
import { ChevronDown, GripVertical, Pencil, Trash2 } from "lucide-react";
import {
  ProjectComponentSlot,
  ProjectComponentType,
  SlotTemplateOption,
} from "./types";
import { MediaIconPicker } from "./MediaIconPicker";

interface ProjectSlotsSectionProps {
  sectionRef: React.RefObject<HTMLDivElement | null>;
  activeType?: ProjectComponentType;
  slotsForActiveType: ProjectComponentSlot[];
  slotTemplates: SlotTemplateOption[];
  onUpsertSlot: (slot: Omit<ProjectComponentSlot, "id" | "projectId" | "componentTypeId" | "displayOrder" | "isActive" | "assignedProductCount">, editingId: string | null) => void;
  onDeleteSlot: (slot: ProjectComponentSlot) => void;
  onReorderSlots: (draggedId: string, targetId: string) => void;
}

export const ProjectSlotsSection: React.FC<ProjectSlotsSectionProps> = ({
  sectionRef,
  activeType,
  slotsForActiveType,
  slotTemplates,
  onUpsertSlot,
  onDeleteSlot,
  onReorderSlots,
}) => {
  const [editingSlotId, setEditingSlotId] = useState<string | null>(null);
  const [slotName, setSlotName] = useState("");
  const [slotHelper, setSlotHelper] = useState("");
  const [slotIcon, setSlotIcon] = useState<string | null>(null);
  const [showSlotDropdown, setShowSlotDropdown] = useState(false);
  const [slotRequired, setSlotRequired] = useState<boolean | null>(null);
  const [slotMultiple, setSlotMultiple] = useState(false);
  const [slotDefaultQty, setSlotDefaultQty] = useState(1);
  const [slotMaxQty, setSlotMaxQty] = useState(1);
  const [draggedSlotId, setDraggedSlotId] = useState<string | null>(null);

  const effectiveRequired = slotRequired ?? Boolean(activeType?.isRequiredDefault);

  const resetDraft = () => {
    setEditingSlotId(null);
    setSlotName("");
    setSlotHelper("");
    setSlotIcon(null);
    setSlotRequired(null);
    setSlotMultiple(false);
    setSlotDefaultQty(1);
    setSlotMaxQty(1);
  };

  const handleSubmitSlot = () => {
    if (!slotName.trim()) return;
    onUpsertSlot(
      {
        name: slotName.trim(),
        helperText: slotHelper.trim() || null,
        iconUrl: slotIcon,
        isRequired: effectiveRequired,
        allowMultiple: slotMultiple,
        defaultQty: Math.max(1, slotDefaultQty),
        maxQty: Math.max(1, slotMaxQty),
      },
      editingSlotId
    );
    resetDraft();
  };

  return (
    <>
      {/* Section 3: Set Category (Component Slot Creation) */}
      <div ref={sectionRef} className="bg-[#F1F4F7] rounded-[5px] p-4 flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <label className="text-xs font-bold text-[#4D4D4D]">Set Category:</label>
          <span className="px-2.5 py-0.5 rounded-full bg-[#E2EDF4] text-[#1877F2] text-[11px] font-bold">
            Under: {activeType?.badgeCode} - {activeType?.name}
          </span>
        </div>

        <div className="bg-white border border-[#9CA3AF] rounded-[5px] p-3.5 flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-semibold text-[#4D4D4D]">
              {editingSlotId ? "Update Category:" : "Set New Category:"}
            </span>

            <div className="relative flex-1 min-w-[220px] max-w-[350px]">
              <input
                type="text"
                value={slotName}
                onChange={(e) => setSlotName(e.target.value)}
                onFocus={() => setShowSlotDropdown(true)}
                placeholder="Select or Type"
                className="w-full h-[40px] px-3 pr-9 rounded-[4px] bg-white border border-[#9CA3AF] text-xs font-medium text-[#4D4D4D] focus:outline-none focus:border-[#1877F2]"
              />
              <button
                type="button"
                onClick={() => setShowSlotDropdown((v) => !v)}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#4D4D4D] cursor-pointer"
              >
                <ChevronDown className="w-4 h-4" />
              </button>
              {showSlotDropdown && slotTemplates.length > 0 && (
                <div className="absolute left-0 right-0 top-[42px] z-20 bg-white border border-[#9CA3AF] rounded-[4px] shadow-lg max-h-40 overflow-y-auto">
                  {slotTemplates
                    .filter((t) => !slotName || t.name.toLowerCase().includes(slotName.toLowerCase()))
                    .map((tpl) => (
                      <button
                        key={tpl.name}
                        type="button"
                        onClick={() => {
                          setSlotName(tpl.name);
                          if (tpl.iconUrl) setSlotIcon(tpl.iconUrl);
                          if (tpl.helperText) setSlotHelper(tpl.helperText);
                          setShowSlotDropdown(false);
                        }}
                        className="w-full px-3 py-1.5 text-left text-xs text-[#4D4D4D] hover:bg-[#E2EDF4] cursor-pointer"
                      >
                        {tpl.name}
                      </button>
                    ))}
                </div>
              )}
            </div>

            <MediaIconPicker iconUrl={slotIcon} onChange={setSlotIcon} label="Icon" />
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2 border-t border-[#E2E8F0] text-xs text-[#4D4D4D]">
            <label className="flex items-center gap-1.5 font-semibold cursor-pointer">
              <input
                type="checkbox"
                checked={effectiveRequired}
                onChange={(e) => setSlotRequired(e.target.checked)}
                className="w-3.5 h-3.5 accent-[#1877F2]"
              />
              <span>Required Slot</span>
            </label>
            <label className="flex items-center gap-1.5 font-semibold cursor-pointer">
              <input
                type="checkbox"
                checked={slotMultiple}
                onChange={(e) => setSlotMultiple(e.target.checked)}
                className="w-3.5 h-3.5 accent-[#1877F2]"
              />
              <span>Allow Multiple / Qty</span>
            </label>
            {slotMultiple && (
              <div className="flex items-center gap-2">
                <span>Default:</span>
                <input
                  type="number"
                  min={1}
                  value={slotDefaultQty}
                  onChange={(e) => setSlotDefaultQty(Number(e.target.value))}
                  className="w-12 h-7 px-1.5 border border-[#9CA3AF] rounded text-center"
                />
                <span>Max:</span>
                <input
                  type="number"
                  min={1}
                  value={slotMaxQty}
                  onChange={(e) => setSlotMaxQty(Number(e.target.value))}
                  className="w-12 h-7 px-1.5 border border-[#9CA3AF] rounded text-center"
                />
              </div>
            )}
            <input
              type="text"
              value={slotHelper}
              onChange={(e) => setSlotHelper(e.target.value)}
              placeholder="Subtitle / helper (e.g. 5.8GHz VTX)"
              className="flex-1 min-w-[180px] h-7 px-2.5 border border-[#E2E8F0] rounded text-[11px]"
            />
          </div>

          <div className="flex justify-end gap-2">
            {editingSlotId && (
              <button
                type="button"
                onClick={resetDraft}
                className="h-[30px] px-4 rounded-full bg-[#F1F4F7] text-xs font-semibold text-[#4D4D4D] cursor-pointer"
              >
                Cancel Edit
              </button>
            )}
            <button
              type="button"
              onClick={handleSubmitSlot}
              className="w-[150px] h-[30px] rounded-full bg-[#1877F2] text-white text-xs font-bold cursor-pointer hover:bg-[#1565D8]"
            >
              {editingSlotId ? "Update Category" : "Create New"}
            </button>
          </div>
        </div>
      </div>

      {/* Section 4: Created Component Slots List */}
      <div className="flex flex-col gap-2">
        {slotsForActiveType.length === 0 ? (
          <div className="py-5 text-center text-xs text-[#9CA3AF] border border-dashed border-[#E2E8F0] rounded-[4px]">
            No component slots created under &ldquo;{activeType?.name}&rdquo; yet.
          </div>
        ) : (
          slotsForActiveType.map((slot, idx) => (
            <div
              key={slot.id}
              draggable
              onDragStart={() => setDraggedSlotId(slot.id)}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => {
                if (draggedSlotId && draggedSlotId !== slot.id) {
                  onReorderSlots(draggedSlotId, slot.id);
                }
                setDraggedSlotId(null);
              }}
              className="min-h-[68px] bg-white border-2 border-[#E2E8F0] rounded-[4px] px-3 py-1.5 flex items-center justify-between gap-3"
            >
              <div className="flex items-center gap-3 min-w-0">
                <GripVertical className="w-4 h-4 text-[#9CA3AF] cursor-grab shrink-0" />
                <span className="w-[24.5px] h-[24.5px] border border-[#4D4D4D] rounded-[3px] flex items-center justify-center text-xs font-bold text-[#4D4D4D] shrink-0">
                  {idx + 1}
                </span>
                <div className="w-[54px] h-[54px] bg-[#F9FAFB] border border-[#4D4D4D] rounded-[3px] overflow-hidden flex items-center justify-center shrink-0">
                  {slot.iconUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={slot.iconUrl} alt={slot.name} className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-[10px] text-[#9CA3AF]">Icon</span>
                  )}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-[#4D4D4D] truncate">{slot.name}</p>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    {slot.isRequired && (
                      <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-[#1877F2]/10 text-[#1877F2]">
                        Required
                      </span>
                    )}
                    {slot.allowMultiple && (
                      <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-[#25D366]/10 text-[#25D366]">
                        Multi (x{slot.defaultQty}-{slot.maxQty})
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setEditingSlotId(slot.id);
                    setSlotName(slot.name);
                    setSlotHelper(slot.helperText ?? "");
                    setSlotIcon(slot.iconUrl);
                    setSlotRequired(slot.isRequired);
                    setSlotMultiple(slot.allowMultiple);
                    setSlotDefaultQty(slot.defaultQty);
                    setSlotMaxQty(slot.maxQty);
                  }}
                  className="p-1.5 rounded hover:bg-[#F1F4F7] text-[#4D4D4D] cursor-pointer"
                  title="Edit slot"
                >
                  <Pencil className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onDeleteSlot(slot);
                    if (editingSlotId === slot.id) resetDraft();
                  }}
                  className="p-1.5 rounded hover:bg-[#FF3300]/10 text-[#4D4D4D] hover:text-[#FF3300] cursor-pointer"
                  title="Delete slot"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </>
  );
};
