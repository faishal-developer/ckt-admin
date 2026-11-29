"use client";

import React, { useEffect, useState } from "react";
import { X } from "lucide-react";
import { MediaCenterModal } from "@/components/products/add-product/MediaCenterModal";
import { PAYMENT_PROVIDER_PRESETS } from "./paymentWalletPresets";
import { ManualPaymentConfigFormCard } from "./ManualPaymentConfigFormCard";
import {
  PaymentCategoryType,
  PaymentProviderKey,
  PaymentWalletAccount,
} from "./types";

interface AddEditPaymentAccountModalProps {
  isOpen: boolean;
  editingAccount: PaymentWalletAccount | null;
  onClose: () => void;
  onSaved: () => Promise<void>;
}

export const AddEditPaymentAccountModal: React.FC<AddEditPaymentAccountModalProps> = ({
  isOpen,
  editingAccount,
  onClose,
  onSaved,
}) => {
  const [categoryType, setCategoryType] = useState<PaymentCategoryType>("WALLET");
  const [providerKey, setProviderKey] = useState<PaymentProviderKey>("bkash");
  const [name, setName] = useState("bKash");
  const [accountType, setAccountType] = useState("Personal");
  const [accountNumber, setAccountNumber] = useState("");
  const [accountHolderInfo, setAccountHolderInfo] = useState("");
  const [description, setDescription] = useState("");
  const [instructions, setInstructions] = useState("");
  const [logoUrl, setLogoUrl] = useState<string | null>(null);
  const [requiresTrxId, setRequiresTrxId] = useState(true);
  const [requiresSenderNumber, setRequiresSenderNumber] = useState(true);
  const [minAmount, setMinAmount] = useState<string>("50");
  const [maxAmount, setMaxAmount] = useState<string>("50000");
  const [serialNumber, setSerialNumber] = useState<number>(1);
  const [isActive, setIsActive] = useState(true);
  const [showOnClient, setShowOnClient] = useState(true);

  const [isMediaOpen, setIsMediaOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setErrorMsg(null);
    if (editingAccount) {
      setCategoryType(editingAccount.categoryType);
      setProviderKey(editingAccount.providerKey);
      setName(editingAccount.name);
      setAccountType(editingAccount.accountType);
      setAccountNumber(editingAccount.accountNumber);
      setAccountHolderInfo(editingAccount.accountHolderInfo ?? "");
      setDescription(editingAccount.description ?? "");
      setInstructions(editingAccount.instructions ?? "");
      setLogoUrl(editingAccount.logoUrl);
      setRequiresTrxId(editingAccount.requiresTrxId);
      setRequiresSenderNumber(editingAccount.requiresSenderNumber);
      setMinAmount(editingAccount.minAmount !== null ? String(editingAccount.minAmount) : "");
      setMaxAmount(editingAccount.maxAmount !== null ? String(editingAccount.maxAmount) : "");
      setSerialNumber(editingAccount.serialNumber);
      setIsActive(editingAccount.isActive);
      setShowOnClient(editingAccount.showOnClient);
    } else {
      const p = PAYMENT_PROVIDER_PRESETS[0];
      setCategoryType(p.categoryType);
      setProviderKey(p.key);
      setName(p.label);
      setAccountType(p.defaultAccountType);
      setAccountNumber("");
      setAccountHolderInfo("");
      setDescription(p.defaultDescription);
      setInstructions(p.defaultInstructions);
      setLogoUrl(null);
      setRequiresTrxId(p.requiresProof);
      setRequiresSenderNumber(p.requiresProof);
      setMinAmount("50");
      setMaxAmount("50000");
      setSerialNumber(1);
      setIsActive(true);
      setShowOnClient(true);
    }
  }, [isOpen, editingAccount]);

  if (!isOpen) return null;

  const handleProviderChange = (nextKey: PaymentProviderKey) => {
    setProviderKey(nextKey);
    const p = PAYMENT_PROVIDER_PRESETS.find((x) => x.key === nextKey);
    if (p && !editingAccount) {
      setCategoryType(p.categoryType);
      setName(p.label);
      setAccountType(p.defaultAccountType);
      setDescription(p.defaultDescription);
      setInstructions(p.defaultInstructions);
      setRequiresTrxId(p.requiresProof);
      setRequiresSenderNumber(p.requiresProof);
      if (nextKey === "cash") setAccountNumber("Pay on Delivery");
    }
  };

  const handleFieldChange = (field: string, value: string | number | boolean) => {
    if (field === "accountNumber") setAccountNumber(String(value));
    if (field === "accountType") setAccountType(String(value));
    if (field === "name") setName(String(value));
    if (field === "accountHolderInfo") setAccountHolderInfo(String(value));
    if (field === "description") setDescription(String(value));
    if (field === "instructions") setInstructions(String(value));
    if (field === "minAmount") setMinAmount(String(value));
    if (field === "maxAmount") setMaxAmount(String(value));
    if (field === "serialNumber") setSerialNumber(Number(value));
    if (field === "requiresTrxId") setRequiresTrxId(Boolean(value));
    if (field === "requiresSenderNumber") setRequiresSenderNumber(Boolean(value));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !description.trim()) {
      setErrorMsg("Payment System Name and Description are required.");
      return;
    }
    if (categoryType === "WALLET" && !/^01\d{9}$/.test(accountNumber.replace(/[-\s]/g, ""))) {
      setErrorMsg("Please enter a valid 11-digit mobile wallet number (e.g. 017XXXXXXXX).");
      return;
    }
    if (categoryType === "BANK" && !accountNumber.trim()) {
      setErrorMsg("Bank Account Number is required.");
      return;
    }

    setSaving(true);
    setErrorMsg(null);
    try {
      const payload = {
        categoryType,
        providerKey,
        name: name.trim(),
        accountType: accountType.trim() || "Personal",
        accountNumber: accountNumber.trim() || "Pay on Delivery",
        accountHolderInfo: accountHolderInfo.trim() || null,
        description: description.trim(),
        instructions: instructions.trim() || null,
        logoUrl,
        requiresTrxId,
        requiresSenderNumber,
        minAmount: minAmount ? Number(minAmount) : null,
        maxAmount: maxAmount ? Number(maxAmount) : null,
        serialNumber: Math.max(1, Number(serialNumber) || 1),
        isActive,
        showOnClient,
      };
      const url = editingAccount
        ? `/api/admin/project-builder/payment-wallet/${editingAccount.id}`
        : "/api/admin/project-builder/payment-wallet";
      const res = await fetch(url, {
        method: editingAccount ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const d = await res.json();
        throw new Error(d.error || "Failed to save payment option");
      }
      await onSaved();
      onClose();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Save failed");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/50 backdrop-blur-xs">
      <form
        onSubmit={handleSubmit}
        className="bg-white w-full max-w-[908px] rounded-[5px] border-[0.5px] border-[#9CA3AF] shadow-2xl flex flex-col max-h-[92vh] overflow-hidden"
      >
        {/* Top Header */}
        <div className="relative px-6 pt-5 pb-3 border-b border-[#E2E8F0] flex flex-col items-center gap-2">
          <div className="w-full max-w-[366px] h-[50px] rounded-[25px] bg-[#1877F2] text-white flex items-center justify-center text-base font-bold">
            {editingAccount ? "Edit Payment Option" : "+ Add Payment Option"}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="absolute right-4 top-4 p-1.5 rounded-full hover:bg-black/5 text-[#4D4D4D] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="w-full flex flex-wrap items-center justify-between gap-3 pt-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm font-bold text-[#4D4D4D]">Manual Payment Config</span>
              <span className="px-2 py-0.5 rounded-full bg-[#E2EDF4] text-[#1877F2] text-[10px] font-bold">
                Mode: Manual Payment
              </span>
              <span className="px-2 py-0.5 rounded-full bg-[#25D366]/10 text-[#25D366] text-[10px] font-bold">
                Future Gateway Ready
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-[#4D4D4D]">Status:</span>
                <button
                  type="button"
                  onClick={() => setIsActive((v) => !v)}
                  className="relative w-[99px] h-[39px] rounded-full bg-white border border-[#4D4D4D] flex items-center px-1 cursor-pointer"
                >
                  <span
                    className={`w-[30px] h-[30px] rounded-full transition-transform ${
                      isActive ? "translate-x-[59px] bg-[#25D366]" : "translate-x-0 bg-[#FF3300]"
                    }`}
                  />
                  <span
                    className={`absolute text-[11px] font-bold pointer-events-none ${
                      isActive ? "left-3 text-[#25D366]" : "right-3 text-[#FF3300]"
                    }`}
                  >
                    {isActive ? "ON" : "OFF"}
                  </span>
                </button>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-[#4D4D4D]">Front View:</span>
                <button
                  type="button"
                  onClick={() => setShowOnClient((v) => !v)}
                  className="relative w-[99px] h-[39px] rounded-full bg-white border border-[#4D4D4D] flex items-center px-1 cursor-pointer"
                >
                  <span
                    className={`w-[30px] h-[30px] rounded-full transition-transform ${
                      showOnClient ? "translate-x-[59px] bg-[#25D366]" : "translate-x-0 bg-[#FF3300]"
                    }`}
                  />
                  <span
                    className={`absolute text-[11px] font-bold pointer-events-none ${
                      showOnClient ? "left-2.5 text-[#25D366]" : "right-2.5 text-[#FF3300]"
                    }`}
                  >
                    {showOnClient ? "Show" : "Hide"}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {errorMsg && (
          <div className="mx-6 mt-3 px-3 py-2 rounded bg-[#FF3300]/10 border border-[#FF3300] text-xs font-semibold text-[#FF3300]">
            {errorMsg}
          </div>
        )}

        <div className="flex-1 overflow-y-auto p-6">
          <ManualPaymentConfigFormCard
            providerKey={providerKey}
            accountNumber={accountNumber}
            accountType={accountType}
            logoUrl={logoUrl}
            name={name}
            accountHolderInfo={accountHolderInfo}
            description={description}
            instructions={instructions}
            minAmount={minAmount}
            maxAmount={maxAmount}
            serialNumber={serialNumber}
            requiresTrxId={requiresTrxId}
            requiresSenderNumber={requiresSenderNumber}
            onProviderChange={handleProviderChange}
            onFieldChange={handleFieldChange}
            onOpenMedia={() => setIsMediaOpen(true)}
          />
        </div>

        <div className="px-6 py-4 border-t border-[#E2E8F0] bg-white flex items-center justify-center gap-4">
          <button
            type="submit"
            disabled={saving}
            className="w-[227px] h-[57px] rounded-[10px] bg-[#1877F2] hover:bg-[#1565D8] text-white text-base font-bold cursor-pointer disabled:opacity-50"
          >
            {saving ? "Saving..." : editingAccount ? "Save" : "Create"}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="w-[153px] h-[57px] rounded-[10px] bg-[#E5E5E5] hover:bg-[#D4D4D4] text-[#4D4D4D] text-base font-bold cursor-pointer"
          >
            Cancel
          </button>
        </div>

        <MediaCenterModal
          isOpen={isMediaOpen}
          onClose={() => setIsMediaOpen(false)}
          filterType="image"
          onSelectMedia={(asset) => {
            setLogoUrl(asset.url);
            setIsMediaOpen(false);
          }}
        />
      </form>
    </div>
  );
};
