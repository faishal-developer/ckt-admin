'use client';

import React from 'react';
import { Loader2 } from 'lucide-react';

interface CategoryFormFooterProps {
  isEditMode: boolean;
  isSubmitting: boolean;
  onCancel: () => void;
}

export const CategoryFormFooter: React.FC<CategoryFormFooterProps> = ({
  isEditMode,
  isSubmitting,
  onCancel,
}) => {
  return (
    <div className="pt-4 space-y-6">
      {/* 2px Solid Brand Accent Divider */}
      <div className="w-full border-t-2 border-[#1877F2]" />

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 pt-2 pb-4">
        {/* Submit CTA */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full sm:w-[227px] h-[57px] rounded-[10px] bg-[#1877F2] hover:bg-[#166FE5] active:scale-[0.99] text-white font-bold text-xl flex items-center justify-center transition-all shadow-md disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <span className="flex items-center gap-2">
              <Loader2 className="w-6 h-6 animate-spin text-white" />
              <span>Saving...</span>
            </span>
          ) : isEditMode ? (
            'Update'
          ) : (
            'Create'
          )}
        </button>

        {/* Cancel Button */}
        <button
          type="button"
          disabled={isSubmitting}
          onClick={onCancel}
          className="w-full sm:w-[153px] h-[57px] rounded-[10px] bg-[#E5E5E5] hover:bg-gray-300 active:scale-[0.99] text-[#4D4D4D] font-bold text-xl flex items-center justify-center transition-all disabled:opacity-60"
        >
          Cancel
        </button>
      </div>
    </div>
  );
};
