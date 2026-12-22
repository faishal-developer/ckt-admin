// admin/src/components/faqs/FaqDeleteModal.tsx
'use client';

import React from 'react';
import { AlertTriangle, Trash2 } from 'lucide-react';
import { FaqItem } from './types';

interface FaqDeleteModalProps {
  faq?: FaqItem | null;
  bulkCount?: number;
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  isSubmitting?: boolean;
}

export const FaqDeleteModal: React.FC<FaqDeleteModalProps> = ({
  faq,
  bulkCount,
  isOpen,
  onClose,
  onConfirm,
  isSubmitting = false,
}) => {
  if (!isOpen) return null;

  const isBulk = Boolean(bulkCount && bulkCount > 1);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
      <div className="w-full max-w-md bg-white rounded-lg shadow-xl border border-gray-200 p-6 space-y-4 animate-in fade-in zoom-in-95">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center text-red-600 shrink-0">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <div className="space-y-1">
            <h3 className="text-base font-bold text-gray-900">
              {isBulk ? `Delete ${bulkCount} Questions?` : 'Delete FAQ Entry?'}
            </h3>
            <p className="text-xs text-gray-500 leading-relaxed">
              {isBulk
                ? `Are you sure you want to delete these ${bulkCount} questions and their answers? This action cannot be undone.`
                : 'Are you sure you want to permanently remove this customer question and reply from the system?'}
            </p>
          </div>
        </div>

        {faq && !isBulk && (
          <div className="p-3 bg-gray-50 rounded border border-gray-200 text-xs text-gray-700 space-y-1">
            <p className="font-semibold line-clamp-2">
              <span className="text-[#1877F2]">Q:</span> {faq.question}
            </p>
            {faq.product && (
              <p className="text-[11px] text-gray-400">
                Product: {faq.product.name} ({faq.product.code})
              </p>
            )}
          </div>
        )}

        <div className="flex items-center justify-end gap-2.5 pt-2">
          <button
            type="button"
            onClick={onClose}
            disabled={isSubmitting}
            className="px-4 py-2 text-xs font-semibold rounded-md border border-slate-200 text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={isSubmitting}
            className="px-4 py-2 text-xs font-bold rounded-md bg-red-600 hover:bg-red-700 text-white flex items-center gap-1.5 transition-colors shadow-xs cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>{isSubmitting ? 'Deleting...' : 'Confirm Delete'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
