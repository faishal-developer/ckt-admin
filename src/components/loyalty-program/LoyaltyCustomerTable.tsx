'use client';

import React from 'react';
import { Eye } from 'lucide-react';
import { CustomerLoyaltyRow, LoyaltyTierName } from './types';
import { formatBDT } from './loyaltyEngine';

interface LoyaltyCustomerTableProps {
  customers: CustomerLoyaltyRow[];
  selectedIds: string[];
  onToggleSelectAll: () => void;
  onToggleSelectRow: (id: string) => void;
  onViewCustomer: (customer: CustomerLoyaltyRow) => void;
}

const TIER_COLORS: Record<LoyaltyTierName, string> = {
  Bronze: '#FB923C',
  Silver: '#94A3B8',
  Gold: '#EAB308',
  Platinum: '#6366F1',
  Diamond: '#FE549E',
};

export const LoyaltyCustomerTable: React.FC<LoyaltyCustomerTableProps> = ({
  customers,
  selectedIds,
  onToggleSelectAll,
  onToggleSelectRow,
  onViewCustomer,
}) => {
  const isAllSelected =
    customers.length > 0 && selectedIds.length === customers.length;

  return (
    <div className="w-full bg-white rounded-[8px] border border-[#E2E8F0] shadow-xs overflow-hidden">
      <div className="overflow-x-auto scrollbar-thin">
        <table className="w-full min-w-[1040px] text-left border-collapse">
          {/* Header */}
          <thead>
            <tr className="bg-[#F9FAFB] border-b border-[#E2E8F0] text-[12px] font-semibold text-[#4D4D4D]">
              <th className="py-3 px-3 w-[44px] text-center">
                <input
                  type="checkbox"
                  checked={isAllSelected}
                  onChange={onToggleSelectAll}
                  className="rounded border-slate-200 text-[#1877F2] focus:ring-[#1877F2] cursor-pointer"
                />
              </th>
              <th className="py-3 px-2 w-[52px]">SN</th>
              <th className="py-3 px-3">Customer</th>
              <th className="py-3 px-3">Contact</th>
              <th className="py-3 px-3">Loyalty</th>
              <th className="py-3 px-3 text-center">Discount %</th>
              <th className="py-3 px-3 text-center">Total Order</th>
              <th className="py-3 px-3 text-right">Discount Get</th>
              <th className="py-3 px-3 text-right">Order Value</th>
              <th className="py-3 px-3 min-w-[160px]">Status (Next Tier)</th>
              <th className="py-3 px-3 w-[60px] text-center">View</th>
            </tr>
          </thead>

          {/* Body */}
          <tbody className="divide-y divide-[#E2E8F0] text-[12px] text-[#585858]">
            {customers.length === 0 ? (
              <tr>
                <td
                  colSpan={11}
                  className="py-12 text-center text-[#808080] text-[13px]"
                >
                  No loyal customers found matching the search criteria.
                </td>
              </tr>
            ) : (
              customers.map((cust) => {
                const isSelected = selectedIds.includes(cust.id);
                const tierColor = TIER_COLORS[cust.tier] || '#1877F2';
                const nextColor =
                  cust.nextTierName !== 'Max'
                    ? TIER_COLORS[cust.nextTierName]
                    : tierColor;

                return (
                  <tr
                    key={cust.id}
                    className={`hover:bg-[#F9FAFB] transition-colors ${
                      isSelected ? 'bg-[#1877F2]/5' : ''
                    }`}
                  >
                    {/* Checkbox */}
                    <td className="py-3 px-3 text-center">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => onToggleSelectRow(cust.id)}
                        className="rounded border-slate-200 text-[#1877F2] focus:ring-[#1877F2] cursor-pointer"
                      />
                    </td>

                    {/* SN */}
                    <td className="py-3 px-2 font-medium text-[#777777]">
                      <span className="bg-[#F1F4F7] px-1.5 py-0.5 rounded text-[11px] font-mono">
                        {cust.sn}
                      </span>
                    </td>

                    {/* Customer */}
                    <td className="py-3 px-3">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-[#E2EDF4] text-[#1877F2] font-bold text-[11px] flex items-center justify-center shrink-0">
                          {cust.name.slice(0, 2).toUpperCase()}
                        </div>
                        <span className="font-semibold text-[#333333] truncate max-w-[140px]">
                          {cust.name}
                        </span>
                      </div>
                    </td>

                    {/* Contact */}
                    <td className="py-3 px-3 font-mono text-[11.5px] text-[#666666]">
                      {cust.phone}
                    </td>

                    {/* Loyalty Tier */}
                    <td className="py-3 px-3 font-bold" style={{ color: tierColor }}>
                      {cust.tier}
                    </td>

                    {/* Discount % Pill */}
                    <td className="py-3 px-3 text-center">
                      <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#DBE5FF] text-[#0059FF] font-bold text-[11px]">
                        {cust.discountPercent}%
                      </span>
                    </td>

                    {/* Total Order */}
                    <td className="py-3 px-3 text-center font-medium text-[#4D4D4D]">
                      {cust.totalOrders}
                    </td>

                    {/* Discount Get (BDT) */}
                    <td className="py-3 px-3 text-right font-medium text-[#25D366]">
                      ৳ {formatBDT(cust.discountGetBDT)}
                    </td>

                    {/* Order Value (BDT) */}
                    <td className="py-3 px-3 text-right font-semibold text-[#1877F2]">
                      ৳ {formatBDT(cust.orderValueBDT)}
                    </td>

                    {/* Status Progress Bar */}
                    <td className="py-3 px-3">
                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-[10.5px]">
                          <span className="font-medium text-[#4D4D4D]">
                            {cust.nextTierName === 'Max'
                              ? 'Max Tier'
                              : `${cust.nextTierName} (${cust.nextTierProgressPercent}%)`}
                          </span>
                          {cust.nextTierName !== 'Max' && (
                            <span className="text-[#808080]">
                              Target: ৳ {formatBDT(cust.nextTierTargetSpendBDT)}
                            </span>
                          )}
                        </div>
                        <div className="w-full h-1.5 bg-[#E2E8F0] rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all duration-300"
                            style={{
                              width: `${cust.nextTierProgressPercent}%`,
                              backgroundColor: nextColor,
                            }}
                          />
                        </div>
                      </div>
                    </td>

                    {/* View Eye Action */}
                    <td className="py-3 px-3 text-center">
                      <button
                        type="button"
                        onClick={() => onViewCustomer(cust)}
                        title="View Customer Loyalty Audit"
                        className="w-7 h-7 inline-flex items-center justify-center rounded-full bg-[#E2EDF4] text-[#1877F2] hover:bg-[#1877F2] hover:text-white transition-colors cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
