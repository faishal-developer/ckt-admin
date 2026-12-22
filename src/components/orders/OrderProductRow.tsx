"use client";

import React from "react";
import { ChevronRight, Cpu } from "lucide-react";
import { OrderItem } from "./orderDetailsTypes";

interface OrderProductRowProps {
  item: OrderItem;
  index: number;
}

export function OrderProductRow({ item, index }: OrderProductRowProps) {
  return (
    <div className="flex items-center gap-3 py-1">
      {/* 1. Index Badge */}
      <div className="w-[25px] h-[26px] rounded-[5px] bg-[#EEEEEE] text-[#4D4D4D] font-bold text-xs flex items-center justify-center shrink-0">
        {index + 1}
      </div>

      {/* 2. Product Thumbnail */}
      <div className="w-[69px] h-[69px] rounded-[5px] bg-[#F2F2F2] border border-slate-300 overflow-hidden shrink-0 flex items-center justify-center">
        {item.imageUrl ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={item.imageUrl}
            alt={item.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="flex flex-col items-center justify-center text-[#9CA3AF]">
            <Cpu className="w-6 h-6 stroke-[1.5]" />
          </div>
        )}
      </div>

      {/* 3. Product Specs & Calculation Pill */}
      <div className="space-y-1 flex-1 min-w-0">
        {/* Line 1: Title */}
        <h4 className="text-sm font-semibold text-[#4D4D4D] truncate">
          {item.title}
        </h4>

        {/* Line 2: Variants */}
        <p className="text-xs text-[#BFBFBF] truncate">
          {item.variants}
        </p>

        {/* Line 3: SKU & Category */}
        <p className="text-xs text-[#BFBFBF] truncate">
          SKU: {item.sku}, Category: {item.category}
        </p>

        {/* Line 4: Calculation Pill Bar */}
        <div className="w-full max-w-[300px] h-[25px] rounded-full bg-[#F9FAFB] px-3 flex items-center justify-between text-xs border border-gray-100">
          <span className="font-semibold text-[#4D4D4D]">
            {item.unitPrice}৳
          </span>
          <span className="text-[#BFBFBF]">X</span>
          <div className="w-[50px] h-[25px] rounded-full bg-[#0059FF] text-white font-bold flex items-center justify-center text-xs">
            {item.quantity}
          </div>
          <span className="text-[#BFBFBF]">=</span>
          <span className="font-semibold text-[#4D4D4D]">
            {item.lineTotal}৳
          </span>
          <ChevronRight className="w-3.5 h-3.5 text-[#BFBFBF]" />
        </div>
      </div>
    </div>
  );
}
