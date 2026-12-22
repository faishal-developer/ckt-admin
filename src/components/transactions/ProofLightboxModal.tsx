"use client";

import React, { useState } from "react";
import { X, ZoomIn, ZoomOut, RotateCw } from "lucide-react";
import { TransactionRecord } from "./types";

interface ProofLightboxModalProps {
  transaction: TransactionRecord | null;
  onClose: () => void;
}

export const ProofLightboxModal: React.FC<ProofLightboxModalProps> = ({
  transaction,
  onClose,
}) => {
  const [zoom, setZoom] = useState<number>(1);
  const [rotation, setRotation] = useState<number>(0);

  if (!transaction) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="relative w-full max-w-2xl bg-white rounded-lg shadow-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <div className="px-5 py-3.5 bg-[#F8FAFC] border-b border-gray-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-[#0C3B79]">
              Payment Proof: {transaction.trxId}
            </span>
            <span className="text-xs px-2 py-0.5 rounded-full bg-[#DBE5FF] text-[#0059FF] font-semibold">
              {transaction.method}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.5, z - 0.25))}
              className="p-1.5 rounded hover:bg-gray-200 text-gray-600"
              title="Zoom out"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(2.5, z + 0.25))}
              className="p-1.5 rounded hover:bg-gray-200 text-gray-600"
              title="Zoom in"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setRotation((r) => (r + 90) % 360)}
              className="p-1.5 rounded hover:bg-gray-200 text-gray-600"
              title="Rotate"
            >
              <RotateCw className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-gray-200 text-gray-500 transition-colors ml-2"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Image Canvas */}
        <div className="relative w-full h-[400px] bg-[#1E293B] flex items-center justify-center overflow-hidden p-4">
          <div
            className="transition-transform duration-200 ease-out flex items-center justify-center"
            style={{
              transform: `scale(${zoom}) rotate(${rotation}deg)`,
            }}
          >
            {/* If screenshotUrl exists, render styled receipt card simulation */}
            <div className="bg-white rounded-md p-4 text-[#000000] w-[320px] shadow-2xl border border-slate-200 font-mono text-xs space-y-2">
              <div className="text-center pb-2 border-b border-gray-200">
                <p className="font-bold text-sm text-[#E2136E] uppercase tracking-wider">
                  {transaction.method} Receipt
                </p>
                <p className="text-[10px] text-gray-500">Transaction Successful</p>
              </div>
              <div className="space-y-1 text-[11px]">
                <p><span className="text-gray-500">TrxID:</span> <strong>{transaction.trxId}</strong></p>
                <p><span className="text-gray-500">Amount:</span> <strong className="text-[#1877F2]">৳{transaction.claimedAmount}</strong></p>
                <p><span className="text-gray-500">Recipient:</span> {transaction.receivingAccount}</p>
                <p><span className="text-gray-500">Sender:</span> {transaction.customerPhone}</p>
                <p><span className="text-gray-500">Time:</span> {transaction.time} {transaction.date}</p>
                <p><span className="text-gray-500">Order Ref:</span> {transaction.orderId}</p>
              </div>
              <div className="pt-2 border-t border-dashed border-slate-200 text-center text-[10px] text-gray-400">
                Verified against business MFS statement
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-5 py-2.5 bg-[#F8FAFC] border-t border-gray-200 flex items-center justify-between text-xs text-gray-600">
          <div>
            Sender: <strong className="text-[#000000]">{transaction.customerName}</strong> ({transaction.customerPhone})
          </div>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 rounded bg-white border border-slate-200 font-semibold text-gray-700 hover:bg-gray-50"
          >
            Close Viewer
          </button>
        </div>
      </div>
    </div>
  );
};
