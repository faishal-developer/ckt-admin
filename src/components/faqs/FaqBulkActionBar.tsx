// admin/src/components/faqs/FaqBulkActionBar.tsx
'use client';

import React from 'react';
import { Trash2, CheckCircle2, X } from 'lucide-react';
import { FaqStatus } from './types';

interface FaqBulkActionBarProps {
  selectedCount: number;
  onClearSelection: () => void;
  onBulkStatusChange: (status: FaqStatus) => void;
  onBulkDelete: () => void;
}

export const FaqBulkActionBar: React.FC<FaqBulkActionBarProps> = ({
  selectedCount,
  onClearSelection,
  onBulkStatusChange,
  onBulkDelete,
}) => {
  if (selectedCount === 0) return null;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 bg-[#0C3B79] text-white px-5 py-3 rounded-full shadow-2xl flex items-center gap-4 text-xs font-medium animate-in fade-in slide-in-from-bottom-4">
      <div className="flex items-center gap-2">
        <span className="w-6 h-6 rounded-full bg-[#1877F2] flex items-center justify-center font-bold text-[11px]">
          {selectedCount}
        </span>
        <span>Selected</span>
      </div>

      <div className="h-4 w-px bg-white/20" />

      {/* Bulk Status Dropdown */}
      <div className="flex items-center gap-1.5">
        <CheckCircle2 className="w-4 h-4 text-[#22B573]" />
        <select
          defaultValue=""
          onChange={(e) => {
            if (e.target.value) {
              onBulkStatusChange(e.target.value as FaqStatus);
              e.target.value = '';
            }
          }}
          className="bg-white/10 hover:bg-white/20 text-white rounded px-2.5 py-1 text-xs font-semibold focus:outline-none cursor-pointer"
        >
          <option value="" disabled className="text-gray-900 bg-white">
            Set Status...
          </option>
          <option value="APPROVED" className="text-gray-900 bg-white">
            Mark Approved
          </option>
          <option value="ANSWERED" className="text-gray-900 bg-white">
            Mark Answered
          </option>
          <option value="PENDING" className="text-gray-900 bg-white">
            Mark Pending
          </option>
          <option value="ON_HOLD" className="text-gray-900 bg-white">
            Mark On Hold
          </option>
          <option value="CANCEL" className="text-gray-900 bg-white">
            Mark Cancel
          </option>
        </select>
      </div>

      <div className="h-4 w-px bg-white/20" />

      {/* Bulk Delete */}
      <button
        type="button"
        onClick={onBulkDelete}
        className="flex items-center gap-1 text-red-300 hover:text-red-100 hover:bg-red-500/20 px-2.5 py-1 rounded transition-colors cursor-pointer"
      >
        <Trash2 className="w-3.5 h-3.5" />
        <span>Delete Selected</span>
      </button>

      {/* Clear Selection */}
      <button
        type="button"
        onClick={onClearSelection}
        title="Deselect all"
        className="p-1 rounded-full hover:bg-white/10 text-white/70 hover:text-white transition-colors cursor-pointer ml-1"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};
