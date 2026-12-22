"use client";

import React from "react";
import { Check, Inbox } from "lucide-react";
import { TransactionRecord, VerificationStatus } from "./types";
import { TransactionRow } from "./TransactionRow";

interface TransactionTableProps {
  transactions: TransactionRecord[];
  selectedIds: string[];
  onToggleSelectAll: () => void;
  onToggleSelectOne: (id: string) => void;
  onStatusChange: (id: string, newStatus: VerificationStatus) => void;
  onOpenAudit: (transaction: TransactionRecord) => void;
  onOpenProof: (transaction: TransactionRecord) => void;
}

export const TransactionTable: React.FC<TransactionTableProps> = ({
  transactions,
  selectedIds,
  onToggleSelectAll,
  onToggleSelectOne,
  onStatusChange,
  onOpenAudit,
  onOpenProof,
}) => {
  const isAllSelected =
    transactions.length > 0 && selectedIds.length === transactions.length;

  return (
    <div className="w-full space-y-2.5 overflow-x-auto pb-2">
      {/* Table Header Row (40px, #F9FAFB, soft muted border) */}
      <div className="min-w-full w-max h-10 bg-[#F9FAFB] border border-slate-200 rounded-[4px] px-3.5 flex items-center gap-2.5 text-xs font-bold text-[#4D4D4D]">
        {/* 1. Master Checkbox */}
        <button
          type="button"
          onClick={onToggleSelectAll}
          className={`w-[22px] h-[22px] rounded-[5px] border flex items-center justify-center shrink-0 cursor-pointer transition-colors ${
            isAllSelected
              ? "bg-[#1877F2] border-[#1877F2] text-white"
              : "bg-white border-slate-300 hover:border-slate-400"
          }`}
          title={isAllSelected ? "Deselect All" : "Select All"}
        >
          {isAllSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
        </button>

        {/* 2. SN */}
        <div className="w-[24px] shrink-0 text-center">SN</div>

        {/* 3. Time */}
        <div className="w-[84px] shrink-0 text-left">Time</div>

        {/* 4. Order ID */}
        <div className="w-[74px] shrink-0 text-left">Order ID</div>

        {/* 5. Customer */}
        <div className="w-[130px] shrink-0 text-left">Customer</div>

        {/* 6. Transaction */}
        <div className="w-[172px] shrink-0 text-left">Transaction</div>

        {/* 7. Method */}
        <div className="w-[88px] shrink-0 text-center">Method</div>

        {/* 8. Amount */}
        <div className="w-[76px] shrink-0 text-center">Amount</div>

        {/* 9. Order Status */}
        <div className="w-[92px] shrink-0 text-center">Order Status</div>

        {/* 10. Verify */}
        <div className="w-[88px] shrink-0 text-center">Verify</div>

        {/* 11. Action */}
        <div className="w-[44px] shrink-0 text-center ml-auto">Action</div>
      </div>

      {/* Row Cards Stack (10px vertical gap) */}
      <div className="space-y-2.5">
        {transactions.length > 0 ? (
          transactions.map((tx) => (
            <TransactionRow
              key={tx.id}
              transaction={tx}
              isSelected={selectedIds.includes(tx.id)}
              onToggleSelect={onToggleSelectOne}
              onStatusChange={onStatusChange}
              onOpenAudit={onOpenAudit}
              onOpenProof={onOpenProof}
            />
          ))
        ) : (
          <div className="w-full bg-[#FFFFFF] border border-[#E2E8F0] rounded-[5px] p-12 text-center text-[#64748B] flex flex-col items-center justify-center gap-2">
            <Inbox className="w-8 h-8 text-gray-400 stroke-1" />
            <p className="text-sm font-semibold">No transactions found</p>
            <p className="text-xs text-gray-400">
              Try adjusting your search keyword or selected channel tab.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
