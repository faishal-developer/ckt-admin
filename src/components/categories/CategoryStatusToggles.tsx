'use client';

import React from 'react';
import { CategoryStatus, CategoryFrontView } from './types';

interface CategoryStatusTogglesProps {
  status: CategoryStatus;
  frontView: CategoryFrontView;
  onStatusChange: (status: CategoryStatus) => void;
  onFrontViewChange: (frontView: CategoryFrontView) => void;
}

export const CategoryStatusToggles: React.FC<CategoryStatusTogglesProps> = ({
  status,
  frontView,
  onStatusChange,
  onFrontViewChange,
}) => {
  const isStatusActive = status === 'active';
  const isFrontVisible = frontView === 'visible';

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 py-2 border-b border-gray-200">
      <h2 className="text-lg font-bold text-[#4D4D4D]">
        General Info
      </h2>

      <div className="flex flex-wrap items-center gap-6">
        {/* Status Toggle */}
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-[#4D4D4D]">Status:</span>
          <button
            type="button"
            onClick={() => onStatusChange(isStatusActive ? 'inactive' : 'active')}
            className={`w-[100px] h-[40px] rounded-full bg-white border border-[#9CA3AF] p-1 flex items-center transition-all duration-200 relative select-none ${
              isStatusActive ? 'justify-end' : 'justify-start'
            }`}
            aria-label="Toggle Category Status"
            title={isStatusActive ? 'Status: Active' : 'Status: Inactive'}
          >
            <div
              className={`w-[30px] h-[30px] rounded-full shadow-sm flex items-center justify-center transition-transform ${
                isStatusActive ? 'bg-[#25D366]' : 'bg-[#FF3300]'
              }`}
            >
              <span className="text-[10px] font-bold text-white uppercase">
                {isStatusActive ? 'ON' : 'OFF'}
              </span>
            </div>
            <span
              className={`absolute text-xs font-semibold select-none ${
                isStatusActive ? 'left-3 text-[#25D366]' : 'right-3 text-[#FF3300]'
              }`}
            >
              {isStatusActive ? 'Active' : 'Off'}
            </span>
          </button>
        </div>

        {/* FrontView Toggle */}
        <div className="flex items-center gap-2">
          <span className="text-sm font-semibold text-[#4D4D4D]">FrontView:</span>
          <button
            type="button"
            onClick={() => onFrontViewChange(isFrontVisible ? 'hidden' : 'visible')}
            className={`w-[100px] h-[40px] rounded-full bg-white border border-[#9CA3AF] p-1 flex items-center transition-all duration-200 relative select-none ${
              isFrontVisible ? 'justify-end' : 'justify-start'
            }`}
            aria-label="Toggle Storefront Visibility"
            title={isFrontVisible ? 'FrontView: Visible' : 'FrontView: Hidden'}
          >
            <div
              className={`w-[30px] h-[30px] rounded-full shadow-sm flex items-center justify-center transition-transform ${
                isFrontVisible ? 'bg-[#25D366]' : 'bg-[#9CA3AF]'
              }`}
            >
              <span className="text-[10px] font-bold text-white uppercase">
                {isFrontVisible ? 'ON' : 'OFF'}
              </span>
            </div>
            <span
              className={`absolute text-xs font-semibold select-none ${
                isFrontVisible ? 'left-3 text-[#25D366]' : 'right-3 text-[#9CA3AF]'
              }`}
            >
              {isFrontVisible ? 'Show' : 'Hide'}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
