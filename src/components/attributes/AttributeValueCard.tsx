'use client';

import React, { useRef } from 'react';
import { X, Plus } from 'lucide-react';

interface AttributeValueCardProps {
  values: string[];
  onAddValue: () => void;
  onRemoveValue: (index: number) => void;
  onValueChange: (index: number, val: string) => void;
}

export const AttributeValueCard: React.FC<AttributeValueCardProps> = ({
  values,
  onAddValue,
  onRemoveValue,
  onValueChange,
}) => {
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      onAddValue();
      setTimeout(() => {
        const nextIdx = index + 1;
        if (inputRefs.current[nextIdx]) {
          inputRefs.current[nextIdx]?.focus();
        }
      }, 50);
    }
  };

  return (
    <div>
      <h3 className="text-base font-bold text-[#4D4D4D] mb-2 px-1">Value</h3>
      <div className="bg-white border border-[#1877F2] rounded-[10px] p-6 space-y-4">
        {/* Dynamic Value Rows */}
        <div className="space-y-[14px]">
          {values.map((val, idx) => (
            <div key={idx} className="flex items-center gap-3">
              <label className="w-[80px] shrink-0 text-sm font-bold text-[#4D4D4D]">
                Value {idx + 1}:
              </label>
              <div className="relative w-full max-w-[375px]">
                <input
                  ref={(el) => { inputRefs.current[idx] = el; }}
                  type="text"
                  value={val}
                  onChange={(e) => onValueChange(idx, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(idx, e)}
                  placeholder={`Value ${idx + 1}`}
                  className="w-full h-[50px] bg-[#F9FAFB] border-2 border-[#9CA3AF] rounded-[5px] px-4 text-sm text-[#4D4D4D] focus:outline-none focus:border-[#1877F2] transition-colors"
                />
              </div>
              {values.length > 1 && (
                <button
                  type="button"
                  onClick={() => onRemoveValue(idx)}
                  className="w-8 h-8 rounded-full bg-gray-100 hover:bg-red-50 text-gray-500 hover:text-red-600 flex items-center justify-center transition-colors cursor-pointer"
                  title="Remove value"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          ))}
        </div>

        {/* Add New Value Pill Button */}
        <div className="pt-2 flex justify-center">
          <button
            type="button"
            onClick={onAddValue}
            className="w-[249px] h-[39px] rounded-full bg-[#1877F2] border border-[#1877F2] text-white text-sm font-bold shadow-xs hover:bg-[#1465cc] active:scale-[0.99] transition-all flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            <span>+ Add New Value&apos;s</span>
          </button>
        </div>
      </div>
    </div>
  );
};
