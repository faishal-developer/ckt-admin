"use client";

import React from "react";
import { CheckCheck, XCircle, Download, X } from "lucide-react";

interface BulkActionBarProps {
  selectedCount: number;
  onVerifySelected: () => void;
  onMarkFalseSelected: () => void;
  onExportSelected: () => void;
  onClearSelection: () => void;
}

export const BulkActionBar: React.FC<BulkActionBarProps> = ({
  selectedCount,
  onVerifySelected,
  onMarkFalseSelected,
  onExportSelected,
  onClearSelection,
}) => {
  if (selectedCount < 2) return null;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 bg-[#0C3B79] text-white rounded-full px-5 py-2.5 shadow-2xl flex items-center gap-3.5 border border-white/20 animate-in fade-in slide-in-from-bottom-5 duration-200">
      <div className="flex items-center gap-2 pr-2 border-r border-white/20">
        <span className="w-5 h-5 rounded-full bg-[#1877F2] text-xs font-bold flex items-center justify-center">
          {selectedCount}
        </span>
        <span className="text-xs font-semibold">Selected</span>
      </div>

      {/* Verify Selected */}
      <button
        type="button"
        onClick={onVerifySelected}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#22B573] hover:bg-[#1fa066] text-xs font-bold transition-colors cursor-pointer"
      >
        <CheckCheck className="w-3.5 h-3.5" />
        <span>Verify Selected</span>
      </button>

      {/* Mark False */}
      <button
        type="button"
        onClick={onMarkFalseSelected}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FF3300] hover:bg-[#e02e00] text-xs font-bold transition-colors cursor-pointer"
      >
        <XCircle className="w-3.5 h-3.5" />
        <span>Mark False</span>
      </button>

      {/* Export Selected */}
      <button
        type="button"
        onClick={onExportSelected}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-xs font-semibold transition-colors cursor-pointer"
      >
        <Download className="w-3.5 h-3.5" />
        <span>Export</span>
      </button>

      {/* Clear Selection */}
      <button
        type="button"
        onClick={onClearSelection}
        className="p-1 rounded-full text-white/70 hover:text-white transition-colors ml-1"
        title="Clear Selection"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};
