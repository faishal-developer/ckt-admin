// admin/src/components/faqs/FaqTableSkeletons.tsx
'use client';

import React from 'react';

export const FaqTableSkeletons: React.FC = () => {
  return (
    <div className="space-y-1 py-1">
      {[1, 2, 3].map((n) => (
        <div
          key={n}
          className="w-full min-w-[1080px] h-[149px] bg-white border border-[#E2E8F0] rounded-[5px] p-4 flex items-center gap-4 animate-pulse"
        >
          <div className="w-6 h-6 bg-gray-200 rounded" />
          <div className="w-16 h-16 bg-gray-200 rounded" />
          <div className="w-72 space-y-2">
            <div className="h-4 bg-gray-200 rounded w-3/4" />
            <div className="h-3 bg-gray-200 rounded w-1/2" />
            <div className="h-3 bg-gray-200 rounded w-2/3" />
          </div>
          <div className="flex-1 space-y-2">
            <div className="h-4 bg-gray-200 rounded w-5/6" />
            <div className="h-3 bg-gray-200 rounded w-2/3" />
          </div>
          <div className="w-24 h-8 bg-gray-200 rounded-full" />
        </div>
      ))}
    </div>
  );
};
