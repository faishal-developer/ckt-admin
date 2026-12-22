'use client';

import React, { useState } from 'react';
import { AlertTriangle, X, Loader2 } from 'lucide-react';
import { CategoryItem } from './types';

interface CategorySafeDeleteModalProps {
  category: CategoryItem | null;
  categoriesList: CategoryItem[];
  isOpen: boolean;
  isDeleting: boolean;
  onClose: () => void;
  onConfirm: (categoryId: string, reassignToId?: string) => Promise<void>;
}

export const CategorySafeDeleteModal: React.FC<CategorySafeDeleteModalProps> = ({
  category,
  categoriesList,
  isOpen,
  isDeleting,
  onClose,
  onConfirm,
}) => {
  const [reassignToId, setReassignToId] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!isOpen || !category) return null;

  // Filter out self and any descendants as invalid reassignment targets
  const invalidTargetIds = new Set<string>([category.id]);
  const addDescendants = (parentId: string) => {
    const children = categoriesList.filter((c) => c.parentId === parentId);
    for (const child of children) {
      invalidTargetIds.add(child.id);
      addDescendants(child.id);
    }
  };
  addDescendants(category.id);

  const validTargets = categoriesList.filter((c) => !invalidTargetIds.has(c.id));

  // Count immediate children & direct products
  const childCategories = categoriesList.filter((c) => c.parentId === category.id);
  const subcategoryCount = childCategories.length;
  const productCount = category.productCount || 0;
  const hasDependencies = subcategoryCount > 0 || productCount > 0;

  const handleExecuteDelete = async () => {
    setErrorMsg(null);
    if (hasDependencies && !reassignToId) {
      setErrorMsg('Please select a target category to reassign dependent items.');
      return;
    }

    try {
      await onConfirm(category.id, reassignToId || undefined);
      onClose();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Failed to delete category.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-150">
      <div className="w-full max-w-[500px] bg-white border border-[#E2E8F0] rounded-[8px] p-6 space-y-5 shadow-2xl relative">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 p-1 rounded-full hover:bg-gray-100 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center text-[#FF3300] shrink-0">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-[#4D4D4D]">Delete Category</h3>
            <p className="text-xs text-gray-500">
              Are you sure you want to delete &quot;{category.name}&quot;?
            </p>
          </div>
        </div>

        {/* Dependencies Alert Box */}
        {hasDependencies && (
          <div className="p-3.5 bg-amber-50 border border-amber-200 rounded-[5px] space-y-2 text-xs text-amber-900">
            <p className="font-semibold">
              Warning: This category contains dependent records:
            </p>
            <ul className="list-disc list-inside space-y-1">
              {subcategoryCount > 0 && (
                <li>
                  <strong>{subcategoryCount}</strong> child subcategory
                  {subcategoryCount > 1 ? 'ies' : ''}
                </li>
              )}
              {productCount > 0 && (
                <li>
                  <strong>{productCount}</strong> assigned product
                  {productCount > 1 ? 's' : ''}
                </li>
              )}
            </ul>
            <p className="pt-1 text-[11px] text-amber-800">
              Choose a replacement category below to safely reassign these records.
            </p>
          </div>
        )}

        {/* Target Reassignment Selector */}
        {hasDependencies && (
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-[#4D4D4D]">
              Reassign Items To: <span className="text-[#FF3300]">*</span>
            </label>
            <select
              value={reassignToId}
              onChange={(e) => {
                setReassignToId(e.target.value);
                setErrorMsg(null);
              }}
              className="w-full h-[40px] px-3 bg-[#F9FAFB] border border-slate-200 rounded-[4px] text-xs text-[#4D4D4D] focus:outline-none focus:border-[#1877F2]"
            >
              <option value="">-- Select Target Category --</option>
              {validTargets.map((target) => (
                <option key={target.id} value={target.id}>
                  {target.name} ({target.code})
                </option>
              ))}
            </select>
          </div>
        )}

        {errorMsg && (
          <div className="p-2.5 bg-red-50 border border-red-200 text-red-600 text-xs rounded-[4px]">
            {errorMsg}
          </div>
        )}

        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            disabled={isDeleting}
            className="h-[38px] px-4 rounded-[4px] bg-[#E2E8F0] hover:bg-gray-300 text-[#4D4D4D] text-xs font-semibold transition-colors cursor-pointer"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleExecuteDelete}
            disabled={isDeleting}
            className="h-[38px] px-5 rounded-[4px] bg-[#FF3300] hover:bg-red-700 text-white text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-60"
          >
            {isDeleting ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>Deleting...</span>
              </>
            ) : (
              <span>Confirm Delete</span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
