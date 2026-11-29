'use client';

import React from 'react';
import { Loader2 } from 'lucide-react';
import { CategoryItem } from './types';

interface CategoryDeleteModalProps {
  candidate: CategoryItem | null;
  isDeleting: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export const CategoryDeleteModal: React.FC<CategoryDeleteModalProps> = ({
  candidate,
  isDeleting,
  onClose,
  onConfirm,
}) => {
  if (!candidate) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4 backdrop-blur-sm">
      <div className="bg-white rounded-lg p-5 max-w-md w-full shadow-xl space-y-4">
        <h3 className="text-lg font-bold text-gray-900">Confirm Deletion</h3>
        <p className="text-sm text-gray-600">
          Are you sure you want to delete <strong className="text-gray-900">{candidate.name}</strong> ({candidate.code})?
        </p>
        <div className="p-3 bg-amber-50 border border-amber-200 rounded text-xs text-amber-800">
          Warning: If this category has subcategories or associated products, deletion will be blocked by backend integrity rules.
        </div>
        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            disabled={isDeleting}
            className="px-4 py-2 rounded bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-medium"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={isDeleting}
            className="px-4 py-2 rounded bg-red-600 hover:bg-red-700 text-white text-sm font-medium flex items-center gap-1.5"
          >
            {isDeleting && <Loader2 className="w-4 h-4 animate-spin" />}
            <span>Delete Category</span>
          </button>
        </div>
      </div>
    </div>
  );
};
