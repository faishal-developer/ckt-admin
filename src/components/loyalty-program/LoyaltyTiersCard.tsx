'use client';

import React from 'react';
import { Pencil } from 'lucide-react';
import { LoyaltyTierConfig } from './types';
import { formatBDT } from './loyaltyEngine';

interface LoyaltyTiersCardProps {
  tiers: LoyaltyTierConfig[];
  onEditTiers: () => void;
}

export const LoyaltyTiersCard: React.FC<LoyaltyTiersCardProps> = ({
  tiers,
  onEditTiers,
}) => {
  return (
    <div className="w-full bg-[#FFF8B1] rounded-[10px] px-6 py-5 md:px-8 shadow-[0_1px_2px_rgba(0,0,0,0.15)] border border-[#FDE047]/60">
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-5">
        <div>
          <h2 className="text-[16px] font-bold text-[#4D4D4D]">
            Loyalty Tiers Distribution
          </h2>
          <p className="text-[12px] text-[#777777] mt-0.5">
            Customer distribution across active loyalty tiers and discount thresholds.
          </p>
        </div>

        {/* Action Button: Edit Tier Rewards */}
        <button
          type="button"
          onClick={onEditTiers}
          className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/80 hover:bg-white text-[#EC5B13] font-semibold text-[13px] border border-[#EC5B13]/30 shadow-xs transition-all hover:shadow cursor-pointer"
        >
          <span>Edit Tier Rewards</span>
          <div className="w-[26px] h-[26px] rounded-full bg-[#FFF1EB] flex items-center justify-center text-[#EC5B13]">
            <Pencil className="w-3.5 h-3.5" />
          </div>
        </button>
      </div>

      {/* 5 Tier Columns Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
        {tiers.map((tier) => {
          return (
            <div
              key={tier.id}
              className="bg-white/90 rounded-[8px] p-3.5 border border-[#E2E8F0] shadow-xs flex flex-col justify-between"
            >
              {/* Tier Pill Badge */}
              <div className="flex items-center justify-between">
                <span
                  className="px-2.5 py-0.5 rounded-full text-white text-[11px] font-bold shadow-xs"
                  style={{ backgroundColor: tier.badgeColor }}
                >
                  {tier.name}
                </span>
                <span className="text-[11px] font-bold text-[#1877F2]">
                  {tier.discountPercent}% Off
                </span>
              </div>

              {/* Requirement & Rules info */}
              <div className="mt-3 text-[11px] text-[#4D4D4D] space-y-1">
                <div className="font-semibold text-[#333333]">
                  ৳ {formatBDT(tier.minCumulativeSpendBDT)} = {tier.discountPercent}%
                </div>
                <div className="text-[#666666] text-[10.5px]">
                  Min Spend: ৳ {tier.minOrderSpendBDT}/-
                </div>
              </div>

              {/* Customer Count Badge */}
              <div className="mt-3 pt-2.5 border-t border-[#F1F4F7] flex items-center justify-between text-[11px]">
                <span className="text-[#777777]">Customers</span>
                <span className="font-bold text-[#4D4D4D] bg-[#F1F4F7] px-2 py-0.5 rounded text-[11px]">
                  {tier.customerCount}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
