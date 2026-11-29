"use client";

import React, { useCallback, useEffect, useState } from "react";
import { CheckCircle2, Download, Plus, Search } from "lucide-react";
import {
  PaymentWalletAccount,
  PaymentWalletTransaction,
  WalletTransactionStatus,
} from "./types";
import { PaymentWalletTable } from "./PaymentWalletTable";
import { PaymentTransactionsTab } from "./PaymentTransactionsTab";
import { AddEditPaymentAccountModal } from "./AddEditPaymentAccountModal";

type ActiveTab = "all" | "wallet" | "transaction" | "cash";

export const PaymentWalletPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<ActiveTab>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [sortBy, setSortBy] = useState<"sn" | "status" | "name" | "recent">("sn");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const [accounts, setAccounts] = useState<PaymentWalletAccount[]>([]);
  const [transactions, setTransactions] = useState<PaymentWalletTransaction[]>([]);
  const [pendingCount, setPendingCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState<string | null>(null);

  const [modalState, setModalState] = useState<{
    isOpen: boolean;
    editing: PaymentWalletAccount | null;
  }>({ isOpen: false, editing: null });

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(searchQuery), 300);
    return () => clearTimeout(t);
  }, [searchQuery]);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const trxRes = await fetch(
        `/api/admin/project-builder/payment-transactions?search=${encodeURIComponent(debouncedSearch)}`
      );
      if (trxRes.ok) {
        const trxData = await trxRes.json();
        setTransactions(trxData.items ?? []);
        setPendingCount(trxData.pendingCount ?? 0);
      }

      if (activeTab !== "transaction") {
        const qs = new URLSearchParams({
          tab: activeTab,
          search: debouncedSearch,
          sort: sortBy,
        });
        const accRes = await fetch(`/api/admin/project-builder/payment-wallet?${qs}`);
        if (accRes.ok) {
          const accData = await accRes.json();
          setAccounts(accData.items ?? []);
        }
      }
    } finally {
      setLoading(false);
    }
  }, [activeTab, debouncedSearch, sortBy]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleToggleStatus = async (acc: PaymentWalletAccount) => {
    const next = !acc.isActive;
    setAccounts((prev) => prev.map((a) => (a.id === acc.id ? { ...a, isActive: next } : a)));
    await fetch(`/api/admin/project-builder/payment-wallet/${acc.id}/visibility`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isActive: next }),
    });
  };

  const handleToggleFrontView = async (acc: PaymentWalletAccount) => {
    const next = !acc.showOnClient;
    setAccounts((prev) => prev.map((a) => (a.id === acc.id ? { ...a, showOnClient: next } : a)));
    await fetch(`/api/admin/project-builder/payment-wallet/${acc.id}/visibility`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ showOnClient: next }),
    });
    showToast(`${acc.name} Front View ${next ? "enabled" : "hidden"} on storefront.`);
  };

  const handleCommitSn = async (acc: PaymentWalletAccount, nextSn: number) => {
    await fetch(`/api/admin/project-builder/payment-wallet/${acc.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ serialNumber: nextSn }),
    });
    fetchData();
  };

  const handleBulkAction = async (action: "activate" | "deactivate" | "delete") => {
    if (selectedIds.length === 0) return;
    if (action === "delete" && !window.confirm(`Delete ${selectedIds.length} selected account(s)?`)) {
      return;
    }
    await fetch("/api/admin/project-builder/payment-wallet/bulk-action", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ids: selectedIds, action }),
    });
    setSelectedIds([]);
    fetchData();
    showToast(`Bulk ${action} completed.`);
  };

  const handleDuplicate = async (acc: PaymentWalletAccount) => {
    await fetch("/api/admin/project-builder/payment-wallet", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        categoryType: acc.categoryType,
        providerKey: acc.providerKey,
        name: `${acc.name} (2)`,
        accountType: acc.accountType,
        accountNumber: acc.accountNumber,
        accountHolderInfo: acc.accountHolderInfo,
        logoUrl: acc.logoUrl,
        qrCodeUrl: acc.qrCodeUrl,
        instructions: acc.instructions,
        minAmount: acc.minAmount,
        maxAmount: acc.maxAmount,
        advancePercent: acc.advancePercent,
        isActive: false,
      }),
    });
    fetchData();
    showToast("Payment account duplicated.");
  };

  const handleDelete = async (acc: PaymentWalletAccount) => {
    if (!window.confirm(`Delete "${acc.name} (${acc.accountNumber})"?`)) return;
    await fetch(`/api/admin/project-builder/payment-wallet/${acc.id}`, { method: "DELETE" });
    fetchData();
  };

  const handleVerifyTransaction = async (trxId: string, status: WalletTransactionStatus) => {
    await fetch(`/api/admin/project-builder/payment-transactions/${trxId}/verify`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    fetchData();
    showToast(`Transaction marked as ${status}.`);
  };

  const tabs: Array<{ key: ActiveTab; label: string; badge?: number }> = [
    { key: "all", label: "Payment Option" },
    { key: "wallet", label: "Wallet" },
    { key: "transaction", label: "Transaction", badge: pendingCount },
    { key: "cash", label: "Cash" },
  ];

  return (
    <div className="w-full max-w-[1342px] mx-auto px-3 sm:px-5 py-4 flex flex-col gap-3.5">
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 bg-[#1877F2] text-white px-4 py-2.5 rounded-[5px] shadow-lg text-xs font-bold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          <span>{toast}</span>
        </div>
      )}

      {/* Top Header Bar */}
      <div className="w-full min-h-[60px] bg-white rounded-[5px] shadow-[0_0_2px_rgba(0,0,0,0.2)] px-4 py-2.5 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-lg font-extrabold text-[#1877F2]">Payment Wallet</h1>
        <button
          type="button"
          onClick={() => setModalState({ isOpen: true, editing: null })}
          className="w-full sm:w-[300px] h-[40px] rounded-[5px] bg-[#F1F4F7] border-[0.5px] border-[#9CA3AF] hover:border-[#1877F2] text-xs font-bold text-[#1877F2] flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add new</span>
        </button>
      </div>

      {/* Search, Sort, Export & 4 Pill Filter Tabs Card */}
      <div className="w-full bg-white border border-[#9CA3AF] rounded-[5px] p-3 flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="relative w-full max-w-[660px]">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search By Name, Number, ID, Keyword"
              className="w-full h-[40px] rounded-full bg-[#F9FAFB] border border-[#9CA3AF] pl-4 pr-10 text-xs text-[#4D4D4D] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#1877F2]"
            />
            <Search className="w-4 h-4 text-[#4D4D4D] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {activeTab !== "transaction" && (
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                className="w-[220px] sm:w-[250px] h-[40px] px-4 rounded-full bg-[#F9FAFB] border border-[#9CA3AF] text-xs font-semibold text-[#4D4D4D] focus:outline-none"
              >
                <option value="sn">Sort By: Sort Order (S.N)</option>
                <option value="status">Sort By: Active First</option>
                <option value="name">Sort By: Name (A–Z)</option>
                <option value="recent">Sort By: Recently Updated</option>
              </select>
            )}

            <button
              type="button"
              onClick={() =>
                window.open(
                  `/api/admin/project-builder/payment-wallet/export?tab=${activeTab}&search=${encodeURIComponent(debouncedSearch)}&sort=${sortBy}`,
                  "_blank"
                )
              }
              className="w-[110px] h-[40px] rounded-full bg-[#F9FAFB] border border-[#9CA3AF] hover:border-[#1877F2] text-xs font-semibold text-[#4D4D4D] flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>Export</span>
              <Download className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Contextual Bulk Action Bar */}
        {selectedIds.length > 0 && activeTab !== "transaction" && (
          <div className="flex flex-wrap items-center gap-2 px-2">
            <span className="px-3 py-1 rounded-full bg-[#E2EDF4] text-xs font-bold text-[#1877F2]">
              {selectedIds.length} Selected
            </span>
            <button
              type="button"
              onClick={() => handleBulkAction("activate")}
              className="h-[32px] px-3 rounded-full bg-[#25D366]/10 border border-[#25D366] text-xs font-bold text-[#25D366] cursor-pointer"
            >
              Bulk Activate
            </button>
            <button
              type="button"
              onClick={() => handleBulkAction("deactivate")}
              className="h-[32px] px-3 rounded-full bg-[#F59E0B]/10 border border-[#F59E0B] text-xs font-bold text-[#F59E0B] cursor-pointer"
            >
              Bulk Deactivate
            </button>
            <button
              type="button"
              onClick={() => handleBulkAction("delete")}
              className="h-[32px] px-3 rounded-full bg-[#FF3300]/10 border border-[#FF3300] text-xs font-bold text-[#FF3300] cursor-pointer"
            >
              Bulk Delete
            </button>
          </div>
        )}

        {/* 4 Pill Filter Tabs */}
        <div className="w-full min-h-[70px] bg-[#F9FAFB] rounded-[5px] px-3 py-2.5 flex flex-wrap items-center gap-3">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => {
                  setActiveTab(tab.key);
                  setSelectedIds([]);
                }}
                className={`w-[200px] h-[45px] rounded-full text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-2 ${
                  isActive
                    ? "bg-[#1877F2] text-white shadow-xs"
                    : "bg-white border border-[#9CA3AF] text-[#4D4D4D] hover:border-[#1877F2]"
                }`}
              >
                <span>{tab.label}</span>
                {typeof tab.badge === "number" && tab.badge > 0 && (
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-extrabold ${
                      isActive ? "bg-white text-[#1877F2]" : "bg-[#FF3300] text-white"
                    }`}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {activeTab === "transaction" ? (
        <PaymentTransactionsTab
          transactions={transactions}
          loading={loading}
          onVerify={handleVerifyTransaction}
        />
      ) : (
        <PaymentWalletTable
          accounts={accounts}
          selectedIds={selectedIds}
          loading={loading}
          onToggleSelect={(id) =>
            setSelectedIds((prev) =>
              prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
            )
          }
          onToggleSelectAll={() => {
            const allSelected = accounts.length > 0 && accounts.every((a) => selectedIds.includes(a.id));
            setSelectedIds(allSelected ? [] : accounts.map((a) => a.id));
          }}
          onToggleStatus={handleToggleStatus}
          onToggleFrontView={handleToggleFrontView}
          onCommitSn={handleCommitSn}
          onCopyAccount={(acc) => {
            const text = `${acc.name} (${acc.accountType}): ${acc.accountNumber}`;
            navigator.clipboard?.writeText(text).catch(() => {});
            showToast(`Copied: ${text}`);
          }}
          onEdit={(acc) => setModalState({ isOpen: true, editing: acc })}
          onDuplicate={handleDuplicate}
          onViewTransactions={(acc) => {
            setSearchQuery(acc.accountNumber);
            setActiveTab("transaction");
          }}
          onDelete={handleDelete}
        />
      )}

      <AddEditPaymentAccountModal
        isOpen={modalState.isOpen}
        editingAccount={modalState.editing}
        onClose={() => setModalState({ isOpen: false, editing: null })}
        onSaved={fetchData}
      />
    </div>
  );
};
