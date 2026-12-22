// admin/src/components/reviews/ReviewStatusDropdown.tsx
'use client';

import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check } from 'lucide-react';
import { ReviewStatus } from './types';

interface ReviewStatusDropdownProps {
  status: ReviewStatus;
  onChange: (nextStatus: ReviewStatus) => void;
  disabled?: boolean;
}

const STATUS_CONFIG: Record<
  ReviewStatus,
  { label: string; border: string; text: string; bg: string }
> = {
  PENDING: {
    label: 'Pending',
    border: 'border-[#FF00FF]',
    text: 'text-[#FF00FF]',
    bg: 'bg-[#FF00FF]/5',
  },
  APPROVED: {
    label: 'Approved',
    border: 'border-[#22B573]',
    text: 'text-[#22B573]',
    bg: 'bg-[#22B573]/5',
  },
  REJECTED: {
    label: 'Rejected',
    border: 'border-[#EF4444]',
    text: 'text-[#EF4444]',
    bg: 'bg-[#EF4444]/5',
  },
  ON_HOLD: {
    label: 'On Hold',
    border: 'border-[#F59E0B]',
    text: 'text-[#F59E0B]',
    bg: 'bg-[#F59E0B]/5',
  },
  CANCELLED: {
    label: 'Cancel',
    border: 'border-slate-300',
    text: 'text-[#4D4D4D]',
    bg: 'bg-[#4D4D4D]/5',
  },
};

export const ReviewStatusDropdown: React.FC<ReviewStatusDropdownProps> = ({
  status,
  onChange,
  disabled = false,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const current = STATUS_CONFIG[status] || STATUS_CONFIG.PENDING;

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleOutsideClick);
    }
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
    };
  }, [isOpen]);

  const allStatuses: ReviewStatus[] = [
    'APPROVED',
    'PENDING',
    'REJECTED',
    'ON_HOLD',
    'CANCELLED',
  ];

  return (
    <div className="relative inline-block" ref={containerRef}>
      <button
        type="button"
        disabled={disabled}
        onClick={() => setIsOpen((prev) => !prev)}
        className={`px-3.5 py-1 rounded-full border text-xs font-semibold select-none flex items-center gap-1.5 transition-all ${
          current.border
        } ${current.text} ${current.bg} hover:opacity-85 disabled:opacity-50 cursor-pointer`}
      >
        <span>{current.label}</span>
        <ChevronDown className="w-3 h-3" />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-1 w-36 bg-white border border-gray-200 rounded-lg shadow-lg py-1 z-30 animate-in fade-in zoom-in-95 duration-100">
          {allStatuses.map((s) => {
            const conf = STATUS_CONFIG[s];
            const isCurrent = s === status;
            return (
              <button
                key={s}
                type="button"
                onClick={() => {
                  onChange(s);
                  setIsOpen(false);
                }}
                className={`w-full px-3 py-1.5 text-xs text-left font-medium flex items-center justify-between hover:bg-gray-50 transition-colors ${
                  isCurrent ? 'font-bold bg-gray-50' : ''
                }`}
              >
                <span className={conf.text}>{conf.label}</span>
                {isCurrent && <Check className="w-3 h-3 text-[#1877F2]" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
