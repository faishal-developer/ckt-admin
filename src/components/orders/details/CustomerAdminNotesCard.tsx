"use client";

import React, { useState } from "react";
import { FileEdit, Plus, Check, X } from "lucide-react";
import { CustomerNoteInfo, AdminNoteInfo } from "./singleOrderTypes";

interface CustomerAdminNotesCardProps {
  customerNote: CustomerNoteInfo;
  adminNotes: AdminNoteInfo[];
  onAddAdminNote: (note: string) => void;
}

export function CustomerAdminNotesCard({
  customerNote,
  adminNotes,
  onAddAdminNote,
}: CustomerAdminNotesCardProps) {
  const [isAddingNote, setIsAddingNote] = useState(false);
  const [newNoteText, setNewNoteText] = useState("");

  const handleSaveNote = () => {
    if (!newNoteText.trim()) return;
    onAddAdminNote(newNoteText.trim());
    setNewNoteText("");
    setIsAddingNote(false);
  };

  return (
    <div className="rounded-[5px] bg-[#F1F4F7] p-3 space-y-3">
      {/* 1. Customer Note Section */}
      <div className="space-y-1.5">
        <div className="flex items-center gap-1.5 text-xs font-bold text-[#4D4D4D]">
          <FileEdit className="w-3.5 h-3.5 text-[#1877F2]" />
          <span>Customer Note</span>
        </div>
        <div className="bg-white rounded-[5px] border border-[#E2E8F0] p-2.5 text-xs text-[#334155] leading-relaxed">
          {customerNote.note ? (
            <p>{customerNote.note}</p>
          ) : (
            <p className="text-gray-400 italic">No checkout note provided by customer.</p>
          )}
        </div>
      </div>

      {/* 2. Admin Note Section */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-xs font-bold text-[#4D4D4D]">
          <div className="flex items-center gap-1.5">
            <FileEdit className="w-3.5 h-3.5 text-[#1877F2]" />
            <span>Admin Note</span>
          </div>
          <button
            type="button"
            onClick={() => setIsAddingNote(true)}
            className="text-[11px] font-bold text-[#1877F2] hover:underline flex items-center gap-0.5"
          >
            <Plus className="w-3 h-3" /> Add
          </button>
        </div>

        {/* Existing Admin Notes */}
        <div className="space-y-2">
          {adminNotes.map((note, idx) => (
            <div
              key={idx}
              className="bg-white rounded-[5px] border border-[#E2E8F0] p-2.5 space-y-1"
            >
              <div className="text-[10px] text-[#9CA3AF] font-medium">
                {note.author} {note.timestamp}
              </div>
              <p className="text-xs text-[#334155] font-medium leading-relaxed">
                &ldquo;{note.note}&rdquo;
              </p>
            </div>
          ))}

          {/* Inline Add Note Form */}
          {isAddingNote && (
            <div className="bg-white rounded-[5px] border border-[#1877F2] p-2.5 space-y-2 animate-in fade-in">
              <textarea
                value={newNoteText}
                onChange={(e) => setNewNoteText(e.target.value)}
                placeholder="Enter internal admin note..."
                rows={2}
                className="w-full text-xs text-[#334155] focus:outline-none resize-none"
              />
              <div className="flex items-center justify-end gap-1.5 pt-1 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setIsAddingNote(false)}
                  className="px-2 py-1 rounded text-[11px] font-semibold text-gray-500 hover:bg-gray-100"
                >
                  <X className="w-3 h-3" />
                </button>
                <button
                  type="button"
                  onClick={handleSaveNote}
                  className="px-2.5 py-1 rounded bg-[#1877F2] text-white text-[11px] font-bold hover:bg-[#1664D9] flex items-center gap-1"
                >
                  <Check className="w-3 h-3" /> Save
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
