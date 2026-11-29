'use client';

import React from 'react';
import { X, Tag, Eye, CheckCircle2, XCircle, Pencil } from 'lucide-react';
import { TagItem } from './types';

interface TagDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  tag: TagItem | null;
  onEdit: (tag: TagItem) => void;
}

export const TagDetailModal: React.FC<TagDetailModalProps> = ({
  isOpen,
  onClose,
  tag,
  onEdit,
}) => {
  if (!isOpen || !tag) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/50 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="relative w-full max-w-[650px] bg-white border border-[#E2E8F0] rounded-[10px] p-6 shadow-2xl space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-100 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-full bg-blue-50 text-[#1877F2] flex items-center justify-center">
              <Tag className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#4D4D4D]">Tag Details</h2>
              <span className="text-xs font-mono text-[#1877F2] bg-blue-50 px-2 py-0.5 rounded">
                {tag.displayId}
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center text-gray-500 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-2 gap-4 text-xs sm:text-sm">
          <div className="bg-[#F9FAFB] p-3 rounded-[6px] border border-gray-100">
            <span className="text-gray-400 block mb-1">Tag Name</span>
            <strong className="text-[#4D4D4D] text-base">{tag.name}</strong>
          </div>
          <div className="bg-[#F9FAFB] p-3 rounded-[6px] border border-gray-100">
            <span className="text-gray-400 block mb-1">Slug</span>
            <strong className="text-[#4D4D4D] font-mono text-xs">{tag.slug}</strong>
          </div>
          <div className="bg-[#F9FAFB] p-3 rounded-[6px] border border-gray-100">
            <span className="text-gray-400 block mb-1">Total Products Tagged</span>
            <strong className="text-[#1877F2]">{tag.totalProducts} Products</strong>
          </div>
          <div className="bg-[#F9FAFB] p-3 rounded-[6px] border border-gray-100">
            <span className="text-gray-400 block mb-1">Created At</span>
            <strong className="text-[#4D4D4D]">{new Date(tag.createdAt).toLocaleDateString()}</strong>
          </div>
        </div>

        {/* Status & View Control Badges */}
        <div className="flex items-center gap-4 text-xs font-semibold">
          <div className="flex items-center gap-1.5">
            <span className="text-gray-400">Status:</span>
            {tag.isActive ? (
              <span className="inline-flex items-center gap-1 text-[#25D366] bg-green-50 px-2 py-0.5 rounded-full">
                <CheckCircle2 className="w-3.5 h-3.5" /> Active
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 text-[#FF3300] bg-red-50 px-2 py-0.5 rounded-full">
                <XCircle className="w-3.5 h-3.5" /> Inactive
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            <span className="text-gray-400">Front View:</span>
            {tag.frontView ? (
              <span className="inline-flex items-center gap-1 text-[#1877F2] bg-blue-50 px-2 py-0.5 rounded-full">
                <Eye className="w-3.5 h-3.5" /> Visible
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
                Hidden
              </span>
            )}
          </div>
        </div>

        {/* SEO Metadata */}
        <div className="space-y-3 bg-[#F9FAFB] p-4 rounded-[6px] border border-gray-100 text-xs">
          <div>
            <span className="text-gray-400 block mb-0.5 font-bold uppercase tracking-wider">
              Meta Title
            </span>
            <p className="text-[#4D4D4D] font-medium">{tag.metaTitle || '—'}</p>
          </div>
          <div>
            <span className="text-gray-400 block mb-0.5 font-bold uppercase tracking-wider">
              Meta Description
            </span>
            <p className="text-[#4D4D4D] leading-relaxed">{tag.metaDescription || '—'}</p>
          </div>
          <div>
            <span className="text-gray-400 block mb-0.5 font-bold uppercase tracking-wider">
              Keywords
            </span>
            <p className="text-[#4D4D4D]">{tag.keyword || '—'}</p>
          </div>
        </div>

        {/* Footer */}
        <div className="pt-2 border-t border-gray-100 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-[6px] bg-[#E2E8F0] hover:bg-slate-200 text-xs font-bold text-[#4D4D4D] transition-colors cursor-pointer"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onEdit(tag);
            }}
            className="px-5 py-2.5 rounded-[6px] bg-[#1877F2] hover:bg-[#1465cc] text-xs font-bold text-white flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Pencil className="w-3.5 h-3.5" />
            <span>Edit Tag</span>
          </button>
        </div>
      </div>
    </div>
  );
};
