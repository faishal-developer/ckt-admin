"use client";

import React from "react";
import { Cpu, Plus } from "lucide-react";
import { ProjectComponentSlot } from "./types";

interface ComponentSlotPillsProps {
  slots: ProjectComponentSlot[];
  activeSlotId: string | null;
  onSelectSlot: (slotId: string) => void;
  onManageCategories: () => void;
}

export const ComponentSlotPills: React.FC<ComponentSlotPillsProps> = ({
  slots,
  activeSlotId,
  onSelectSlot,
  onManageCategories,
}) => {
  return (
    <div className="w-full bg-[#F1F4F7] rounded-[5px] p-3 flex flex-wrap items-center gap-2.5">
      {slots.map((slot) => {
        const isActive = slot.id === activeSlotId;
        return (
          <button
            key={slot.id}
            type="button"
            onClick={() => onSelectSlot(slot.id)}
            title={slot.helperText || slot.name}
            className={`w-[200px] h-[40px] rounded-full pl-1 pr-3 flex items-center gap-2 transition-all cursor-pointer ${
              isActive
                ? "bg-[#1877F2] text-white shadow-sm"
                : "bg-white border border-slate-200 text-[#4D4D4D] hover:border-[#1877F2]"
            }`}
          >
            <span className="w-[35px] h-[35px] shrink-0 rounded-full bg-[#AFD8F0] overflow-hidden flex items-center justify-center">
              {slot.iconUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={slot.iconUrl}
                  alt={slot.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <Cpu className="w-4 h-4 text-[#1877F2]" />
              )}
            </span>
            <span className="flex-1 min-w-0 text-left text-xs font-semibold truncate">
              {slot.name}
            </span>
            {typeof slot.assignedProductCount === "number" && (
              <span
                className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${
                  isActive ? "bg-white/25 text-white" : "bg-[#F1F4F7] text-[#4D4D4D]"
                }`}
              >
                {slot.assignedProductCount}
              </span>
            )}
          </button>
        );
      })}

      <button
        type="button"
        onClick={onManageCategories}
        className="h-[40px] px-4 rounded-full bg-white border border-dashed border-[#1877F2] text-[#1877F2] text-xs font-semibold flex items-center gap-1.5 hover:bg-[#1877F2]/5 transition-colors cursor-pointer"
      >
        <Plus className="w-4 h-4" />
        <span>Manage / Add Category</span>
      </button>
    </div>
  );
};
