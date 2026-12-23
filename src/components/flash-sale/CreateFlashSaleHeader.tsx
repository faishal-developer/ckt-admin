'use client';

import React from 'react';
import { Plus, Pencil } from 'lucide-react';

interface CreateFlashSaleHeaderProps {
  isActive: boolean;
  onToggleActive: (active: boolean) => void;
  mode?: 'create' | 'edit';
}

export const CreateFlashSaleHeader: React.FC<CreateFlashSaleHeaderProps> = ({
  isActive,
  onToggleActive,
  mode = 'create',
}) => {
  const isEdit = mode === 'edit';
  return (
    <div className="relative flex items-center justify-center pr-8">
      {/* Left - Active Status Toggle */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 flex items-center">
        <button
          type="button"
          onClick={() => onToggleActive(!isActive)}
          className={`w-[86px] h-[30px] rounded-full bg-white border border-slate-200 p-0.5 flex items-center transition-all duration-200 relative select-none cursor-pointer ${
            isActive ? 'justify-end' : 'justify-start'
          }`}
          aria-label="Toggle Flash Sale Active Status"
          title={isActive ? 'Status: Active' : 'Status: Inactive'}
        >
          <div
            className={`w-[24px] h-[24px] rounded-full shadow-xs flex items-center justify-center transition-transform ${
              isActive ? 'bg-[#25D366]' : 'bg-[#9CA3AF]'
            }`}
          >
            <span className="text-[9px] font-bold text-white uppercase">
              {isActive ? 'ON' : 'OFF'}
            </span>
          </div>
          <span
            className={`absolute text-[11px] font-semibold select-none ${
              isActive ? 'left-2.5 text-[#25D366]' : 'right-2.5 text-[#9CA3AF]'
            }`}
          >
            {isActive ? 'Active' : 'Off'}
          </span>
        </button>
      </div>

      {/* Center - Compact Header Pill */}
      <div className="flex items-center gap-2.5">
        <div className="px-5 h-[34px] rounded-full bg-[#1877F2] text-white font-bold text-sm flex items-center justify-center gap-1.5 shadow-xs select-none">
          {isEdit ? (
            <Pencil className="w-3.5 h-3.5 text-white" />
          ) : (
            <Plus className="w-4 h-4 text-white" />
          )}
          <span>{isEdit ? 'Edit Flash Sale' : 'Create Flash Sale'}</span>
        </div>
        <p className="hidden sm:block text-xs text-[#777777] font-normal">
          {isEdit ? 'Update Flash Sale campaign' : 'Manage Flash Sale campaigns'}
        </p>
      </div>
    </div>
  );
};
