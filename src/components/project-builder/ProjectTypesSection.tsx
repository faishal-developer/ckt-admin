"use client";

import React, { useState } from "react";
import { Pencil, Plus, X } from "lucide-react";
import { ProjectComponentType } from "./types";

interface ProjectTypesSectionProps {
  componentTypes: ProjectComponentType[];
  activeTypeId: string;
  onSelectType: (typeId: string) => void;
  onRenameType: (typeId: string, name: string) => void;
  onToggleRequiredType: (typeId: string, required: boolean) => void;
  onAddNewType: () => void;
  onRemoveType: (type: ProjectComponentType) => void;
}

export const ProjectTypesSection: React.FC<ProjectTypesSectionProps> = ({
  componentTypes,
  activeTypeId,
  onSelectType,
  onRenameType,
  onToggleRequiredType,
  onAddNewType,
  onRemoveType,
}) => {
  const [editingTypeId, setEditingTypeId] = useState<string | null>(null);

  return (
    <div className="bg-[#F1F4F7] rounded-[5px] p-4 flex flex-col gap-3">
      <label className="text-xs font-bold text-[#4D4D4D]">Set Category Type:</label>
      <div className="flex flex-col gap-2">
        {componentTypes.map((type, idx) => {
          const isSelected = type.id === activeTypeId;
          const isEditingName = editingTypeId === type.id;
          return (
            <div key={type.id} className="flex flex-wrap items-center gap-2.5">
              <span className="w-[24px] h-[24px] rounded-[3px] bg-white border border-slate-200 text-xs font-bold text-[#4D4D4D] flex items-center justify-center shrink-0">
                {type.badgeCode}
              </span>

              {isEditingName ? (
                <input
                  type="text"
                  autoFocus
                  value={type.name}
                  onChange={(e) => onRenameType(type.id, e.target.value)}
                  onBlur={() => setEditingTypeId(null)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") setEditingTypeId(null);
                  }}
                  className="w-[260px] sm:w-[300px] h-[40px] px-4 rounded-full bg-white border-2 border-[#1877F2] text-sm font-bold text-[#4D4D4D] focus:outline-none"
                />
              ) : (
                <button
                  type="button"
                  onClick={() => onSelectType(type.id)}
                  onDoubleClick={() => setEditingTypeId(type.id)}
                  className={`w-[240px] sm:w-[300px] h-[40px] px-5 rounded-full text-sm transition-all cursor-pointer flex items-center justify-between ${
                    isSelected
                      ? "bg-[#1877F2] text-white font-bold shadow-sm"
                      : "bg-white border border-slate-200 text-[#9CA3AF] font-medium hover:border-[#1877F2]"
                  }`}
                >
                  <span className="truncate">{type.name}</span>
                  <Pencil
                    onClick={(e) => {
                      e.stopPropagation();
                      setEditingTypeId(type.id);
                    }}
                    className={`w-3.5 h-3.5 shrink-0 ${isSelected ? "text-white/80" : "text-[#9CA3AF]"}`}
                  />
                </button>
              )}

              {idx >= 3 && (
                <label className="flex items-center gap-1.5 text-[11px] font-semibold text-[#4D4D4D] cursor-pointer">
                  <input
                    type="checkbox"
                    checked={type.isRequiredDefault}
                    onChange={(e) => onToggleRequiredType(type.id, e.target.checked)}
                    className="w-3.5 h-3.5 accent-[#1877F2]"
                  />
                  <span>Required Type</span>
                </label>
              )}

              <button
                type="button"
                onClick={() => onRemoveType(type)}
                className="w-[24px] h-[24px] rounded-[3px] bg-white border border-slate-200 hover:border-[#FF3300] hover:text-[#FF3300] text-[#4D4D4D] flex items-center justify-center cursor-pointer"
                title="Remove Type"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          );
        })}
      </div>

      <div className="border-t border-slate-200/50 pt-3 flex justify-center">
        <button
          type="button"
          onClick={() => {
            onAddNewType();
          }}
          className="w-[200px] h-[30px] rounded-full bg-white border border-slate-200 hover:border-[#1877F2] text-xs font-bold text-[#1877F2] flex items-center justify-center gap-1 cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Set New Type</span>
        </button>
      </div>
    </div>
  );
};
