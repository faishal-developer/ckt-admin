"use client";

import React from "react";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import { FreeShippingKpiCard } from "@/types/freeShipping";

interface FreeShippingHeroProps {
  cards: FreeShippingKpiCard[];
}

export const FreeShippingHero: React.FC<FreeShippingHeroProps> = ({ cards }) => {
  return (
    <div
      className="w-full rounded-[10px] px-4 sm:px-6 py-3.5 shadow-sm text-white"
      style={{
        background: "linear-gradient(135deg, #1877F2 0%, #822DFF 100%)",
      }}
    >
      {/* Banner Header Row */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Left Status Pills */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="bg-white/20 text-white rounded-full px-4 py-1 text-xs font-medium backdrop-blur-xs">
            Active Products: 1250
          </div>
          <div className="bg-white/20 text-white rounded-full px-4 py-1 text-xs font-medium backdrop-blur-xs">
            Free Shipping: 2250
          </div>
        </div>

        {/* Center Title Block */}
        <div className="text-center">
          <h1 className="text-white font-bold text-xl md:text-2xl tracking-tight">
            Free Shipping Analytics
          </h1>
          <p className="text-[#CCFFFF] text-xs md:text-sm mt-1">
            Track shipping offers and customer savings
          </p>
        </div>

        {/* Right Threshold Pills */}
        <div className="flex flex-wrap items-center gap-2.5 justify-end">
          <div className="bg-white/20 text-white rounded-full px-4 py-1 text-xs font-medium backdrop-blur-xs">
            For Dhaka: 1250 BDT+
          </div>
          <div className="bg-white/20 text-white rounded-full px-4 py-1 text-xs font-medium backdrop-blur-xs">
            Bangladesh: 2500 BDT+
          </div>
        </div>
      </div>

      {/* 8 KPI Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3 mt-3">
        {cards.map((card) => {
          const isUp = card.trendDirection === "up";

          return (
            <div
              key={card.id}
              className="bg-white rounded-[5px] px-3.5 py-1.5 h-[56px] flex flex-col justify-between shadow-xs transition-transform hover:-translate-y-0.5 duration-150"
            >
              {/* Top Row: Label + Trend */}
              <div className="flex items-center justify-between">
                <span className="text-[#585858] text-xs font-medium truncate pr-1">
                  {card.title}
                </span>
                <span
                  className={`text-xs font-semibold flex items-center gap-0.5 shrink-0 ${
                    isUp ? "text-[#25D366]" : "text-[#FF3300]"
                  }`}
                >
                  {card.trend}
                  {isUp ? (
                    <ArrowUpRight size={13} strokeWidth={2.5} />
                  ) : (
                    <ArrowDownRight size={13} strokeWidth={2.5} />
                  )}
                </span>
              </div>

              {/* Bottom Row: Primary Value + Comparison */}
              <div className="flex items-baseline justify-between">
                <span className="text-[#1877F2] text-xl font-bold leading-none">
                  {card.value}
                </span>
                <span className="text-[#808080] text-xs font-medium">
                  {card.subValue}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
