'use client';

import React from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { LoyaltyKpiCard } from './types';

interface LoyaltyHeroBannerProps {
  cards: LoyaltyKpiCard[];
}

export const LoyaltyHeroBanner: React.FC<LoyaltyHeroBannerProps> = ({ cards }) => {
  return (
    <div className="w-full rounded-[10px] px-4 sm:px-5 py-2.5 bg-gradient-to-r from-[#1877F2] via-[#5052FA] to-[#822DFF] text-white shadow-sm">
      {/* Title & Subtitle Header */}
      <div className="relative text-center mb-2">
        <h1 className="text-[20px] font-bold text-white tracking-tight">
          Loyalty Program &amp; Discounts
        </h1>
        <p className="text-[13px] text-[#CCFFFF] font-normal mt-0">
          Track and manage customer rewards.
        </p>

        {/* Live Status Tag */}
        <div className="absolute right-0 top-0 hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-sm border border-white/20 text-[11px] font-medium text-white">
          <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse" />
          Active Program
        </div>
      </div>

      {/* 8 KPI Cards Grid: 2 rows x 4 columns */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
        {cards.map((card) => {
          const isPositive = card.trendPositive;
          const arrowColor = card.arrowColor || (isPositive ? '#25D366' : '#FF3300');
          const percentColor = card.percentageColor || (isPositive ? '#25D366' : '#FF3300');

          return (
            <div
              key={card.id}
              className="bg-white rounded-[8px] px-3 py-1.5 shadow-[0_1px_3px_rgba(0,0,0,0.06)] border border-[#E2E8F0]/40 flex flex-col justify-between"
            >
              {/* Top row: Label */}
              <div className="text-[12px] font-medium text-[#777777] truncate leading-tight">
                {card.label}
              </div>

              {/* Middle row: Big Value + Trend badge */}
              <div className="flex items-baseline justify-between mt-0.5 leading-none">
                <span className="text-[24px] font-bold text-[#1877F2] tracking-tight leading-tight">
                  {card.value}
                </span>

                <div
                  className="flex items-center gap-0.5 text-[12px] font-semibold"
                  style={{ color: percentColor }}
                >
                  {isPositive ? (
                    <ArrowUpRight className="w-4 h-4" style={{ color: arrowColor }} />
                  ) : (
                    <ArrowDownRight className="w-4 h-4" style={{ color: arrowColor }} />
                  )}
                  <span>{card.trendPercentage}</span>
                </div>
              </div>

              {/* Bottom row: Comparison Context */}
              <div className="text-[11px] text-[#808080] mt-0.5 leading-tight flex items-center justify-between">
                <span>Prev: {card.comparisonCount}</span>
                <span className="text-[10px] text-[#BFBFBF]">Last Period</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
