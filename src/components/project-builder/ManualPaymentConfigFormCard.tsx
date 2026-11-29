"use client";

import React from "react";
import { FolderPlus, ImageIcon } from "lucide-react";
import { PAYMENT_PROVIDER_PRESETS } from "./paymentWalletPresets";
import { PaymentProviderKey } from "./types";

interface ManualPaymentConfigFormCardProps {
  providerKey: PaymentProviderKey;
  accountNumber: string;
  accountType: string;
  logoUrl: string | null;
  name: string;
  accountHolderInfo: string;
  description: string;
  instructions: string;
  minAmount: string;
  maxAmount: string;
  serialNumber: number;
  requiresTrxId: boolean;
  requiresSenderNumber: boolean;
  onProviderChange: (key: PaymentProviderKey) => void;
  onFieldChange: (field: string, value: string | number | boolean) => void;
  onOpenMedia: () => void;
}

const inputCls =
  "w-full h-[49px] px-3.5 rounded-[5px] bg-white border border-[#9CA3AF] text-sm text-[#4D4D4D] focus:outline-none focus:border-[#1877F2]";

export const ManualPaymentConfigFormCard: React.FC<ManualPaymentConfigFormCardProps> = ({
  providerKey,
  accountNumber,
  accountType,
  logoUrl,
  name,
  accountHolderInfo,
  description,
  instructions,
  minAmount,
  maxAmount,
  serialNumber,
  requiresTrxId,
  requiresSenderNumber,
  onProviderChange,
  onFieldChange,
  onOpenMedia,
}) => {
  return (
    <div className="bg-[#F9FAFB] border-[0.5px] border-[#9CA3AF] rounded-[5px] p-5 flex flex-col gap-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-[#4D4D4D] mb-1.5">
            Select (Payment) <span className="text-[#FF3300]">*</span>
          </label>
          <select
            value={providerKey}
            onChange={(e) => onProviderChange(e.target.value as PaymentProviderKey)}
            className={inputCls}
          >
            {PAYMENT_PROVIDER_PRESETS.map((p) => (
              <option key={p.key} value={p.key}>
                {p.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-[#4D4D4D] mb-1.5">
            Payment / Account Number
          </label>
          <input
            type="text"
            value={accountNumber}
            onChange={(e) => onFieldChange("accountNumber", e.target.value)}
            placeholder="01XXXXXXXXX or Bank Account No."
            className={`${inputCls} font-mono`}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        <div>
          <label className="block text-xs font-bold text-[#4D4D4D] mb-1.5">
            Account Type / Channel
          </label>
          <select
            value={accountType}
            onChange={(e) => onFieldChange("accountType", e.target.value)}
            className={inputCls}
          >
            <option value="Personal">Personal (Send Money)</option>
            <option value="Merchant">Merchant (Payment)</option>
            <option value="Agent">Agent (Cash Out)</option>
            <option value="Bank A/C">Bank Account (Transfer / Deposit)</option>
            <option value="COD">Cash (COD / Counter)</option>
          </select>
        </div>

        <div className="flex items-center justify-between bg-white border border-[#9CA3AF] rounded-[5px] px-3.5 h-[64px]">
          <span className="text-xs font-bold text-[#4D4D4D]">Provider Logo:</span>
          <div className="flex items-center gap-3">
            <div className="w-[49px] h-[49px] rounded-[5px] bg-[#F2F2F2] border border-[#4D4D4D] overflow-hidden flex items-center justify-center">
              {logoUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={logoUrl} alt="Logo" className="w-full h-full object-contain" />
              ) : (
                <ImageIcon className="w-5 h-5 text-[#9CA3AF]" />
              )}
            </div>
            <button
              type="button"
              onClick={onOpenMedia}
              className="w-[100px] h-[30px] rounded-[5px] bg-[#F2F2F2] border border-[#9CA3AF] text-xs font-semibold text-[#4D4D4D] flex items-center justify-center gap-1.5 cursor-pointer hover:border-[#1877F2]"
            >
              <FolderPlus className="w-3.5 h-3.5 text-[#1877F2]" />
              <span>Browse</span>
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-[#4D4D4D] mb-1.5">
            Display Name <span className="text-[#FF3300]">*</span>
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => onFieldChange("name", e.target.value)}
            className={inputCls}
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-[#4D4D4D] mb-1.5">
            Account Holder / Branch Info
          </label>
          <input
            type="text"
            value={accountHolderInfo}
            onChange={(e) => onFieldChange("accountHolderInfo", e.target.value)}
            placeholder="e.g. Personal • Send Money / City Bank Dhanmondi"
            className={inputCls}
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold text-[#4D4D4D] mb-1.5">
          Description <span className="text-[#FF3300]">*</span>
        </label>
        <input
          type="text"
          required
          value={description}
          onChange={(e) => onFieldChange("description", e.target.value)}
          placeholder="Short description shown to customers on checkout..."
          className={inputCls}
        />
      </div>

      <div>
        <label className="block text-xs font-bold text-[#4D4D4D] mb-1.5">
          Customer Payment Instructions &amp; Rules
        </label>
        <textarea
          rows={3}
          value={instructions}
          onChange={(e) => onFieldChange("instructions", e.target.value)}
          className="w-full p-3 rounded-[5px] bg-white border border-[#9CA3AF] text-sm text-[#4D4D4D] focus:outline-none focus:border-[#1877F2]"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
        <div>
          <label className="block text-[11px] font-bold text-[#4D4D4D] mb-1">
            Min Order Amount (৳)
          </label>
          <input
            type="number"
            value={minAmount}
            onChange={(e) => onFieldChange("minAmount", e.target.value)}
            className="w-full h-[40px] px-3 rounded-[5px] bg-white border border-[#9CA3AF] text-xs"
          />
        </div>
        <div>
          <label className="block text-[11px] font-bold text-[#4D4D4D] mb-1">
            Max Order Amount (৳)
          </label>
          <input
            type="number"
            value={maxAmount}
            onChange={(e) => onFieldChange("maxAmount", e.target.value)}
            className="w-full h-[40px] px-3 rounded-[5px] bg-white border border-[#9CA3AF] text-xs"
          />
        </div>
        <div>
          <label className="block text-[11px] font-bold text-[#4D4D4D] mb-1">
            Sort Order (S.N)
          </label>
          <input
            type="number"
            min={1}
            value={serialNumber}
            onChange={(e) => onFieldChange("serialNumber", Number(e.target.value))}
            className="w-full h-[40px] px-3 rounded-[5px] bg-white border border-[#9CA3AF] text-xs"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-6 pt-1">
        <label className="flex items-center gap-2 text-xs font-semibold text-[#4D4D4D] cursor-pointer">
          <input
            type="checkbox"
            checked={requiresTrxId}
            onChange={(e) => onFieldChange("requiresTrxId", e.target.checked)}
            className="w-4 h-4 accent-[#1877F2]"
          />
          <span>Require TrxID from Customer</span>
        </label>
        <label className="flex items-center gap-2 text-xs font-semibold text-[#4D4D4D] cursor-pointer">
          <input
            type="checkbox"
            checked={requiresSenderNumber}
            onChange={(e) => onFieldChange("requiresSenderNumber", e.target.checked)}
            className="w-4 h-4 accent-[#1877F2]"
          />
          <span>Require Sender Number from Customer</span>
        </label>
      </div>
    </div>
  );
};
