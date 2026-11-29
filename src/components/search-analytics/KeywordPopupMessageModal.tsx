"use client";

import React, { useState, useEffect } from "react";
import { X, MessageSquare, Check, Sparkles } from "lucide-react";
import { KeywordSearchLogRow } from "@/types/searchAnalytics";

interface KeywordPopupMessageModalProps {
  row: KeywordSearchLogRow | null;
  isOpen?: boolean;
  onClose: () => void;
  onSave?: (rowId: string, updatedNote: string) => void;
}

export const KeywordPopupMessageModal: React.FC<KeywordPopupMessageModalProps> = ({
  row,
  isOpen = true,
  onClose,
  onSave,
}) => {
  const [prevRowId, setPrevRowId] = useState<string | undefined>(row?.id);
  const [note, setNote] = useState(row?.suggestedAction || "");
  const [isSaved, setIsSaved] = useState(false);

  if (row && row.id !== prevRowId) {
    setPrevRowId(row.id);
    setNote(row.suggestedAction || "");
    setIsSaved(false);
  }

  // Handle ESC key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !row) return null;

  const handleSave = () => {
    if (onSave) {
      onSave(row.id, note);
    }
    setIsSaved(true);
    setTimeout(() => {
      onClose();
    }, 600);
  };

  const isMatch = row.status === "Match";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in duration-150">
      <div
        className="relative w-full max-w-[560px] bg-white rounded-[10px] shadow-2xl border border-[#9CA3AF]/40 overflow-hidden"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#F9FAFB] border-b border-[#E2EDF4]">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-[#1877F2]/10 flex items-center justify-center text-[#1877F2]">
              <MessageSquare className="size-4" />
            </div>
            <div>
              <h2 id="modal-title" className="text-sm font-bold text-[#0C3B79]">
                Search Query & Merchandising Rule
              </h2>
              <p className="text-[11px] text-[#808080]">
                Logged on {row.date} at {row.time}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center text-[#808080] hover:text-[#4D4D4D] hover:bg-gray-200/60 transition cursor-pointer"
            aria-label="Close modal"
          >
            <X className="size-4" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-4">
          {/* Query Summary Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 p-3 rounded-[6px] bg-[#F1F4F7] border border-[#9CA3AF]/30 text-xs">
            <div>
              <span className="text-[10px] text-[#808080] block font-medium">Keyword</span>
              <span className="font-bold text-[#1877F2] truncate block">{row.keyword}</span>
            </div>
            <div>
              <span className="text-[10px] text-[#808080] block font-medium">Customer / User</span>
              <span className="font-semibold text-[#4D4D4D] truncate block">{row.user}</span>
            </div>
            <div>
              <span className="text-[10px] text-[#808080] block font-medium">Match Status</span>
              <span
                className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold mt-0.5 ${isMatch ? "bg-[#E8FFEA] text-[#25D366]" : "bg-[#FFEAE8] text-[#FF3300]"
                  }`}
              >
                {row.status}
              </span>
            </div>
            <div>
              <span className="text-[10px] text-[#808080] block font-medium">Results Count</span>
              <span className="font-bold text-[#0C3B79]">{row.resultCount} items</span>
            </div>
          </div>

          {/* Customer Log / Popup Note */}
          <div>
            <label className="text-xs font-semibold text-[#4D4D4D] block mb-1">
              Customer Search Activity Notice
            </label>
            <div className="p-3 rounded-[6px] bg-[#F9FAFB] border border-[#E2EDF4] text-xs text-[#4D4D4D] leading-relaxed">
              {row.popupMessage || "No additional search telemetry attached to this query session."}
            </div>
          </div>

          {/* Admin Merchandising Rule / Response Note */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label htmlFor="merch-rule" className="text-xs font-semibold text-[#0C3B79] flex items-center gap-1">
                <Sparkles className="size-3 text-[#1877F2]" />
                Admin Action / Synonym Redirect Note
              </label>
              <span className="text-[10px] text-[#808080]">Editable</span>
            </div>
            <textarea
              id="merch-rule"
              rows={3}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Configure search redirect, synonym alias, or restock notification..."
              className="w-full text-xs text-[#4D4D4D] p-3 rounded-[6px] border border-[#9CA3AF] bg-white focus:outline-none focus:border-[#1877F2] focus:ring-1 focus:ring-[#1877F2]"
            />
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-end gap-3 px-6 py-3.5 bg-[#F9FAFB] border-t border-[#E2EDF4]">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-[6px] text-xs font-semibold text-[#4D4D4D] bg-white border border-[#9CA3AF] hover:bg-gray-100 transition cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSave}
            disabled={isSaved}
            className={`px-4 py-2 rounded-[6px] text-xs font-semibold text-white transition flex items-center gap-1.5 cursor-pointer ${isSaved ? "bg-[#25D366]" : "bg-[#1877F2] hover:bg-[#1877F2]/90 shadow-xs"
              }`}
          >
            {isSaved ? (
              <>
                <Check className="size-3.5" />
                Rule Saved!
              </>
            ) : (
              "Save Merchandising Rule"
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

