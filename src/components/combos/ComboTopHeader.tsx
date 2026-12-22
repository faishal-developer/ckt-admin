"use client";

import React from "react";
import Link from "next/link";
import { Plus, FolderKanban } from "lucide-react";

interface ComboTopHeaderProps {
  onOpenCategoryModal: () => void;
  totalCombos: number;
}

export const ComboTopHeader: React.FC<ComboTopHeaderProps> = ({
  onOpenCategoryModal,
  totalCombos,
}) => {
  return (
    <div className="w-full min-h-[75px] bg-[#F9FAFB] border border-[#E2E8F0] rounded-[6px] px-4 md:px-6 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-2xs">
      <div>
        <h1 className="text-xl md:text-2xl font-bold text-[#1E293B] tracking-tight flex items-center gap-2.5">
          <span>All Combo Panel</span>
          <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#E2EDF4] text-[#1877F2]">
            {totalCombos} Packages
          </span>
        </h1>
        <p className="text-xs text-[#64748B] mt-0.5">
          Manage product bundle packages, bundle pricing, component inventory, and promotions.
        </p>
      </div>

      <div className="flex items-center gap-3 w-full sm:w-auto">
        <button
          type="button"
          onClick={onOpenCategoryModal}
          className="h-10 px-4 rounded-[5px] border border-slate-200 bg-white hover:bg-gray-50 text-[#4D4D4D] text-xs md:text-sm font-semibold flex items-center gap-2 transition-colors cursor-pointer shadow-2xs"
          title="Manage Combo Categories"
        >
          <FolderKanban className="w-4 h-4 text-[#1877F2]" />
          <span>View Category</span>
        </button>

        <Link
          href="/products/combos/new"
          className="h-10 px-4 rounded-[5px] bg-[#1877F2] hover:bg-[#1664d9] text-white text-xs md:text-sm font-semibold flex items-center gap-2 transition-colors cursor-pointer shadow-xs shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>+ Add New Combo</span>
        </Link>
      </div>
    </div>
  );
};
