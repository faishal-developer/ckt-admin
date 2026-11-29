"use client";

import React from "react";
import { Truck, ShieldAlert } from "lucide-react";

interface OrderUtilityCardProps {
  type: "track" | "fraud";
  onClick: () => void;
}

export function OrderUtilityCard({ type, onClick }: OrderUtilityCardProps) {
  const isTrack = type === "track";
  const title = isTrack ? "Track Order" : "Fraud Check";
  const Icon = isTrack ? Truck : ShieldAlert;

  return (
    <div
      onClick={onClick}
      className="bg-white rounded-[10px] min-h-[100px] border-l-[3px] border-[#1877F2] shadow-[0_1px_2px_rgba(0,0,0,0.25)] px-4 py-3 flex items-center justify-center gap-3 cursor-pointer hover:shadow-md transition-shadow select-none group"
    >
      <Icon className="w-[22px] h-[22px] text-[#4D4D4D] group-hover:scale-110 transition-transform shrink-0" />
      <span className="text-lg font-bold text-[#4D4D4D] group-hover:text-[#1877F2] transition-colors">
        {title}
      </span>
    </div>
  );
}
