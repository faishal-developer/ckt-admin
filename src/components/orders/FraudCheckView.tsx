"use client";

import React, { useState } from "react";
import { Search, ShieldAlert, ShieldCheck } from "lucide-react";
import { CustomerFraudReport } from "./types";
import { SAMPLE_FRAUD_REPORTS } from "./sampleRecords";

export function FraudCheckView() {
  const [phoneInput, setPhoneInput] = useState("01711223344");
  const [activeFraudReport, setActiveFraudReport] = useState<CustomerFraudReport | null>(
    SAMPLE_FRAUD_REPORTS["01711223344"] || null
  );

  const handleFraudLookup = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPhone = phoneInput.trim();
    const report = SAMPLE_FRAUD_REPORTS[cleanPhone] || {
      phone: cleanPhone,
      customerName: "Customer (" + cleanPhone.slice(-4) + ")",
      totalOrders: 14,
      deliveredOrders: 13,
      cancelledOrders: 1,
      returnedOrders: 0,
      deliveryRatioPercentage: 92.8,
      riskLevel: "Low Risk",
      verifiedCourierRecords: 14,
    };
    setActiveFraudReport(report);
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleFraudLookup} className="flex gap-2">
        <input
          type="text"
          value={phoneInput}
          onChange={(e) => setPhoneInput(e.target.value)}
          placeholder="Enter Customer Mobile (e.g. 01711223344)"
          className="flex-1 h-10 px-3.5 rounded-lg border border-[#CBD5E1] text-xs font-medium text-[#0C3B79] focus:outline-none focus:border-[#1877F2]"
        />
        <button
          type="submit"
          className="px-4 h-10 rounded-lg bg-[#0C3B79] text-white text-xs font-bold hover:bg-[#082852] flex items-center gap-1.5 transition-colors"
        >
          <Search className="w-4 h-4" /> Check
        </button>
      </form>

      {activeFraudReport && (
        <div className="border border-[#E2E8F0] rounded-xl p-5 bg-[#F8FAFC] space-y-4">
          <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
            <div>
              <span className="text-sm font-bold text-[#0C3B79]">{activeFraudReport.customerName}</span>
              <span className="text-xs text-[#64748B] block">{activeFraudReport.phone}</span>
            </div>
            <span
              className={`px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 ${
                activeFraudReport.riskLevel === "Low Risk"
                  ? "bg-[#E8FFEA] text-[#22B573]"
                  : "bg-[#FFEAE8] text-[#F15A24]"
              }`}
            >
              {activeFraudReport.riskLevel === "Low Risk" ? (
                <ShieldCheck className="w-3.5 h-3.5" />
              ) : (
                <ShieldAlert className="w-3.5 h-3.5" />
              )}
              {activeFraudReport.riskLevel}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 text-center">
            <div className="p-3 bg-white rounded-lg border border-[#E2E8F0]">
              <span className="text-[10px] font-bold text-[#64748B] uppercase block">Delivery Success</span>
              <span className="text-xl font-black text-[#22B573]">
                {activeFraudReport.deliveryRatioPercentage}%
              </span>
            </div>
            <div className="p-3 bg-white rounded-lg border border-[#E2E8F0]">
              <span className="text-[10px] font-bold text-[#64748B] uppercase block">Total Orders</span>
              <span className="text-xl font-black text-[#0C3B79]">
                {activeFraudReport.totalOrders}
              </span>
            </div>
          </div>

          <div className="text-xs space-y-1.5 text-[#4D4D4D] pt-2">
            <div className="flex justify-between">
              <span>Delivered Shipments:</span>
              <span className="font-bold text-[#22B573]">{activeFraudReport.deliveredOrders}</span>
            </div>
            <div className="flex justify-between">
              <span>Cancelled Orders:</span>
              <span className="font-bold text-[#F15A24]">{activeFraudReport.cancelledOrders}</span>
            </div>
            <div className="flex justify-between">
              <span>Returned Parcels:</span>
              <span className="font-bold text-[#4D4D4D]">{activeFraudReport.returnedOrders}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
