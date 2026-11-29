"use client";

import React from "react";
import { Check, ExternalLink, X } from "lucide-react";
import { PaymentWalletTransaction, WalletTransactionStatus } from "./types";

interface PaymentTransactionsTabProps {
  transactions: PaymentWalletTransaction[];
  loading: boolean;
  onVerify: (trxId: string, status: WalletTransactionStatus) => Promise<void>;
}

export const PaymentTransactionsTab: React.FC<PaymentTransactionsTabProps> = ({
  transactions,
  loading,
  onVerify,
}) => {
  return (
    <div className="w-full overflow-x-auto no-scrollbar">
      <div className="min-w-[1000px] flex flex-col gap-1.5">
        <div className="h-[42px] bg-[#F9FAFB] border border-[#9CA3AF] rounded-[5px] px-3 grid grid-cols-[120px_200px_140px_140px_100px_80px_120px_1fr] items-center text-xs font-bold text-[#4D4D4D]">
          <div>Order / Build ID</div>
          <div>Payment Method</div>
          <div>Sender Number</div>
          <div>TrxID</div>
          <div className="text-right pr-3">Amount</div>
          <div className="text-center">Slip</div>
          <div className="text-center">Status</div>
          <div className="text-center">Verification</div>
        </div>

        {loading ? (
          <div className="h-44 rounded bg-white border-2 border-[#E2E8F0] animate-pulse" />
        ) : transactions.length === 0 ? (
          <div className="py-12 text-center bg-white border-2 border-dashed border-[#E2E8F0] rounded-[4px] text-xs text-[#9CA3AF]">
            No customer manual payment submissions found.
          </div>
        ) : (
          transactions.map((trx) => {
            const statusStyle =
              trx.status === "APPROVED"
                ? "bg-[#25D366]/15 text-[#25D366]"
                : trx.status === "REJECTED"
                ? "bg-[#FF3300]/15 text-[#FF3300]"
                : "bg-[#F59E0B]/15 text-[#F59E0B]";

            return (
              <div
                key={trx.id}
                className="min-h-[84px] bg-white border-2 border-[#E2E8F0] rounded-[4px] px-3 py-2 grid grid-cols-[120px_200px_140px_140px_100px_80px_120px_1fr] items-center text-xs"
              >
                <div>
                  <p className="font-bold text-[#1877F2]">{trx.orderId}</p>
                  <p className="text-[11px] text-[#9CA3AF] truncate">{trx.customerName}</p>
                </div>
                <div className="pr-2 font-semibold text-[#4D4D4D] truncate">{trx.walletName}</div>
                <div className="font-mono font-semibold text-[#4D4D4D]">{trx.senderAccountNumber}</div>
                <div className="font-mono font-bold text-[#4D4D4D]">{trx.transactionId}</div>
                <div className="text-right pr-3 font-extrabold text-[#4D4D4D]">{trx.amount} ৳</div>
                <div className="flex justify-center">
                  {trx.proofImageUrl ? (
                    <a
                      href={trx.proofImageUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#1877F2] hover:underline flex items-center gap-1"
                    >
                      <span>View</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ) : (
                    <span className="text-[#9CA3AF]">—</span>
                  )}
                </div>
                <div className="flex justify-center">
                  <span className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${statusStyle}`}>
                    {trx.status}
                  </span>
                </div>
                <div className="flex items-center justify-center gap-2">
                  <button
                    type="button"
                    disabled={trx.status === "APPROVED"}
                    onClick={() => onVerify(trx.id, "APPROVED")}
                    className="h-[30px] px-3 rounded-full bg-[#25D366] text-white text-[11px] font-bold flex items-center gap-1 disabled:opacity-40 cursor-pointer"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>Approve</span>
                  </button>
                  <button
                    type="button"
                    disabled={trx.status === "REJECTED"}
                    onClick={() => onVerify(trx.id, "REJECTED")}
                    className="h-[30px] px-3 rounded-full bg-[#FF3300] text-white text-[11px] font-bold flex items-center gap-1 disabled:opacity-40 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                    <span>Reject</span>
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
