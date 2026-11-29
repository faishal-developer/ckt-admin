"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Copy, Check, FileImage, SquarePen, AlertTriangle } from "lucide-react";
import { TransactionRecord, VerificationStatus } from "./types";
import { VerificationToggleSwitch } from "./VerificationToggleSwitch";

interface TransactionRowProps {
  transaction: TransactionRecord;
  isSelected: boolean;
  onToggleSelect: (id: string) => void;
  onStatusChange: (id: string, newStatus: VerificationStatus) => void;
  onOpenAudit: (transaction: TransactionRecord) => void;
  onOpenProof: (transaction: TransactionRecord) => void;
}

export const TransactionRow: React.FC<TransactionRowProps> = ({
  transaction,
  isSelected,
  onToggleSelect,
  onStatusChange,
  onOpenAudit,
  onOpenProof,
}) => {
  const [copiedTrx, setCopiedTrx] = useState(false);

  const handleCopyTrx = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard?.writeText(transaction.trxId);
    setCopiedTrx(true);
    setTimeout(() => setCopiedTrx(false), 1500);
  };

  const getOrderStatusStyle = (status: TransactionRecord["orderStatus"]) => {
    switch (status) {
      case "Pending":
        return "bg-[#FF00FF] text-white";
      case "On-Hold":
        return "bg-[#ABABAB] text-white";
      case "Approved":
      case "Delivered":
        return "bg-[#22B573] text-white";
      default:
        return "bg-gray-500 text-white";
    }
  };

  return (
    <div className="w-full bg-[#FFFFFF] border border-[#E2E8F0] rounded-[5px] px-3 sm:px-4 py-2.5 transition-shadow hover:shadow-xs min-w-[1040px] flex items-center gap-3">
      {/* 1. Checkbox (24px × 25px) */}
      <button
        type="button"
        onClick={() => onToggleSelect(transaction.id)}
        className={`w-[24px] h-[25px] rounded-[5px] border border-[#4D4D4D] flex items-center justify-center shrink-0 cursor-pointer transition-colors ${
          isSelected ? "bg-[#1877F2] border-[#1877F2] text-white" : "bg-white"
        }`}
      >
        {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
      </button>

      {/* 2. SN Badge (25px × 26px, #EEEEEE) */}
      <div className="w-[25px] h-[26px] rounded-[5px] bg-[#EEEEEE] flex items-center justify-center text-xs font-bold text-[#4D4D4D] shrink-0">
        {transaction.sn}
      </div>

      {/* 3. Time (2 lines) */}
      <div className="w-[90px] shrink-0 text-left">
        <p className="text-xs font-semibold text-[#4D4D4D] leading-tight">
          {transaction.time}
        </p>
        <p className="text-[11px] text-[#64748B] mt-0.5 leading-tight">
          {transaction.date}
        </p>
      </div>

      {/* 4. Order ID (Clickable blue link) */}
      <div className="w-[80px] shrink-0">
        {transaction.orderId !== "Unlinked" ? (
          <Link
            href={`/orders/${transaction.orderId.replace("#", "")}`}
            className="text-xs font-bold text-[#1877F2] hover:underline"
            title="View linked order"
          >
            {transaction.orderId}
          </Link>
        ) : (
          <span className="text-xs font-semibold text-[#9CA3AF] italic">
            Unlinked
          </span>
        )}
      </div>

      {/* 5. Customer (2 lines: Name + Phone) */}
      <div className="w-[140px] shrink-0 text-left">
        <p className="text-xs font-semibold text-[#4D4D4D] truncate">
          {transaction.customerName}
        </p>
        <a
          href={`tel:${transaction.customerPhone}`}
          className="text-[11px] font-semibold text-[#1877F2] hover:underline block truncate mt-0.5"
        >
          {transaction.customerPhone}
        </a>
      </div>

      {/* 6. Transaction (Thumbnail + TrxID + Duplicate badge) */}
      <div className="w-[180px] shrink-0 flex items-center gap-2">
        {/* 39px × 39px Screenshot Thumbnail */}
        <button
          type="button"
          onClick={() => onOpenProof(transaction)}
          className="w-[39px] h-[39px] rounded-[5px] bg-[#F2F2F2] border border-[#4D4D4D] overflow-hidden flex items-center justify-center shrink-0 hover:opacity-80 transition-opacity cursor-pointer group"
          title="Click to view payment proof screenshot"
        >
          <FileImage className="w-5 h-5 text-[#4D4D4D] group-hover:scale-110 transition-transform" />
        </button>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1 group">
            <span className="text-xs font-bold text-[#4D4D4D] truncate font-mono">
              {transaction.trxId}
            </span>
            <button
              type="button"
              onClick={handleCopyTrx}
              className="p-0.5 rounded hover:bg-gray-200 text-[#4D4D4D] shrink-0 cursor-pointer"
              title="Copy TrxID"
            >
              {copiedTrx ? (
                <Check className="w-3 h-3 text-[#25D366]" />
              ) : (
                <Copy className="w-3 h-3 text-gray-400 group-hover:text-gray-700" />
              )}
            </button>
          </div>

          {transaction.isDuplicate && (
            <span className="inline-flex items-center gap-0.5 text-[9px] font-bold text-[#FF3300] bg-[#FFEAE8] px-1 rounded mt-0.5">
              <AlertTriangle className="w-2.5 h-2.5" /> Duplicate
            </span>
          )}
        </div>
      </div>

      {/* 7. Method Badge (100px × 30px, #DBE5FF / #0059FF) */}
      <div className="w-[100px] shrink-0 flex justify-center">
        <span className="w-[90px] h-[28px] rounded-[15px] bg-[#DBE5FF] text-[#0059FF] text-xs font-semibold flex items-center justify-center capitalize">
          {transaction.method}
        </span>
      </div>

      {/* 8. Amount (Tk) */}
      <div className="w-[85px] shrink-0 text-center font-bold text-xs sm:text-sm text-[#4D4D4D]">
        ৳{transaction.claimedAmount}
      </div>

      {/* 9. Order Status Pill (100px × 30px) */}
      <div className="w-[100px] shrink-0 flex justify-center">
        <span
          className={`w-[90px] h-[28px] rounded-[15px] text-xs font-semibold flex items-center justify-center ${getOrderStatusStyle(
            transaction.orderStatus
          )}`}
        >
          {transaction.orderStatus}
        </span>
      </div>

      {/* 10. Verify (3-State Pill Switch) */}
      <div className="w-[95px] shrink-0 flex justify-center">
        <VerificationToggleSwitch
          status={transaction.verificationStatus}
          onChange={(newStatus) => onStatusChange(transaction.id, newStatus)}
        />
      </div>

      {/* 11. Action Button (30px × 30px) */}
      <div className="w-[40px] shrink-0 flex justify-end">
        <button
          type="button"
          onClick={() => onOpenAudit(transaction)}
          className="w-[30px] h-[30px] rounded-[5px] bg-[#F9FAFB] border border-gray-200 text-[#4D4D4D] hover:bg-gray-100 flex items-center justify-center transition-colors cursor-pointer"
          title="Open Audit Modal"
        >
          <SquarePen className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
