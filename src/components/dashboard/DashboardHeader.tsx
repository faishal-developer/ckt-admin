"use client";

import React, { useState } from "react";
import { QuickAlertTask } from "@/types/dashboard";
import { MOCK_ALERT_TASKS } from "@/data/mockDashboardData";

interface DashboardHeaderProps {
  onAlertClick?: (task: QuickAlertTask) => void;
}

export const DashboardHeader: React.FC<DashboardHeaderProps> = ({ onAlertClick }) => {
  const [activeAlertId, setActiveAlertId] = useState<string | null>(null);

  const handleCardClick = (task: QuickAlertTask) => {
    setActiveAlertId(activeAlertId === task.id ? null : task.id);
    if (onAlertClick) {
      onAlertClick(task);
    }
  };

  return (
    <div className="w-full min-h-[70px] bg-white rounded-[5px] shadow-[0_2px_8px_rgba(0,0,0,0.06)] px-4 py-2.5 flex flex-wrap items-center justify-between gap-4">
      {/* Left Date & Time Block */}
      <div className="flex flex-col justify-center min-w-[150px]">
        <h1 className="text-[22px] font-bold text-[#0C3B79] leading-tight tracking-tight">
          1 Jun, 2026
        </h1>
        <div className="flex items-center justify-between text-[12px] font-semibold text-[#0C3B79]/80 mt-0.5">
          <span>10:30 AM</span>
          <span className="ml-4">Mon Day</span>
        </div>
      </div>

      {/* 4 Alert / Task Summary Cards */}
      <div className="flex-1 flex flex-wrap items-center justify-end gap-3.5">
        {MOCK_ALERT_TASKS.map((task) => {
          const isActive = activeAlertId === task.id;
          return (
            <button
              key={task.id}
              type="button"
              onClick={() => handleCardClick(task)}
              className={`w-[200px] h-[50px] rounded-[5px] bg-[#F1F4F7] border-l-2 border-[#0C3B79] px-3.5 flex items-center justify-between transition-all duration-150 cursor-pointer hover:shadow-sm ${
                isActive
                  ? "ring-2 ring-[#1877F2] bg-[#E2EDF4]"
                  : "hover:bg-[#E9EEF4]"
              }`}
            >
              <span className="text-xs font-semibold text-[#0C3B79] tracking-tight">
                {task.label}
              </span>
              <span
                className={`${
                  task.width || "w-[35px]"
                } h-[25px] rounded-[2px] bg-[#C6DBF6] text-[#0C3B79] font-bold text-xs flex items-center justify-center shrink-0 shadow-2xs`}
              >
                {task.badge}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
