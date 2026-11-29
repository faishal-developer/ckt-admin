"use client";

import React from "react";
import {
  ArrowUpRight,
  ArrowDownRight,
  Sparkles,
  Clock,
  CheckCircle2,
  PauseCircle,
  Package,
  Truck,
  CheckCheck,
  SplitSquareVertical,
  XCircle,
  RotateCcw,
  AlertTriangle,
  ShieldCheck,
  CreditCard,
  BadgeCheck,
  Send,
  Percent,
  Banknote,
  LucideIcon,
} from "lucide-react";
import { OrderStatusMetric } from "./types";

interface OrderStatusCardProps {
  metric: OrderStatusMetric;
  onClick: (metric: OrderStatusMetric) => void;
  isHighlighted?: boolean;
}

const ICON_MAP: Record<string, LucideIcon> = {
  Sparkles,
  Clock,
  CheckCircle2,
  PauseCircle,
  Package,
  Truck,
  CheckCheck,
  SplitSquareVertical,
  XCircle,
  RotateCcw,
  AlertTriangle,
  ShieldCheck,
  CreditCard,
  BadgeCheck,
  Send,
  Percent,
  Banknote,
};

export function OrderStatusCard({ metric, onClick, isHighlighted = false }: OrderStatusCardProps) {
  const IconComponent = (metric.iconName && ICON_MAP[metric.iconName]) || Package;

  // Determine variant styling tokens
  const isPositive = metric.variant === "positive";
  const isAlert = metric.variant === "alert";

  const colorHex = isPositive ? "#22B573" : isAlert ? "#F15A24" : "#4D4D4D";
  const TrendIcon = metric.trendDirection === "up" ? ArrowUpRight : ArrowDownRight;

  return (
    <div
      onClick={() => onClick(metric)}
      className={`bg-white rounded-[10px] min-h-[100px] border-l-[3px] border-[#1877F2] shadow-[0_1px_2px_rgba(0,0,0,0.25)] px-4 py-3 flex flex-col justify-between cursor-pointer hover:shadow-md transition-all select-none ${
        isHighlighted ? "ring-2 ring-[#1877F2] bg-blue-50/20" : ""
      }`}
    >
      {/* Top Row: Icon + Title & Trend Arrow */}
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <div className="w-[20px] h-[20px] bg-[#E2E8F0] rounded-[3px] flex items-center justify-center text-[#4D4D4D] shrink-0">
            <IconComponent className="w-3 h-3 stroke-[2.2]" />
          </div>
          <span className="text-[17px] font-bold text-[#4D4D4D] ml-3 leading-tight tracking-tight">
            {metric.title}
          </span>
        </div>

        <TrendIcon
          className="w-4 h-4 shrink-0"
          style={{ color: colorHex }}
        />
      </div>

      {/* Bottom Row: Pill Counter + Stacked Sub-Metrics */}
      <div className="flex items-center justify-between mt-3">
        {/* Left Pill Counter */}
        <div
          className="w-[100px] h-[40px] rounded-full border flex items-center justify-center text-lg font-bold shadow-2xs"
          style={{ borderColor: colorHex, color: colorHex }}
        >
          {metric.count}
        </div>

        {/* Right Stacked Sub-Metrics */}
        <div
          className="flex flex-col items-end text-[11px] font-bold leading-tight"
          style={{ color: colorHex }}
        >
          <span>{metric.percentageChange}%</span>
          <span>{metric.amountTk.toLocaleString()} Tk</span>
        </div>
      </div>
    </div>
  );
}
