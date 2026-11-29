'use client';

import React, { useState } from 'react';
import { AlertTriangle, Loader2 } from 'lucide-react';
import { BrandItem } from './types';

interface BrandDeleteModalProps {
  brand: BrandItem | null;
  onClose: () => void;
  onConfirm: (id: string) => Promise<void>;
}

export const BrandDeleteModal: React.FC<BrandDeleteModalProps> = ({
  brand,
  onClose,
  onConfirm,
}) => {
  const [isDeleting, setIsDeleting] = useState(false);

  if (!brand) return null;

  const handleDelete = async () => {
    setIsDeleting(true);
    try {
      await onConfirm(brand.id);
      onClose();
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4 animate-in fade-in duration-150">
      <div className="w-full max-w-[420px] bg-white rounded-[10px] p-6 space-y-4 shadow-xl">
        <div className="flex items-center gap-3 text-red-600">
          <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center shrink-0">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-gray-900">Delete Brand</h3>
            <p className="text-xs text-gray-500">This action cannot be undone.</p>
          </div>
        </div>

        <p className="text-sm text-gray-600">
          Are you sure you want to delete <strong className="text-black">{brand.name}</strong> ({brand.displayId})?
          {brand.totalProducts > 0 && (
            <span className="block mt-2 text-xs text-amber-600 bg-amber-50 p-2 rounded border border-amber-200">
              Note: {brand.totalProducts} linked product{brand.totalProducts > 1 ? 's' : ''} will have their brand association set to none.
            </span>
          )}
        </p>

        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            disabled={isDeleting}
            className="px-4 py-2 rounded-[5px] bg-[#E2E8F0] text-gray-700 font-semibold text-xs hover:bg-gray-300 transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleDelete}
            disabled={isDeleting}
            className="px-4 py-2 rounded-[5px] bg-red-600 text-white font-semibold text-xs hover:bg-red-700 transition-colors flex items-center gap-1.5 cursor-pointer disabled:opacity-60"
          >
            {isDeleting ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>Deleting...</span>
              </>
            ) : (
              <span>Delete</span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
