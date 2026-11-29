"use client";

import React, { useState } from "react";
import {
  FileText,
  Truck,
  Percent,
  Zap,
  CreditCard,
  Clock,
  Plus,
} from "lucide-react";
import { PaymentTransaction } from "./singleOrderTypes";
import { AddPaymentModal } from "./AddPaymentModal";

interface FinancialStatementCardProps {
  productSubtotal: number;
  deliveryCharge: number;
  totalDiscount: number;
  grandTotal: number;
  payments: PaymentTransaction[];
  onAddPayment: (payment: PaymentTransaction) => void;
}

export function FinancialStatementCard({
  productSubtotal,
  deliveryCharge,
  totalDiscount,
  grandTotal,
  payments,
  onAddPayment,
}: FinancialStatementCardProps) {
  const [showAddPaymentModal, setShowAddPaymentModal] = useState(false);

  const totalPaid = payments.reduce((sum, p) => sum + p.amount, 0);
  const remainingDue = Math.max(0, grandTotal - totalPaid);
  const refundDue = totalPaid > grandTotal ? totalPaid - grandTotal : 0;

  return (
    <div className="bg-white rounded-[5px] border border-[#E2E8F0] p-4 shadow-xs space-y-3.5 flex flex-col justify-between">
      <div>
        {/* Card Header */}
        <div className="flex items-center gap-2 border-b border-[#E2E8F0] pb-2.5">
          <FileText className="w-4 h-4 text-[#EC5B13]" />
          <h3 className="text-sm font-bold text-[#4D4D4D]">
            Financial Statement / Transaction
          </h3>
        </div>

        {/* 4 Financial Summary Rows */}
        <div className="mt-3 space-y-2">
          {/* Row 1: Product Subtotal */}
          <div className="flex items-center justify-between p-2 rounded-[4px] border border-[#E2E8F0] text-xs">
            <div className="flex items-center gap-2 text-[#4D4D4D]">
              <FileText className="w-3.5 h-3.5 text-gray-500" />
              <span>Product Subtotal:</span>
            </div>
            <span className="font-bold text-[#4D4D4D]">{productSubtotal.toLocaleString()} Tk</span>
          </div>

          {/* Row 2: Delivery Charge */}
          <div className="flex items-center justify-between p-2 rounded-[4px] border border-[#E2E8F0] text-xs">
            <div className="flex items-center gap-2 text-[#4D4D4D]">
              <Truck className="w-3.5 h-3.5 text-[#1877F2]" />
              <span>Delivery Charge:</span>
            </div>
            <span className="font-bold text-[#4D4D4D]">{deliveryCharge.toLocaleString()} Tk</span>
          </div>

          {/* Row 3: Total Discount */}
          <div className="flex items-center justify-between p-2 rounded-[4px] border border-[#E2E8F0] text-xs">
            <div className="flex items-center gap-2 text-[#4D4D4D]">
              <Percent className="w-3.5 h-3.5 text-rose-500" />
              <span>Total Discount:</span>
            </div>
            <span className="font-bold text-rose-600">-{totalDiscount.toLocaleString()} Tk</span>
          </div>

          {/* Row 4: Grand Total */}
          <div className="flex items-center justify-between p-2 rounded-[4px] border border-[#E2E8F0] text-xs bg-slate-50/50">
            <div className="flex items-center gap-2 text-[#0C3B79] font-bold">
              <Zap className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
              <span>Grand Total:</span>
            </div>
            <span className="font-black text-sm text-[#0C3B79]">{grandTotal.toLocaleString()} Tk</span>
          </div>
        </div>

        {/* Transaction & Partial Payment History */}
        <div className="mt-4 pt-3 border-t border-[#E2E8F0] space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#4D4D4D]">
              Payment History
            </span>
            <button
              type="button"
              onClick={() => setShowAddPaymentModal(true)}
              className="text-[11px] font-bold text-[#1877F2] hover:underline flex items-center gap-1 cursor-pointer"
            >
              <Plus className="w-3 h-3" /> Add Payment
            </button>
          </div>

          <div className="space-y-1.5 max-h-36 overflow-y-auto">
            {payments.map((p) => (
              <div
                key={p.id}
                className="p-2 rounded-[4px] border border-[#E2E8F0] bg-[#F9FAFB] flex items-center justify-between text-[11px]"
              >
                <div>
                  <span className="font-bold text-[#0C3B79]">{p.method}</span>
                  <span className="text-gray-400 ml-1.5 font-mono">({p.transactionRef})</span>
                  <div className="flex items-center gap-1 text-[10px] text-gray-500 mt-0.5">
                    <Clock className="w-3 h-3" />
                    <span>{p.timestamp}</span>
                  </div>
                </div>
                <span className="font-bold text-xs text-emerald-600">
                  +{p.amount.toLocaleString()} Tk
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Payment Balance Badges (Bottom of Card) */}
      <div className="pt-3 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2">
        {/* Paid Pill */}
        <div className="h-[30px] rounded-full border border-[#22B573] text-[#22B573] px-3.5 flex items-center gap-1.5 text-xs font-bold bg-emerald-50/20 shadow-2xs">
          <CreditCard className="w-3.5 h-3.5" />
          <span>Paid: {totalPaid.toLocaleString()}</span>
        </div>

        {/* Remaining / Refund Due Pill */}
        {refundDue > 0 ? (
          <div className="h-[30px] rounded-full bg-rose-600 text-white px-3.5 flex items-center gap-1 text-xs font-bold shadow-2xs" title="Customer overpaid, refund required">
            <span>Refund Due: {refundDue.toLocaleString()} Tk</span>
          </div>
        ) : (
          <div className="h-[30px] rounded-full bg-[#4D4D4D] text-white px-3.5 flex items-center text-xs font-bold shadow-2xs">
            <span>Remain: {remainingDue.toLocaleString()}</span>
          </div>
        )}
      </div>

      {/* Add Payment Modal */}
      <AddPaymentModal
        isOpen={showAddPaymentModal}
        onClose={() => setShowAddPaymentModal(false)}
        onAddPayment={onAddPayment}
        remainingAmount={remainingDue}
      />
    </div>
  );
}
