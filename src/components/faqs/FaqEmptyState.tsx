// admin/src/components/faqs/FaqEmptyState.tsx
'use client';

import React from 'react';
import { HelpCircle, RefreshCw } from 'lucide-react';

interface FaqEmptyStateProps {
  onResetFilters: () => void;
}

export const FaqEmptyState: React.FC<FaqEmptyStateProps> = ({ onResetFilters }) => {
  return (
    <div className="w-full min-w-[1080px] py-16 bg-white border border-[#E2E8F0] rounded-[5px] flex flex-col items-center justify-center text-center space-y-3">
      <div className="w-12 h-12 rounded-full bg-blue-50 text-[#1877F2] flex items-center justify-center">
        <HelpCircle className="w-6 h-6" />
      </div>
      <div className="space-y-1">
        <h4 className="text-sm font-bold text-gray-800">No Questions Found</h4>
        <p className="text-xs text-gray-500 max-w-sm">
          No customer questions matched your current filter or search criteria.
        </p>
      </div>
      <button
        type="button"
        onClick={onResetFilters}
        className="text-xs text-[#1877F2] font-bold hover:underline flex items-center gap-1 cursor-pointer"
      >
        <RefreshCw className="w-3.5 h-3.5" />
        <span>Reset all filters</span>
      </button>
    </div>
  );
};
