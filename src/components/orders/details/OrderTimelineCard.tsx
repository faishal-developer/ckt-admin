"use client";

import React from "react";
import {
  ShoppingBag,
  Check,
  RefreshCw,
  Truck,
  CheckCircle2,
  RotateCcw,
  FileCheck,
  History,
} from "lucide-react";
import { TimelineStep } from "./singleOrderTypes";

interface OrderTimelineCardProps {
  timeline: TimelineStep[];
  onToggleStep?: (stepId: string) => void;
}

export const OrderTimelineCard: React.FC<OrderTimelineCardProps> = ({
  timeline,
  onToggleStep,
}) => {
  const renderStepIcon = (iconName: TimelineStep["iconName"]) => {
    switch (iconName) {
      case "ShoppingBag":
        return <ShoppingBag className="w-3.5 h-3.5" />;
      case "Check":
        return <Check className="w-3.5 h-3.5" />;
      case "RefreshCw":
        return <RefreshCw className="w-3.5 h-3.5" />;
      case "Truck":
        return <Truck className="w-3.5 h-3.5" />;
      case "CheckCircle2":
        return <CheckCircle2 className="w-3.5 h-3.5" />;
      case "RotateCcw":
        return <RotateCcw className="w-3.5 h-3.5" />;
      case "FileCheck":
        return <FileCheck className="w-3.5 h-3.5" />;
      default:
        return <Check className="w-3.5 h-3.5" />;
    }
  };

  return (
    <div className="bg-[#FFFFFF] rounded-[5px] border border-[#E2E8F0] p-4 shadow-xs">
      <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#E2E8F0]">
        <div className="flex items-center gap-2">
          <History className="w-4 h-4 text-[#1877F2]" />
          <h3 className="text-sm font-bold text-[#000000]">Order Timeline</h3>
        </div>
        <span className="text-[11px] text-[#4D4D4D] bg-[#F1F4F7] px-2 py-0.5 rounded-full font-medium">
          7 Stages
        </span>
      </div>

      <div className="relative pl-1">
        {timeline.map((step, index) => {
          const isLast = index === timeline.length - 1;
          const isDone = step.completed || step.active;

          return (
            <div
              key={step.id}
              className="relative flex items-start gap-3 pb-5 last:pb-1 cursor-pointer group"
              onClick={() => onToggleStep?.(step.id)}
              title={onToggleStep ? "Click to toggle stage status" : undefined}
            >
              {/* Vertical connector line */}
              {!isLast && (
                <div
                  className={`absolute left-[13px] top-[26px] bottom-0 w-[2px] transition-colors ${
                    isDone ? "bg-[#1877F2]" : "bg-[#E2E8F0]"
                  }`}
                />
              )}

              {/* Node Icon Badge */}
              <div
                className={`relative z-10 w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                  isDone
                    ? "bg-[#1877F2] text-white shadow-xs"
                    : "bg-[#F1F4F7] text-[#94A3B8] border border-[#CBD5E1]"
                } ${onToggleStep ? "group-hover:ring-2 group-hover:ring-[#1877F2]/30" : ""}`}
              >
                {renderStepIcon(step.iconName)}
              </div>

              {/* Step Info */}
              <div className="flex-1 min-w-0 pt-0.5">
                <div className="flex items-center justify-between gap-1">
                  <p
                    className={`text-[13px] font-semibold truncate ${
                      isDone ? "text-[#000000]" : "text-[#64748B]"
                    }`}
                  >
                    {step.title}
                  </p>
                  {isDone && (
                    <span className="text-[10px] text-[#1877F2] font-semibold shrink-0">
                      Active
                    </span>
                  )}
                </div>
                {step.time ? (
                  <p className="text-[11px] text-[#4D4D4D] mt-0.5 font-normal">
                    {step.time}
                  </p>
                ) : (
                  <p className="text-[11px] text-[#94A3B8] italic mt-0.5">
                    Pending
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
