"use client";

import React, { useState } from "react";
import {
  X,
  AlertTriangle,
  CheckCircle,
  XCircle,
  FileText,
  RotateCw,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { TransactionRecord, VerificationStatus } from "./types";

interface TransactionAuditModalProps {
  transaction: TransactionRecord | null;
  allVerifiedTrxIds: string[];
  isOpen: boolean;
  onClose: () => void;
  onSaveAudit: (
    id: string,
    updatedData: {
      trxId: string;
      verifiedAmount: number;
      adminNote: string;
      verificationStatus: VerificationStatus;
    }
  ) => void;
}

interface AuditModalFormProps {
  transaction: TransactionRecord;
  allVerifiedTrxIds: string[];
  onClose: () => void;
  onSaveAudit: TransactionAuditModalProps["onSaveAudit"];
}

const AuditModalForm: React.FC<AuditModalFormProps> = ({
  transaction,
  allVerifiedTrxIds,
  onClose,
  onSaveAudit,
}) => {
  const [editableTrxId, setEditableTrxId] = useState(transaction.trxId);
  const [verifiedAmount, setVerifiedAmount] = useState<number>(
    transaction.verifiedAmount ?? transaction.claimedAmount
  );
  const [adminNote, setAdminNote] = useState(transaction.adminNote || "");
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);

  const isDuplicateId =
    editableTrxId.trim() !== "" &&
    allVerifiedTrxIds.filter(
      (id) => id.toLowerCase() === editableTrxId.trim().toLowerCase()
    ).length > (transaction.verificationStatus === "verified" ? 1 : 0);

  const remainingDue = Math.max(
    0,
    transaction.orderTotal - transaction.previouslyPaid - (verifiedAmount || 0)
  );

  const handleConfirmVerified = () => {
    onSaveAudit(transaction.id, {
      trxId: editableTrxId.trim(),
      verifiedAmount,
      adminNote,
      verificationStatus: "verified",
    });
    onClose();
  };

  const handleMarkFalse = () => {
    onSaveAudit(transaction.id, {
      trxId: editableTrxId.trim(),
      verifiedAmount: 0,
      adminNote: adminNote || "Flagged as False / Invalid by Admin",
      verificationStatus: "false",
    });
    onClose();
  };

  return (
    <div className="w-full max-w-4xl bg-white rounded-lg shadow-2xl border border-gray-200 overflow-hidden flex flex-col max-h-[92vh]">
      {/* Modal Top Header */}
      <div className="px-5 py-3.5 bg-[#F8FAFC] border-b border-gray-200 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          <FileText className="w-4 h-4 text-[#1877F2]" />
          <h3 className="text-sm font-bold text-[#0C3B79]">
            Transaction Audit & Manual Verification — {transaction.trxId}
          </h3>
          <span
            className={`text-xs px-2.5 py-0.5 rounded-full font-semibold uppercase ${
              transaction.verificationStatus === "verified"
                ? "bg-[#E8FFEA] text-[#25D366]"
                : transaction.verificationStatus === "false"
                ? "bg-[#FFEAE8] text-[#FF3300]"
                : "bg-[#F1F4F7] text-[#4D4D4D]"
            }`}
          >
            {transaction.verificationStatus}
          </span>
        </div>
        <button onClick={onClose} className="p-1.5 rounded-full text-gray-500 hover:bg-gray-200">
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Modal Body: Two-Panel Grid */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Left Panel: Payment Proof Viewer */}
        <div className="flex flex-col space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#0C3B79] uppercase tracking-wider">
              Payment Proof Receipt
            </span>
            <div className="flex items-center gap-1.5">
              <button type="button" onClick={() => setZoom((z) => Math.max(0.6, z - 0.2))} className="p-1 rounded bg-gray-100 hover:bg-gray-200 text-gray-600" title="Zoom Out">
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <button type="button" onClick={() => setZoom((z) => Math.min(2.0, z + 0.2))} className="p-1 rounded bg-gray-100 hover:bg-gray-200 text-gray-600" title="Zoom In">
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
              <button type="button" onClick={() => setRotation((r) => (r + 90) % 360)} className="p-1 rounded bg-gray-100 hover:bg-gray-200 text-gray-600" title="Rotate">
                <RotateCw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="relative w-full h-[320px] rounded-[5px] bg-[#0F172A] border border-slate-200 flex items-center justify-center overflow-hidden p-4">
            <div className="transition-transform duration-150 flex items-center justify-center" style={{ transform: `scale(${zoom}) rotate(${rotation}deg)` }}>
              <div className="bg-white rounded p-4 font-mono text-xs w-[260px] text-black shadow-lg space-y-2 border border-gray-200">
                <div className="text-center border-b pb-1">
                  <span className="font-bold text-[#E2136E]">{transaction.method.toUpperCase()} STATEMENT</span>
                  <p className="text-[9px] text-gray-500">MFS Transaction Receipt</p>
                </div>
                <div className="text-[10px] space-y-0.5">
                  <p>TrxID: <strong>{editableTrxId}</strong></p>
                  <p>Amount: <strong>৳{transaction.claimedAmount}</strong></p>
                  <p>Receiver: {transaction.receivingAccount}</p>
                  <p>Sender: {transaction.customerPhone}</p>
                  <p>Date: {transaction.date} {transaction.time}</p>
                </div>
                <div className="text-[9px] text-center text-gray-400 pt-1 border-t">Uploaded by {transaction.customerName}</div>
              </div>
            </div>
          </div>
          <p className="text-[11px] text-[#64748B]">Tip: Cross-verify TrxID and amount against incoming MFS statements.</p>
        </div>

        {/* Right Panel: Verification Controls */}
        <div className="space-y-3.5 text-xs text-[#4D4D4D]">
          {/* Linked Order Card */}
          <div className="bg-[#F9FAFB] p-3 rounded-[5px] border border-gray-200 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="font-bold text-[#0C3B79] text-sm">Linked Order: {transaction.orderId}</span>
              <span className="text-[11px] font-semibold text-[#1877F2]">Status: {transaction.orderStatus}</span>
            </div>
            <div className="grid grid-cols-3 gap-2 pt-1 border-t border-gray-200 text-center">
              <div><span className="text-[10px] text-gray-500 block">Total</span><strong className="text-xs text-[#000000]">৳{transaction.orderTotal}</strong></div>
              <div><span className="text-[10px] text-gray-500 block">Paid</span><strong className="text-xs text-[#25D366]">৳{transaction.previouslyPaid}</strong></div>
              <div><span className="text-[10px] text-gray-500 block">Due</span><strong className="text-xs text-[#FF3300]">৳{remainingDue}</strong></div>
            </div>
          </div>

          {/* Receiving Merchant Account */}
          <div>
            <label className="block text-[11px] font-semibold text-[#4D4D4D] mb-1">Receiving Merchant Account</label>
            <input type="text" readOnly value={transaction.receivingAccount} className="w-full h-8 px-3 rounded bg-[#F1F4F7] border border-slate-200 text-xs text-[#4D4D4D] cursor-not-allowed" />
          </div>

          {/* Editable TrxID */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-[11px] font-semibold text-[#4D4D4D]">Mobile Banking Transaction ID (TrxID)</label>
              {isDuplicateId && (
                <span className="flex items-center gap-1 text-[10px] font-bold text-[#FF3300] bg-[#FFEAE8] px-2 py-0.5 rounded-full animate-pulse">
                  <AlertTriangle className="w-3 h-3" /> Duplicate TrxID Found
                </span>
              )}
            </div>
            <input type="text" value={editableTrxId} onChange={(e) => setEditableTrxId(e.target.value)} className={`w-full h-8 px-3 rounded border text-xs font-mono font-bold ${isDuplicateId ? "border-[#FF3300] bg-[#FFF5F5] text-[#FF3300]" : "border-slate-200 bg-white text-[#4D4D4D]"}`} />
          </div>

          {/* Sender Number & Claimed Amount */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-semibold text-[#4D4D4D] mb-1">Sender Number</label>
              <input type="text" readOnly value={transaction.customerPhone} className="w-full h-8 px-3 rounded bg-[#F1F4F7] border border-slate-200 text-xs text-[#1877F2] font-semibold cursor-not-allowed" />
            </div>
            <div>
              <label className="block text-[11px] font-semibold text-[#4D4D4D] mb-1">Verified Amount (Tk)</label>
              <input type="number" min={0} value={verifiedAmount} onChange={(e) => setVerifiedAmount(parseFloat(e.target.value) || 0)} className="w-full h-8 px-3 rounded border border-slate-200 bg-white text-xs font-bold text-[#000000]" />
            </div>
          </div>

          {/* Admin Verification Note */}
          <div>
            <label className="block text-[11px] font-semibold text-[#4D4D4D] mb-1">Admin Audit Note (Internal Remarks)</label>
            <textarea rows={2} value={adminNote} onChange={(e) => setAdminNote(e.target.value)} placeholder="e.g., Verified via bKash merchant app statement. Or: Invalid TrxID." className="w-full p-2 rounded border border-slate-200 text-xs text-[#4D4D4D] focus:ring-1 focus:ring-[#1877F2] focus:outline-none" />
          </div>
        </div>
      </div>

      {/* Modal Footer Actions */}
      <div className="px-5 py-3.5 bg-[#F8FAFC] border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
        <button type="button" onClick={handleMarkFalse} className="w-full sm:w-auto px-4 py-2 rounded border border-[#FF3300] text-[#FF3300] hover:bg-[#FFEAE8] text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer">
          <XCircle className="w-4 h-4" />
          <span>Mark as False</span>
        </button>
        <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
          <button type="button" onClick={onClose} className="px-4 py-2 rounded border border-slate-200 text-gray-700 hover:bg-gray-100 text-xs font-semibold cursor-pointer">
            Cancel
          </button>
          <button type="button" onClick={handleConfirmVerified} className="px-5 py-2 rounded bg-[#22B573] hover:bg-[#1fa066] text-white text-xs font-bold flex items-center gap-1.5 shadow-xs transition-colors cursor-pointer">
            <CheckCircle className="w-4 h-4" />
            <span>Confirm & Verify Payment</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export const TransactionAuditModal: React.FC<TransactionAuditModalProps> = ({
  transaction,
  allVerifiedTrxIds,
  isOpen,
  onClose,
  onSaveAudit,
}) => {
  if (!isOpen || !transaction) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/50 backdrop-blur-2xs flex items-center justify-center p-3 sm:p-4">
      <AuditModalForm
        key={transaction.id}
        transaction={transaction}
        allVerifiedTrxIds={allVerifiedTrxIds}
        onClose={onClose}
        onSaveAudit={onSaveAudit}
      />
    </div>
  );
};
