'use client';

import React from 'react';
import { Plus } from 'lucide-react';

interface CreateFlashSaleHeaderProps {
  isActive: boolean;
  onToggleActive: (active: boolean) => void;
}

export const CreateFlashSaleHeader: React.FC<CreateFlashSaleHeaderProps> = ({
  isActive,
  onToggleActive,
}) => {
  return (
    <div className="relative pt-2 pb-6 border-b border-gray-200">
      {/* Left - Active Status Toggle */}
      <div className="flex sm:absolute sm:left-0 sm:top-2 mb-4 sm:mb-0 items-center gap-2">
        <button
          type="button"
          onClick={() => onToggleActive(!isActive)}
          className={`w-[100px] h-[40px] rounded-full bg-white border border-[#9CA3AF] p-1 flex items-center transition-all duration-200 relative select-none cursor-pointer ${
            isActive ? 'justify-end' : 'justify-start'
          }`}
          aria-label="Toggle Flash Sale Active Status"
          title={isActive ? 'Status: Active' : 'Status: Inactive'}
        >
          <div
            className={`w-[30px] h-[30px] rounded-full shadow-sm flex items-center justify-center transition-transform ${
              isActive ? 'bg-[#25D366]' : 'bg-[#9CA3AF]'
            }`}
          >
            <span className="text-[10px] font-bold text-white uppercase">
              {isActive ? 'ON' : 'OFF'}
            </span>
          </div>
          <span
            className={`absolute text-xs font-semibold select-none ${
              isActive ? 'left-3 text-[#25D366]' : 'right-3 text-[#9CA3AF]'
            }`}
          >
            {isActive ? 'Active' : 'Off'}
          </span>
        </button>
      </div>

      {/* Center - Header Pill & Subtitle */}
      <div className="flex flex-col items-center justify-center space-y-2">
        <div className="w-full max-w-[366px] h-[50px] rounded-full bg-[#1877F2] text-white font-bold text-lg flex items-center justify-center gap-2 shadow-md hover:bg-[#166fe5] transition-colors select-none">
          <Plus className="w-5 h-5 text-white" />
          <span>Create Flash Sale</span>
        </div>

        <p className="text-sm text-[#777777] text-center font-normal">
          Manage Flash Sale campaigns
        </p>
      </div>
    </div>
  );
};
