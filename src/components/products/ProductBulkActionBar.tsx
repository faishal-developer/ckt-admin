"use client";

import React from "react";
import { CheckCircle2, Ban, Trash2, Download, X } from "lucide-react";

interface ProductBulkActionBarProps {
  selectedCount: number;
  onActivateSelected: () => void;
  onDeactivateSelected: () => void;
  onDeleteSelected: () => void;
  onExportSelected: () => void;
  onDeselectAll: () => void;
}

export const ProductBulkActionBar: React.FC<ProductBulkActionBarProps> = ({
  selectedCount,
  onActivateSelected,
  onDeactivateSelected,
  onDeleteSelected,
  onExportSelected,
  onDeselectAll,
}) => {
  if (selectedCount === 0) return null;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 bg-[#1E293B] text-white px-4 py-2.5 sm:px-5 sm:py-3 rounded-2xl sm:rounded-full shadow-2xl flex flex-wrap sm:flex-nowrap items-center justify-between gap-2.5 sm:gap-4 border border-slate-700 animate-in fade-in slide-in-from-bottom-4 duration-200 w-[calc(100vw-2rem)] max-w-xl">
      <div className="flex items-center gap-2 pr-3 border-r border-slate-700 text-xs font-semibold">
        <span className="w-5 h-5 rounded-full bg-[#1877F2] text-white flex items-center justify-center text-[11px] font-bold">
          {selectedCount}
        </span>
        <span>Selected</span>
      </div>

      <div className="flex items-center gap-2">
        {/* Activate */}
        <button
          type="button"
          onClick={onActivateSelected}
          className="h-8 px-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          <CheckCircle2 className="w-3.5 h-3.5" />
          <span>Activate</span>
        </button>

        {/* Deactivate */}
        <button
          type="button"
          onClick={onDeactivateSelected}
          className="h-8 px-3 rounded-full bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          <Ban className="w-3.5 h-3.5" />
          <span>Deactivate</span>
        </button>

        {/* Delete */}
        <button
          type="button"
          onClick={onDeleteSelected}
          className="h-8 px-3 rounded-full bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Delete</span>
        </button>

        {/* Export */}
        <button
          type="button"
          onClick={onExportSelected}
          className="h-8 px-3 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Export</span>
        </button>
      </div>

      {/* Deselect */}
      <button
        type="button"
        onClick={onDeselectAll}
        className="text-gray-400 hover:text-white transition-colors pl-2 cursor-pointer"
        title="Deselect all"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};
