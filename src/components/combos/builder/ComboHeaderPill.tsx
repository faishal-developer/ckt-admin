"use client";

import React from "react";
import { RotateCcw } from "lucide-react";

interface ComboHeaderPillProps {
  isEditMode: boolean;
  activeComboTitle?: string;
  onResetToNew: () => void;
}

export const ComboHeaderPill: React.FC<ComboHeaderPillProps> = ({
  isEditMode,
  activeComboTitle,
  onResetToNew,
}) => {
  return (
    <div className="w-full max-w-[600px] mx-auto min-h-[50px] rounded-full bg-slate-200 border border-slate-300 flex items-center justify-between px-4 sm:px-6 shadow-2xs">
      <div className="flex items-center gap-2.5 min-w-0">
        <h1 className="text-[#4D4D4D] font-bold text-base sm:text-lg tracking-tight shrink-0">
          New Combo / Edit Combo
        </h1>

        {isEditMode && activeComboTitle && (
          <span
            className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#1877F2] text-white truncate max-w-[180px] sm:max-w-[220px]"
            title={`Editing: ${activeComboTitle}`}
          >
            Editing: {activeComboTitle}
          </span>
        )}
      </div>

      {isEditMode && (
        <button
          type="button"
          onClick={onResetToNew}
          className="text-xs font-semibold text-[#1877F2] hover:text-[#1664d9] flex items-center gap-1 shrink-0 transition-colors cursor-pointer bg-white/70 hover:bg-white px-2.5 py-1 rounded-full border border-slate-200"
          title="Reset to New Combo"
        >
          <RotateCcw className="w-3 h-3" />
          <span className="hidden sm:inline">Reset to New</span>
          <span className="sm:hidden">Reset</span>
        </button>
      )}
    </div>
  );
};
