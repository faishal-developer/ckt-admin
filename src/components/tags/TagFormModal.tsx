'use client';

import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { TagItem, TagFormData } from './types';

interface TagFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  tagToEdit?: TagItem | null;
}

export const TagFormModal: React.FC<TagFormModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
  tagToEdit,
}) => {
  const isEditMode = Boolean(tagToEdit);

  // Form State initialized from tagToEdit
  const [name, setName] = useState(tagToEdit?.name || '');
  const [metaTitle, setMetaTitle] = useState(tagToEdit?.metaTitle || '');
  const [metaDescription, setMetaDescription] = useState(tagToEdit?.metaDescription || '');
  const [keyword, setKeyword] = useState(tagToEdit?.keyword || '');
  const [isActive, setIsActive] = useState(tagToEdit?.isActive !== false);
  const [frontView, setFrontView] = useState(tagToEdit?.frontView !== false);

  const [displayId, setDisplayId] = useState(tagToEdit?.displayId || '#TAG-001');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Fetch next ID on create mode
  useEffect(() => {
    if (!isOpen || isEditMode) return;
    let mounted = true;

    async function loadNextId() {
      try {
        const res = await fetch('/api/admin/tags/next-id');
        if (res.ok) {
          const json = await res.json();
          if (mounted && json.nextId) {
            setDisplayId(json.nextId);
          }
        }
      } catch {
        // Fallback
      }
    }

    loadNextId();
    return () => { mounted = false; };
  }, [isOpen, isEditMode]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!name.trim()) {
      setErrorMessage('Tag Name is required');
      return;
    }

    setIsSubmitting(true);
    try {
      const payload: TagFormData = {
        name: name.trim(),
        metaTitle: metaTitle.trim() || undefined,
        metaDescription: metaDescription.trim() || undefined,
        keyword: keyword.trim() || undefined,
        isActive,
        frontView,
      };

      const url = isEditMode
        ? `/api/admin/tags/${tagToEdit!.id}`
        : '/api/admin/tags';
      const method = isEditMode ? 'PATCH' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.message || 'Failed to save tag');
      }

      onSuccess();
      onClose();
    } catch (err: unknown) {
      setErrorMessage(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/50 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div className="relative w-full max-w-[908px] bg-[#F9FAFB] border-4 border-[#E2E8F0] rounded-[5px] p-[18px] shadow-2xl my-6">
        {/* Close Button Top Right */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white border border-gray-300 flex items-center justify-center text-gray-500 hover:text-gray-800 hover:bg-gray-100 transition-colors cursor-pointer z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Top Header Area */}
        <div className="relative flex flex-col items-center mb-6 text-center">
          {/* Top-Left ID Pill (149px × 29px) */}
          <div className="sm:absolute sm:left-0 sm:top-2 mb-3 sm:mb-0 w-[149px] h-[29px] rounded-full bg-white border border-[#9CA3AF] flex items-center justify-center text-xs font-medium text-[#9CA3AF]">
            Generated ID: {displayId}
          </div>

          {/* Top-Center Title Pill (366px × 50px) */}
          <div className="w-[366px] max-w-full h-[50px] rounded-full bg-[#1877F2] flex items-center justify-center text-white text-base sm:text-lg font-bold shadow-xs">
            <span>{isEditMode ? 'Edit Tag' : '+ Add New Tag'}</span>
          </div>

          {/* Subtitle */}
          <p className="text-xs sm:text-sm text-[#9CA3AF] mt-2 font-medium">
            Manage and Update Tag
          </p>
        </div>

        {/* Header Toggle Row (Right-aligned above General Info card) */}
        <div className="flex items-center justify-end gap-6 mb-3 px-1 select-none">
          {/* Status Toggle */}
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-[#4D4D4D]">Status:</span>
            <button
              type="button"
              onClick={() => setIsActive(!isActive)}
              className="w-[99px] h-[39px] rounded-full bg-white border border-[#9CA3AF] p-1 relative transition-colors cursor-pointer focus:outline-none"
            >
              <div
                className={`w-[30px] h-[30px] rounded-full shadow-xs transition-transform duration-200 ${
                  isActive ? 'translate-x-[58px] bg-[#25D366]' : 'translate-x-0 bg-[#FF3300]'
                }`}
              />
            </button>
          </div>

          {/* Front View Toggle */}
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-[#4D4D4D]">Front View:</span>
            <button
              type="button"
              onClick={() => setFrontView(!frontView)}
              className="w-[99px] h-[39px] rounded-full bg-white border border-[#9CA3AF] p-1 relative transition-colors cursor-pointer focus:outline-none"
            >
              <div
                className={`w-[30px] h-[30px] rounded-full shadow-xs transition-transform duration-200 ${
                  frontView ? 'translate-x-[58px] bg-[#25D366]' : 'translate-x-0 bg-[#9CA3AF]'
                }`}
              />
            </button>
          </div>
        </div>

        {errorMessage && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-600 text-xs sm:text-sm rounded-[5px]">
            {errorMessage}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Section: General Info */}
          <div>
            <h3 className="text-base font-bold text-[#4D4D4D] mb-2 px-1">General Info</h3>
            <div className="bg-white border border-[#1877F2] rounded-[10px] p-6 space-y-4">
              {/* 1. Tag Name */}
              <div className="space-y-1">
                <label className="block text-sm font-semibold text-[#4D4D4D]">
                  Tag Name <span className="text-[#FF3300]">*</span>
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Set Tag Name (e.g. Arduin Company, ESP32 IoT)"
                  className="w-full h-[50px] bg-[#F9FAFB] border-2 border-[#9CA3AF] rounded-[5px] px-4 text-sm text-[#4D4D4D] focus:outline-none focus:border-[#1877F2] transition-colors"
                  required
                />
                <p className="text-[11px] text-[#9CA3AF] font-medium">Set Tag Name</p>
              </div>

              {/* 2. Meta Title */}
              <div className="space-y-1">
                <label className="block text-sm font-semibold text-[#4D4D4D]">
                  Meta Title
                </label>
                <input
                  type="text"
                  value={metaTitle}
                  onChange={(e) => setMetaTitle(e.target.value)}
                  placeholder="Meta Title"
                  className="w-full h-[50px] bg-[#F9FAFB] border-2 border-[#9CA3AF] rounded-[5px] px-4 text-sm text-[#4D4D4D] focus:outline-none focus:border-[#1877F2] transition-colors"
                />
                <p className="text-[11px] text-[#9CA3AF] font-medium">Meta Title</p>
              </div>

              {/* 3. Meta Description */}
              <div className="space-y-1">
                <label className="block text-sm font-semibold text-[#4D4D4D]">
                  Meta Description
                </label>
                <textarea
                  value={metaDescription}
                  onChange={(e) => setMetaDescription(e.target.value)}
                  placeholder="Meta Description"
                  rows={3}
                  className="w-full h-[80px] bg-[#F9FAFB] border-2 border-[#9CA3AF] rounded-[5px] p-3 text-sm text-[#4D4D4D] focus:outline-none focus:border-[#1877F2] transition-colors resize-none"
                />
                <p className="text-[11px] text-[#9CA3AF] font-medium">Meta Description</p>
              </div>

              {/* 4. Keyword */}
              <div className="space-y-1">
                <label className="block text-sm font-semibold text-[#4D4D4D]">
                  Keyword
                </label>
                <input
                  type="text"
                  value={keyword}
                  onChange={(e) => setKeyword(e.target.value)}
                  placeholder="Keyword (comma separated)"
                  className="w-full h-[50px] bg-[#F9FAFB] border-2 border-[#9CA3AF] rounded-[5px] px-4 text-sm text-[#4D4D4D] focus:outline-none focus:border-[#1877F2] transition-colors"
                />
                <p className="text-[11px] text-[#9CA3AF] font-medium">Keyword</p>
              </div>
            </div>
          </div>

          {/* Footer Action Buttons (Spaced centered row below General Info card) */}
          <div className="pt-4 flex items-center justify-center gap-6 sm:gap-[108px]">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-[227px] h-[57px] rounded-[10px] bg-[#1877F2] text-white text-base sm:text-lg font-bold shadow-sm hover:bg-[#1465cc] active:scale-[0.99] disabled:opacity-50 transition-all cursor-pointer flex items-center justify-center"
            >
              {isSubmitting ? 'Saving...' : isEditMode ? 'Update' : 'Create'}
            </button>

            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="w-[153px] h-[57px] rounded-[10px] bg-[#E5E5E5] hover:bg-slate-300 text-[#4D4D4D] text-base sm:text-lg font-bold transition-all cursor-pointer flex items-center justify-center"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
