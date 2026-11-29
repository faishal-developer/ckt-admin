'use client';

import React, { useState } from 'react';
import { AlertTriangle, Trash2, X } from 'lucide-react';
import { TagItem } from './types';

interface TagDeleteModalProps {
  isOpen: boolean;
  onClose: () => void;
  tag: TagItem | null;
  onConfirm: (id: string) => Promise<void>;
}

export const TagDeleteModal: React.FC<TagDeleteModalProps> = ({
  isOpen,
  onClose,
  tag,
  onConfirm,
}) => {
  const [isDeleting, setIsDeleting] = useState(false);

  if (!isOpen || !tag) return null;

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await onConfirm(tag.id);
      onClose();
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="relative w-full max-w-[450px] bg-white border border-[#E2E8F0] rounded-[10px] p-6 shadow-2xl space-y-4">
        {/* Warning Icon & Title */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-red-100 text-[#FF3300] flex items-center justify-center shrink-0">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-[#4D4D4D]">Delete Tag</h3>
            <p className="text-xs text-gray-500">This action cannot be undone.</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="ml-auto text-gray-400 hover:text-gray-600 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="bg-red-50/60 border border-red-100 rounded-[6px] p-3 text-xs text-[#4D4D4D] space-y-1">
          <p>
            Are you sure you want to delete <strong className="text-red-600 font-bold">{tag.name}</strong> ({tag.displayId})?
          </p>
          <p className="text-gray-500">
            This tag is linked to {tag.totalProducts} product(s). Deleting it will remove the tag assignment across all tagged products.
          </p>
        </div>

        {/* Actions */}
        <div className="pt-2 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            disabled={isDeleting}
            className="px-4 py-2 rounded-[6px] bg-[#E2E8F0] hover:bg-slate-200 text-xs font-bold text-[#4D4D4D] transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleDelete}
            disabled={isDeleting}
            className="px-4 py-2 rounded-[6px] bg-[#FF3300] hover:bg-red-700 text-xs font-bold text-white flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>{isDeleting ? 'Deleting...' : 'Delete'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
