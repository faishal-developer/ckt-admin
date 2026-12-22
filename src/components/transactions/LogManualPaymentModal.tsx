"use client";

import React, { useState } from "react";
import { X, PlusCircle, Check } from "lucide-react";
import { PaymentMethod, TransactionRecord } from "./types";

interface LogManualPaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (newTx: Omit<TransactionRecord, "id" | "sn">) => void;
}

export const LogManualPaymentModal: React.FC<LogManualPaymentModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
}) => {
  const [method, setMethod] = useState<PaymentMethod>("bkash");
  const [trxId, setTrxId] = useState("");
  const [amount, setAmount] = useState<number>(1000);
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [orderId, setOrderId] = useState("Unlinked");
  const [receivingAccount, setReceivingAccount] = useState("bKash Merchant - 01711002233");
  const [adminNote, setAdminNote] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trxId.trim() || amount <= 0 || !customerPhone.trim()) {
      alert("Please fill in TrxID, sender phone, and valid amount.");
      return;
    }

    const now = new Date();
    const timeStr = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
    const dateStr = now.toLocaleDateString("en-GB");

    onSubmit({
      time: timeStr,
      date: dateStr,
      orderId: orderId.trim() || "Unlinked",
      customerName: customerName.trim() || "Walk-in / SMS Customer",
      customerPhone: customerPhone.trim(),
      trxId: trxId.trim().toUpperCase(),
      method,
      claimedAmount: amount,
      verifiedAmount: amount,
      orderStatus: "On-Hold",
      verificationStatus: "unverified",
      receivingAccount,
      orderTotal: amount,
      previouslyPaid: 0,
      adminNote: adminNote.trim() || "Logged manually from SMS / Bank statement",
      isUnmatched: !orderId.trim() || orderId.trim() === "Unlinked",
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/50 backdrop-blur-2xs flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-lg shadow-xl border border-gray-200 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        <div className="px-5 py-3.5 bg-[#F8FAFC] border-b border-gray-200 flex items-center justify-between">
          <h3 className="text-sm font-bold text-[#0C3B79] flex items-center gap-1.5">
            <PlusCircle className="w-4 h-4 text-[#22B573]" />
            Log Manual / Orphan Payment
          </h3>
          <button onClick={onClose} className="p-1 rounded-full text-gray-500 hover:bg-gray-200">
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-3.5 text-xs text-[#4D4D4D]">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-semibold mb-1">Payment Method</label>
              <select
                value={method}
                onChange={(e) => {
                  const m = e.target.value as PaymentMethod;
                  setMethod(m);
                  if (m === "bkash") setReceivingAccount("bKash Merchant - 01711002233");
                  else if (m === "Nagad") setReceivingAccount("Nagad Merchant - 01822334455");
                  else if (m === "Bank") setReceivingAccount("EBL Current Account - 104107002341");
                  else setReceivingAccount("Rocket Merchant - 019231456891");
                }}
                className="w-full h-8 px-2.5 rounded border border-slate-200 bg-white"
              >
                <option value="bkash">bKash</option>
                <option value="Nagad">Nagad</option>
                <option value="Other">Other / Rocket</option>
                <option value="Bank">Bank Transfer</option>
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-semibold mb-1">Amount (Tk)</label>
              <input
                type="number"
                min={1}
                value={amount}
                onChange={(e) => setAmount(parseFloat(e.target.value) || 0)}
                className="w-full h-8 px-2.5 rounded border border-slate-200 bg-white font-bold"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold mb-1">Transaction ID (TrxID)</label>
            <input
              type="text"
              placeholder="e.g., #BK991204"
              value={trxId}
              onChange={(e) => setTrxId(e.target.value)}
              className="w-full h-8 px-2.5 rounded border border-slate-200 font-mono uppercase"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-semibold mb-1">Customer Name</label>
              <input
                type="text"
                placeholder="Rahim Uddin"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full h-8 px-2.5 rounded border border-slate-200"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold mb-1">Sender Mobile No</label>
              <input
                type="text"
                placeholder="018XXXXXXXX"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                className="w-full h-8 px-2.5 rounded border border-slate-200 font-mono"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold mb-1">Linked Order ID (Optional)</label>
            <input
              type="text"
              placeholder="e.g., #3026 (or leave as Unlinked)"
              value={orderId}
              onChange={(e) => setOrderId(e.target.value)}
              className="w-full h-8 px-2.5 rounded border border-slate-200"
            />
          </div>

          <div>
            <label className="block text-[11px] font-semibold mb-1">Audit Remarks / Notes</label>
            <textarea
              rows={2}
              placeholder="Customer called with SMS ref..."
              value={adminNote}
              onChange={(e) => setAdminNote(e.target.value)}
              className="w-full p-2 rounded border border-slate-200"
            />
          </div>

          <div className="pt-2 border-t border-gray-200 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-1.5 rounded border border-slate-200 text-gray-700 hover:bg-gray-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-1.5 rounded bg-[#22B573] hover:bg-[#1fa066] text-white font-bold flex items-center gap-1.5 shadow-xs"
            >
              <Check className="w-3.5 h-3.5" />
              <span>Save Record</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
