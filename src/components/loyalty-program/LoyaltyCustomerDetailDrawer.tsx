'use client';

import React from 'react';
import { X } from 'lucide-react';
import { CustomerLoyaltyRow, LoyaltyTierName } from './types';
import { formatBDT } from './loyaltyEngine';

interface LoyaltyCustomerDetailDrawerProps {
  customer: CustomerLoyaltyRow | null;
  onClose: () => void;
}

const TIER_COLORS: Record<LoyaltyTierName, string> = {
  Bronze: '#FB923C',
  Silver: '#94A3B8',
  Gold: '#EAB308',
  Platinum: '#6366F1',
  Diamond: '#FE549E',
};

export const LoyaltyCustomerDetailDrawer: React.FC<
  LoyaltyCustomerDetailDrawerProps
> = ({ customer, onClose }) => {
  if (!customer) return null;

  const tierColor = TIER_COLORS[customer.tier] || '#1877F2';
  const remainingSpend = Math.max(
    0,
    customer.nextTierTargetSpendBDT - customer.orderValueBDT
  );

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-2xs">
      <div className="w-full max-w-[560px] bg-white h-full shadow-2xl flex flex-col border-l border-[#E2E8F0] animate-in slide-in-from-right duration-200">
        {/* Drawer Header */}
        <div className="p-4 bg-[#F9FAFB] border-b border-[#E2E8F0] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#E2EDF4] text-[#1877F2] font-bold text-[14px] flex items-center justify-center">
              {customer.name.slice(0, 2).toUpperCase()}
            </div>
            <div>
              <h3 className="text-[16px] font-bold text-[#333333]">
                {customer.name}
              </h3>
              <p className="text-[12px] text-[#777777] font-mono">
                {customer.phone} • SN: #{customer.sn}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full hover:bg-gray-200 flex items-center justify-center text-[#777777] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="p-5 overflow-y-auto flex-1 space-y-5 text-[12px]">
          {/* Tier Status Card */}
          <div className="bg-[#F9FAFB] p-4 rounded-[8px] border border-[#E2E8F0] space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-medium text-[#777777]">
                Current Loyalty Tier
              </span>
              <span
                className="px-3 py-0.5 rounded-full text-white font-bold text-[12px] shadow-2xs"
                style={{ backgroundColor: tierColor }}
              >
                {customer.tier} Tier ({customer.discountPercent}% Discount)
              </span>
            </div>

            {/* Next tier progress */}
            <div className="space-y-1.5 pt-1">
              <div className="flex items-center justify-between text-[11px] text-[#4D4D4D]">
                <span>
                  Next Rank: <strong>{customer.nextTierName}</strong>
                </span>
                <span>
                  {customer.nextTierName === 'Max'
                    ? 'Maximum Rank Attained'
                    : `Needs ৳ ${formatBDT(remainingSpend)} more`}
                </span>
              </div>
              <div className="w-full h-2 bg-[#E2E8F0] rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{
                    width: `${customer.nextTierProgressPercent}%`,
                    backgroundColor: tierColor,
                  }}
                />
              </div>
            </div>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-3 gap-2.5">
            <div className="bg-white p-3 rounded-[6px] border border-[#E2E8F0] text-center">
              <div className="text-[11px] text-[#777777]">Total Orders</div>
              <div className="text-[16px] font-bold text-[#4D4D4D] mt-0.5">
                {customer.totalOrders}
              </div>
            </div>
            <div className="bg-white p-3 rounded-[6px] border border-[#E2E8F0] text-center">
              <div className="text-[11px] text-[#777777]">Discount Saved</div>
              <div className="text-[16px] font-bold text-[#25D366] mt-0.5">
                ৳ {formatBDT(customer.discountGetBDT)}
              </div>
            </div>
            <div className="bg-white p-3 rounded-[6px] border border-[#E2E8F0] text-center">
              <div className="text-[11px] text-[#777777]">Completed Spend</div>
              <div className="text-[16px] font-bold text-[#1877F2] mt-0.5">
                ৳ {formatBDT(customer.orderValueBDT)}
              </div>
            </div>
          </div>

          {/* Recent Orders Loyalty Audit */}
          <div className="space-y-2.5">
            <h4 className="font-bold text-[#333333] text-[13px]">
              Order Loyalty Discount Audit Log
            </h4>

            {customer.recentOrdersAudit.length === 0 ? (
              <p className="text-[11px] text-[#808080] italic">
                No individual order audit records logged yet.
              </p>
            ) : (
              <div className="space-y-2">
                {customer.recentOrdersAudit.map((item) => (
                  <div
                    key={item.orderId}
                    className="p-3 rounded-[6px] bg-[#F9FAFB] border border-[#E2E8F0] space-y-1.5"
                  >
                    <div className="flex items-center justify-between text-[12px] font-semibold">
                      <span className="text-[#1877F2] font-mono">
                        {item.orderId}
                      </span>
                      <span className="text-[#777777] text-[11px]">
                        {item.date}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-[#4D4D4D]">
                      <span>Order Total: ৳ {formatBDT(item.orderTotalBDT)}</span>
                      <span className="text-[#25D366] font-bold">
                        Saved: ৳ {formatBDT(item.loyaltyDiscountSavedBDT)}
                      </span>
                    </div>

                    {item.exclusionReason && (
                      <div className="text-[10.5px] text-[#FF3300] bg-[#FFEAE8] px-2 py-1 rounded">
                        <strong>Excluded:</strong> ৳{' '}
                        {formatBDT(item.excludedSubtotalBDT)} ({item.exclusionReason}
                        )
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Drawer Footer */}
        <div className="p-4 bg-[#F9FAFB] border-t border-[#E2E8F0] flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 bg-[#4D4D4D] text-white rounded-[4px] text-[12px] font-medium hover:bg-black cursor-pointer"
          >
            Close Audit
          </button>
        </div>
      </div>
    </div>
  );
};
