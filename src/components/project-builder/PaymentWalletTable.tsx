"use client";

import React, { useState } from "react";
import { MoreVertical, Pencil, Share2 } from "lucide-react";
import { PAYMENT_PROVIDER_PRESETS } from "./paymentWalletPresets";
import { PaymentWalletAccount } from "./types";

interface PaymentWalletTableProps {
  accounts: PaymentWalletAccount[];
  selectedIds: string[];
  loading: boolean;
  onToggleSelect: (id: string) => void;
  onToggleSelectAll: () => void;
  onToggleStatus: (acc: PaymentWalletAccount) => void;
  onToggleFrontView: (acc: PaymentWalletAccount) => void;
  onCommitSn: (acc: PaymentWalletAccount, nextSn: number) => void;
  onCopyAccount: (acc: PaymentWalletAccount) => void;
  onEdit: (acc: PaymentWalletAccount) => void;
  onDuplicate: (acc: PaymentWalletAccount) => void;
  onViewTransactions: (acc: PaymentWalletAccount) => void;
  onDelete: (acc: PaymentWalletAccount) => void;
}

export const PaymentWalletTable: React.FC<PaymentWalletTableProps> = ({
  accounts,
  selectedIds,
  loading,
  onToggleSelect,
  onToggleSelectAll,
  onToggleStatus,
  onToggleFrontView,
  onCommitSn,
  onCopyAccount,
  onEdit,
  onDuplicate,
  onViewTransactions,
  onDelete,
}) => {
  const [editingSnId, setEditingSnId] = useState<string | null>(null);
  const [snDraft, setSnDraft] = useState("");
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);

  const allSelected = accounts.length > 0 && accounts.every((a) => selectedIds.includes(a.id));

  const commitSn = (acc: PaymentWalletAccount) => {
    const num = Number(snDraft);
    if (Number.isFinite(num) && num >= 1 && num !== acc.serialNumber) {
      onCommitSn(acc, Math.floor(num));
    }
    setEditingSnId(null);
  };

  return (
    <div className="w-full overflow-x-auto no-scrollbar">
      <div className="min-w-[1000px] flex flex-col gap-1">
        {/* Table Header */}
        <div className="h-[42px] bg-[#F9FAFB] border border-[#9CA3AF] rounded-[5px] px-3 grid grid-cols-[44px_60px_280px_80px_1fr_105px_130px] items-center text-xs font-bold text-[#4D4D4D]">
          <div className="flex items-center justify-center">
            <input
              type="checkbox"
              checked={allSelected}
              onChange={onToggleSelectAll}
              className="w-[20px] h-[20px] rounded-[5px] accent-[#1877F2] cursor-pointer"
            />
          </div>
          <div className="text-center">S.N</div>
          <div>Payment Option</div>
          <div className="text-center">Logo</div>
          <div>A/C Number</div>
          <div className="text-center">Status</div>
          <div className="text-center">Action</div>
        </div>

        {loading ? (
          <div className="h-48 rounded bg-white border-2 border-[#E2E8F0] animate-pulse" />
        ) : accounts.length === 0 ? (
          <div className="py-12 text-center bg-white border-2 border-dashed border-[#E2E8F0] rounded-[4px] text-xs text-[#9CA3AF]">
            No payment accounts found. Click <strong>+ Add new</strong> to add one.
          </div>
        ) : (
          accounts.map((acc) => {
            const preset =
              PAYMENT_PROVIDER_PRESETS.find((p) => p.key === acc.providerKey) ??
              PAYMENT_PROVIDER_PRESETS[0];

            return (
              <div
                key={acc.id}
                className="min-h-[108px] bg-white border-2 border-[#E2E8F0] rounded-[4px] px-3 py-2 grid grid-cols-[44px_60px_280px_80px_1fr_105px_130px] items-center gap-2"
              >
                <div className="flex items-center justify-center">
                  <input
                    type="checkbox"
                    checked={selectedIds.includes(acc.id)}
                    onChange={() => onToggleSelect(acc.id)}
                    className="w-[20px] h-[20px] rounded-[5px] accent-[#1877F2] cursor-pointer"
                  />
                </div>

                {/* S.N Badge */}
                <div className="flex items-center justify-center">
                  {editingSnId === acc.id ? (
                    <input
                      type="number"
                      min={1}
                      autoFocus
                      value={snDraft}
                      onChange={(e) => setSnDraft(e.target.value)}
                      onBlur={() => commitSn(acc)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") commitSn(acc);
                        if (e.key === "Escape") setEditingSnId(null);
                      }}
                      className="w-11 h-7 text-center text-xs font-bold border border-[#1877F2] rounded"
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingSnId(acc.id);
                        setSnDraft(String(acc.serialNumber));
                      }}
                      className="w-[25px] h-[26px] rounded-[5px] bg-[#EEEEEE] text-xs font-bold text-[#4D4D4D] flex items-center justify-center cursor-pointer hover:border hover:border-[#1877F2]"
                    >
                      {acc.serialNumber}
                    </button>
                  )}
                </div>

                {/* Payment Option */}
                <div className="min-w-0 pr-2">
                  <p className="text-sm font-bold text-[#585858] truncate">{acc.name}</p>
                  <div className="flex flex-wrap items-center gap-1.5 mt-1">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-[#E2EDF4] text-[#1877F2]">
                      {acc.accountType}
                    </span>
                    <button
                      type="button"
                      onClick={() => onToggleFrontView(acc)}
                      title="Toggle Front View (Client Storefront Visibility)"
                      className={`text-[10px] font-bold px-2 py-0.5 rounded cursor-pointer ${
                        acc.showOnClient
                          ? "bg-[#25D366]/15 text-[#25D366]"
                          : "bg-[#FF3300]/15 text-[#FF3300]"
                      }`}
                    >
                      {acc.showOnClient ? "Front View: ON" : "Front View: OFF"}
                    </button>
                  </div>
                </div>

                {/* Logo */}
                <div className="flex items-center justify-center">
                  <div className="w-[49px] h-[49px] rounded-[5px] bg-[#F2F2F2] border border-[#4D4D4D] overflow-hidden flex items-center justify-center">
                    {acc.logoUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={acc.logoUrl} alt={acc.name} className="w-full h-full object-contain" />
                    ) : (
                      <span
                        className="w-9 h-9 rounded-full text-white text-[11px] font-extrabold flex items-center justify-center"
                        style={{ backgroundColor: preset.brandColor }}
                      >
                        {preset.badgeText}
                      </span>
                    )}
                  </div>
                </div>

                {/* A/C Number */}
                <div className="min-w-0 pr-3">
                  <button
                    type="button"
                    onClick={() => onCopyAccount(acc)}
                    title="Click to copy A/C Number"
                    className="text-sm font-bold font-mono tabular-nums text-[#585858] hover:text-[#1877F2] cursor-pointer text-left truncate block"
                  >
                    {acc.accountNumber}
                  </button>
                  {acc.advancePercent > 0 && (
                    <span className="text-[10px] font-semibold text-[#F59E0B]">
                      Advance Deposit: {acc.advancePercent}%
                    </span>
                  )}
                </div>

                {/* Status Toggle */}
                <div className="flex items-center justify-center">
                  <button
                    type="button"
                    onClick={() => onToggleStatus(acc)}
                    className="relative w-[75px] h-[30px] rounded-full bg-white border border-[#4D4D4D] flex items-center px-1 cursor-pointer"
                  >
                    <span
                      className={`w-[22px] h-[22px] rounded-full transition-transform ${
                        acc.isActive ? "translate-x-[43px] bg-[#25D366]" : "translate-x-0 bg-[#FF3300]"
                      }`}
                    />
                  </button>
                </div>

                {/* Action Cluster */}
                <div className="flex items-center justify-center gap-2 relative">
                  <button
                    type="button"
                    onClick={() => onCopyAccount(acc)}
                    title="Copy Account Details"
                    className="w-[30px] h-[30px] rounded-[5px] bg-[#F8F6F6] hover:bg-[#E2EDF4] flex items-center justify-center text-[#4D4D4D] cursor-pointer"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onEdit(acc)}
                    title="Edit Payment Account"
                    className="w-[30px] h-[30px] rounded-[5px] bg-[#F8F6F6] hover:bg-[#E2EDF4] flex items-center justify-center text-[#4D4D4D] cursor-pointer"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setOpenMenuId((cur) => (cur === acc.id ? null : acc.id))}
                    title="More actions"
                    className="w-[30px] h-[30px] rounded-[5px] bg-[#F8F6F6] hover:bg-[#E2EDF4] flex items-center justify-center text-[#4D4D4D] cursor-pointer"
                  >
                    <MoreVertical className="w-3.5 h-3.5" />
                  </button>

                  {openMenuId === acc.id && (
                    <div className="absolute right-0 top-[34px] z-30 w-48 bg-white border border-[#9CA3AF] rounded-[5px] shadow-lg overflow-hidden text-xs">
                      <button
                        type="button"
                        onClick={() => {
                          setOpenMenuId(null);
                          onDuplicate(acc);
                        }}
                        className="w-full text-left px-3 py-2 text-[#4D4D4D] hover:bg-[#F1F4F7] cursor-pointer"
                      >
                        Duplicate Account
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setOpenMenuId(null);
                          onViewTransactions(acc);
                        }}
                        className="w-full text-left px-3 py-2 text-[#4D4D4D] hover:bg-[#F1F4F7] cursor-pointer"
                      >
                        View Received Transactions
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setOpenMenuId(null);
                          onDelete(acc);
                        }}
                        className="w-full text-left px-3 py-2 text-[#FF3300] font-semibold hover:bg-[#FF3300]/10 cursor-pointer"
                      >
                        Delete
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
