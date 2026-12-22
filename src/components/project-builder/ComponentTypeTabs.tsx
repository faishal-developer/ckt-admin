"use client";

import React from "react";
import { ProjectComponentType } from "./types";

interface ComponentTypeTabsProps {
  types: ProjectComponentType[];
  activeTypeId: string | null;
  onSelectType: (typeId: string) => void;
}

export const ComponentTypeTabs: React.FC<ComponentTypeTabsProps> = ({
  types,
  activeTypeId,
  onSelectType,
}) => {
  return (
    <div className="w-full bg-[#E2EDF4] min-h-[70px] rounded-[5px] px-4 py-2.5 flex items-center gap-3 overflow-x-auto no-scrollbar">
      {types.length === 0 ? (
        <span className="text-sm text-[#4D4D4D]">
          No component types defined for this project.
        </span>
      ) : (
        types.map((type) => {
          const isActive = type.id === activeTypeId;
          const label = type.name.toLowerCase().includes("component") || type.name.toLowerCase() === "accessories"
            ? type.name
            : `${type.name} Component`;

          return (
            <button
              key={type.id}
              type="button"
              onClick={() => onSelectType(type.id)}
              className={`min-w-[220px] h-[50px] shrink-0 px-5 rounded-full text-sm font-semibold transition-all cursor-pointer flex items-center justify-center gap-2 ${
                isActive
                  ? "bg-[#1877F2] text-white shadow-sm"
                  : "bg-white border border-slate-200 text-[#4D4D4D] hover:border-[#1877F2] hover:text-[#1877F2]"
              }`}
            >
              <span
                className={`inline-flex items-center justify-center w-6 h-6 rounded-full text-xs font-bold ${
                  isActive ? "bg-white/20 text-white" : "bg-[#F1F4F7] text-[#4D4D4D]"
                }`}
              >
                {type.badgeCode}
              </span>
              <span>{label}</span>
            </button>
          );
        })
      )}
    </div>
  );
};
