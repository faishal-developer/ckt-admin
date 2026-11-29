'use client';

import React, { useState } from 'react';
import { Check, X } from 'lucide-react';
import { LoyaltyRulesSettings, LoyaltyTierConfig } from './types';

interface LoyaltyTierRulesModalProps {
  isOpen: boolean;
  onClose: () => void;
  tiers: LoyaltyTierConfig[];
  rules: LoyaltyRulesSettings;
  onSave: (updatedTiers: LoyaltyTierConfig[], updatedRules: LoyaltyRulesSettings) => void;
}

export const LoyaltyTierRulesModal: React.FC<LoyaltyTierRulesModalProps> = ({
  isOpen,
  onClose,
  tiers,
  rules,
  onSave,
}) => {
  const [activeTab, setActiveTab] = useState<'tiers' | 'rules'>('tiers');
  const [tempTiers, setTempTiers] = useState<LoyaltyTierConfig[]>(tiers);
  const [tempRules, setTempRules] = useState<LoyaltyRulesSettings>(rules);
  const [saveSuccess, setSaveSuccess] = useState(false);

  if (!isOpen) return null;

  const handleTierChange = (
    index: number,
    field: keyof LoyaltyTierConfig,
    val: number | string | boolean
  ) => {
    const updated = [...tempTiers];
    updated[index] = { ...updated[index], [field]: val };
    setTempTiers(updated);
  };

  const handleRuleToggle = (field: keyof LoyaltyRulesSettings) => {
    setTempRules((prev) => ({
      ...prev,
      [field]: !prev[field],
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(tempTiers, tempRules);
    setSaveSuccess(true);
    setTimeout(() => {
      setSaveSuccess(false);
      onClose();
    }, 600);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4">
      <div className="bg-white rounded-[10px] w-full max-w-[720px] shadow-xl border border-[#E2E8F0] overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="p-4 bg-[#F9FAFB] border-b border-[#E2E8F0] flex items-center justify-between">
          <div>
            <h3 className="text-[16px] font-bold text-[#4D4D4D]">
              Edit Loyalty Program &amp; Tier Rules
            </h3>
            <p className="text-[12px] text-[#777777] mt-0.5">
              Customize rewards, discount qualifications, and stacking exclusions.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full hover:bg-gray-200 flex items-center justify-center text-[#777777] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Tabs Navigation */}
        <div className="flex border-b border-[#E2E8F0] bg-white px-4">
          <button
            type="button"
            onClick={() => setActiveTab('tiers')}
            className={`py-2.5 px-4 text-[13px] font-semibold border-b-2 cursor-pointer transition-colors ${
              activeTab === 'tiers'
                ? 'border-[#1877F2] text-[#1877F2]'
                : 'border-transparent text-[#777777] hover:text-[#4D4D4D]'
            }`}
          >
            Tier Rewards &amp; Thresholds
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('rules')}
            className={`py-2.5 px-4 text-[13px] font-semibold border-b-2 cursor-pointer transition-colors ${
              activeTab === 'rules'
                ? 'border-[#1877F2] text-[#1877F2]'
                : 'border-transparent text-[#777777] hover:text-[#4D4D4D]'
            }`}
          >
            Anti-Stacking &amp; Exclusions
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 overflow-y-auto flex-1 space-y-4 text-[12px]">
          {activeTab === 'tiers' ? (
            <div className="space-y-3">
              <div className="grid grid-cols-12 gap-2 text-[11px] font-bold text-[#777777] px-2">
                <span className="col-span-3">Tier Name</span>
                <span className="col-span-3">Min Spend (BDT)</span>
                <span className="col-span-2">Discount %</span>
                <span className="col-span-2">Min Order</span>
                <span className="col-span-2 text-center">Active</span>
              </div>

              {tempTiers.map((tier, idx) => (
                <div
                  key={tier.id}
                  className="grid grid-cols-12 gap-2 items-center bg-[#F9FAFB] p-2 rounded-[6px] border border-[#E2E8F0]"
                >
                  <div className="col-span-3 flex items-center gap-2">
                    <span
                      className="w-3 h-3 rounded-full shrink-0"
                      style={{ backgroundColor: tier.badgeColor }}
                    />
                    <span className="font-semibold text-[#333333]">{tier.name}</span>
                  </div>

                  <div className="col-span-3">
                    <input
                      type="number"
                      value={tier.minCumulativeSpendBDT}
                      onChange={(e) =>
                        handleTierChange(
                          idx,
                          'minCumulativeSpendBDT',
                          Number(e.target.value)
                        )
                      }
                      className="w-full bg-white px-2 py-1 border border-[#9CA3AF]/60 rounded text-[12px]"
                    />
                  </div>

                  <div className="col-span-2">
                    <input
                      type="number"
                      step={0.5}
                      min={0}
                      max={50}
                      value={tier.discountPercent}
                      onChange={(e) =>
                        handleTierChange(
                          idx,
                          'discountPercent',
                          Number(e.target.value)
                        )
                      }
                      className="w-full bg-white px-2 py-1 border border-[#9CA3AF]/60 rounded text-[12px]"
                    />
                  </div>

                  <div className="col-span-2">
                    <input
                      type="number"
                      value={tier.minOrderSpendBDT}
                      onChange={(e) =>
                        handleTierChange(
                          idx,
                          'minOrderSpendBDT',
                          Number(e.target.value)
                        )
                      }
                      className="w-full bg-white px-2 py-1 border border-[#9CA3AF]/60 rounded text-[12px]"
                    />
                  </div>

                  <div className="col-span-2 text-center">
                    <input
                      type="checkbox"
                      checked={tier.isActive}
                      onChange={(e) =>
                        handleTierChange(idx, 'isActive', e.target.checked)
                      }
                      className="rounded border-[#9CA3AF] text-[#1877F2] cursor-pointer"
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 bg-[#F9FAFB] rounded-[6px] border border-[#E2E8F0]">
                <div>
                  <div className="font-bold text-[#333333]">
                    Enable Loyalty Program Globally
                  </div>
                  <div className="text-[11px] text-[#777777]">
                    Master toggle for customer tier benefits in checkout
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={tempRules.enableGlobally}
                  onChange={() => handleRuleToggle('enableGlobally')}
                  className="rounded border-[#9CA3AF] text-[#1877F2] cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between p-3 bg-[#F9FAFB] rounded-[6px] border border-[#E2E8F0]">
                <div>
                  <div className="font-bold text-[#333333]">
                    Exclude Flash Sale Products
                  </div>
                  <div className="text-[11px] text-[#777777]">
                    Prevent double-discounting on already marked-down Flash Sale items
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={tempRules.excludeFlashSale}
                  onChange={() => handleRuleToggle('excludeFlashSale')}
                  className="rounded border-[#9CA3AF] text-[#1877F2] cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between p-3 bg-[#F9FAFB] rounded-[6px] border border-[#E2E8F0]">
                <div>
                  <div className="font-bold text-[#333333]">
                    Exclude Package Bundles
                  </div>
                  <div className="text-[11px] text-[#777777]">
                    Bundle discount products do not receive additional loyalty percentage
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={tempRules.excludePackageBundle}
                  onChange={() => handleRuleToggle('excludePackageBundle')}
                  className="rounded border-[#9CA3AF] text-[#1877F2] cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between p-3 bg-[#F9FAFB] rounded-[6px] border border-[#E2E8F0]">
                <div>
                  <div className="font-bold text-[#333333]">
                    Exclude Orders with Promo Coupons
                  </div>
                  <div className="text-[11px] text-[#777777]">
                    Strict anti-stacking: customer must choose coupon OR loyalty discount
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={tempRules.excludePromoCoupon}
                  onChange={() => handleRuleToggle('excludePromoCoupon')}
                  className="rounded border-[#9CA3AF] text-[#1877F2] cursor-pointer"
                />
              </div>

              <div className="flex items-center justify-between p-3 bg-[#F9FAFB] rounded-[6px] border border-[#E2E8F0]">
                <div>
                  <div className="font-bold text-[#333333]">
                    Count Promotional Orders for Tier Upgrades
                  </div>
                  <div className="text-[11px] text-[#777777]">
                    Promotional spend still qualifies customer toward next tier threshold
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={tempRules.countPromotionalOrdersForUpgrade}
                  onChange={() =>
                    handleRuleToggle('countPromotionalOrdersForUpgrade')
                  }
                  className="rounded border-[#9CA3AF] text-[#1877F2] cursor-pointer"
                />
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-[#F9FAFB] border-t border-[#E2E8F0] flex items-center justify-between">
          <span className="text-[11px] text-[#808080]">
            {saveSuccess ? (
              <span className="text-[#25D366] font-semibold flex items-center gap-1">
                <Check className="w-3.5 h-3.5" /> Saved successfully!
              </span>
            ) : (
              'Changes take effect immediately on checkout calculations.'
            )}
          </span>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-1.5 rounded-[4px] border border-[#9CA3AF]/60 bg-white text-[#4D4D4D] font-medium hover:bg-gray-100 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              className="px-4 py-1.5 rounded-[4px] bg-[#1877F2] text-white font-medium hover:bg-[#166fe5] cursor-pointer shadow-xs"
            >
              Save Settings
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
