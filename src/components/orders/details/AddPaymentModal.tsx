"use client";

import React, { useState } from "react";
import { X, CreditCard, Plus } from "lucide-react";
import { PaymentTransaction } from "./singleOrderTypes";

interface AddPaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddPayment: (payment: PaymentTransaction) => void;
  remainingAmount: number;
}

export function AddPaymentModal({
  isOpen,
  onClose,
  onAddPayment,
  remainingAmount,
}: AddPaymentModalProps) {
  const [method, setMethod] = useState<"Bkash" | "Nagad" | "Bank" | "Cash" | "Card">("Bkash");
  const [amountStr, setAmountStr] = useState(remainingAmount > 0 ? String(remainingAmount) : "1000");
  const [ref, setRef] = useState("TRX-948123");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = parseFloat(amountStr);
    if (isNaN(amount) || amount <= 0) {
      alert("Please enter a valid payment amount.");
      return;
    }

    onAddPayment({
      id: `pay-${Date.now()}`,
      method,
      transactionRef: ref.trim() || `TRX-${Date.now().toString().slice(-6)}`,
      amount,
      timestamp: "Today, Just now",
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/40 backdrop-blur-2xs flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-lg shadow-xl border border-gray-200 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="px-5 py-3.5 bg-[#F8FAFC] border-b border-gray-200 flex items-center justify-between">
          <h3 className="text-sm font-bold text-[#0C3B79] flex items-center gap-1.5">
            <CreditCard className="w-4 h-4 text-[#22B573]" /> Record Partial Payment
          </h3>
          <button onClick={onClose} className="p-1 rounded-full text-gray-500 hover:bg-gray-200">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-5 space-y-4 text-xs text-[#4D4D4D]">
          <div>
            <label className="block font-semibold mb-1">Payment Method</label>
            <select
              value={method}
              onChange={(e) => setMethod(e.target.value as "Bkash" | "Nagad" | "Bank" | "Cash" | "Card")}
              className="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs bg-white focus:outline-none focus:border-[#1877F2]"
            >
              <option value="Bkash">bKash</option>
              <option value="Nagad">Nagad</option>
              <option value="Bank">Bank Transfer</option>
              <option value="Card">Debit / Credit Card</option>
              <option value="Cash">Cash at Counter</option>
            </select>
          </div>

          <div>
            <label className="block font-semibold mb-1">Payment Amount (Tk)</label>
            <input
              type="number"
              min={1}
              value={amountStr}
              onChange={(e) => setAmountStr(e.target.value)}
              className="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs font-bold text-[#0C3B79] focus:outline-none focus:border-[#1877F2]"
            />
            {remainingAmount > 0 && (
              <span className="text-[11px] text-gray-500 mt-1 block">
                Current Remaining Due: <strong>{remainingAmount.toLocaleString()} Tk</strong>
              </span>
            )}
          </div>

          <div>
            <label className="block font-semibold mb-1">Transaction Reference / TrxID</label>
            <input
              type="text"
              value={ref}
              onChange={(e) => setRef(e.target.value)}
              placeholder="e.g. BK-982141"
              className="w-full h-9 px-3 rounded-lg border border-slate-200 text-xs focus:outline-none focus:border-[#1877F2]"
            />
          </div>

          {/* Footer Actions */}
          <div className="pt-2 flex items-center justify-end gap-2 border-t border-gray-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded text-xs font-semibold text-gray-600 hover:bg-gray-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded bg-[#22B573] text-white text-xs font-bold hover:bg-emerald-600 flex items-center gap-1.5 shadow-xs"
            >
              <Plus className="w-3.5 h-3.5" /> Save Payment
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
