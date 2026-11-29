"use client";

import React from "react";
import Link from "next/link";
import {
  LayoutGrid,
  PanelsTopLeft,
  PackageCheck,
  MessageCircleQuestion,
  Star,
  Map,
  BarChart3,
  CircleUserRound,
} from "lucide-react";
import { QuickActionItem } from "@/types/dashboard";
import { MOCK_QUICK_ACTIONS } from "@/data/mockDashboardData";

interface QuickActionDockProps {
  onActionClick?: (action: QuickActionItem) => void;
}

export const QuickActionDock: React.FC<QuickActionDockProps> = ({
  onActionClick,
}) => {
  const getActionIcon = (iconName: QuickActionItem["iconName"]) => {
    const iconClass = "size-5 text-[#4D4D4D] group-hover:text-[#1877F2] transition-colors";
    switch (iconName) {
      case "layout-grid":
        return <LayoutGrid className={iconClass} />;
      case "panels-top-left":
        return <PanelsTopLeft className={iconClass} />;
      case "map-pin-package":
        return <PackageCheck className={iconClass} />;
      case "message-circle-question":
        return <MessageCircleQuestion className={iconClass} />;
      case "star":
        return <Star className={iconClass} />;
      case "map":
        return <Map className={iconClass} />;
      case "bar-chart-3":
        return <BarChart3 className={iconClass} />;
      case "circle-user-round":
        return <CircleUserRound className={iconClass} />;
      default:
        return <LayoutGrid className={iconClass} />;
    }
  };

  return (
    <div className="w-full min-h-[100px] bg-[#1877F2]/20 rounded-[5px] px-4 sm:px-6 py-2.5 flex items-center justify-between gap-2 overflow-x-auto">
      {MOCK_QUICK_ACTIONS.map((action) => {
        const content = (
          <div className="w-[80px] h-[80px] rounded-full bg-white shadow-sm flex flex-col items-center justify-center gap-1 group hover:scale-105 hover:shadow-md transition-all duration-150 cursor-pointer shrink-0">
            {getActionIcon(action.iconName)}
            <span className="text-[10.5px] font-semibold text-[#4D4D4D] text-center leading-tight px-1 group-hover:text-[#1877F2] transition-colors">
              {action.label}
            </span>
          </div>
        );

        if (action.href) {
          return (
            <Link
              key={action.id}
              href={action.href}
              onClick={() => onActionClick && onActionClick(action)}
              className="shrink-0 outline-none"
            >
              {content}
            </Link>
          );
        }

        return (
          <button
            key={action.id}
            type="button"
            onClick={() => onActionClick && onActionClick(action)}
            className="shrink-0 outline-none bg-transparent border-0 p-0"
          >
            {content}
          </button>
        );
      })}
    </div>
  );
};
