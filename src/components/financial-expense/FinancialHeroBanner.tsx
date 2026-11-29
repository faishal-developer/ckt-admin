'use client';

import React from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { FinancialKpiCard } from './types';

interface FinancialHeroBannerProps {
  cards: FinancialKpiCard[];
}

export const FinancialHeroBanner: React.FC<FinancialHeroBannerProps> = ({ cards }) => {
  return (
    <div className="w-full rounded-[10px] p-5 md:p-6 bg-gradient-to-r from-[#1877F2] to-[#2B8CFF] text-white shadow-sm">
      {/* Centered Header */}
      <div className="text-center mb-5 md:mb-6">
        <h1 className="text-[20px] md:text-[22px] font-bold text-white tracking-tight">
          Financial &amp; Expense Management
        </h1>
        <p className="text-[13px] text-[#CCFFFF] font-normal mt-0.5">
          Overview of your store&apos;s financial health
        </p>
      </div>

      {/* 8 KPI Cards: 2 Rows x 4 Columns */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 md:gap-4">
        {cards.map((card, idx) => {
          const isRow2 = idx >= 4;
          const isProfitLossCard = card.id === 'estimate-profit-loss';
          const isPositive = card.isPositiveTrend;

          // Background styling per Figma spec: Row 1 solid white; Row 2 translucent / high-contrast
          const cardBgClass = isRow2
            ? 'bg-white/95 backdrop-blur-xs'
            : 'bg-white';

          // Color for value: profit/loss uses green/red; others use #1877F2
          const valueColor = isProfitLossCard
            ? card.trendColor
            : '#1877F2';

          return (
            <div
              key={card.id}
              className={`${cardBgClass} rounded-[5px] p-3.5 md:p-4 shadow-[0_1px_3px_rgba(0,0,0,0.06)] border border-[#E2E8F0]/50 flex flex-col justify-between`}
            >
              {/* Top Row: Label (left) & Percentage Change with Arrow (right) */}
              <div className="flex items-center justify-between gap-2">
                <span className="text-[12px] font-medium text-[#4D4D4D] truncate">
                  {card.label}
                </span>

                <div
                  className="flex items-center gap-0.5 text-[11.5px] font-semibold shrink-0"
                  style={{ color: card.trendColor }}
                >
                  {isPositive ? (
                    <ArrowUpRight className="w-3.5 h-3.5" style={{ color: card.trendColor }} />
                  ) : (
                    <ArrowDownRight className="w-3.5 h-3.5" style={{ color: card.trendColor }} />
                  )}
                  <span>{card.changePercentage}</span>
                </div>
              </div>

              {/* Bottom Row: Primary Value (left) & Comparison Count (right) */}
              <div className="flex items-baseline justify-between mt-2.5">
                <span
                  className="text-[20px] md:text-[22px] font-bold tracking-tight"
                  style={{ color: valueColor }}
                >
                  {card.value}
                </span>

                <span className="text-[11px] font-medium text-[#808080]">
                  {card.comparisonCount}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
