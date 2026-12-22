"use client";

import React, { useState, useMemo } from "react";
import {
  TransactionRecord,
  VerificationStatus,
  ChannelTabId,
  SortOption,
} from "./types";
import { INITIAL_TRANSACTIONS } from "./mockData";
import { TransactionHeroBanner } from "./TransactionHeroBanner";
import { TransactionFilterBar } from "./TransactionFilterBar";
import { TransactionTable } from "./TransactionTable";
import { TransactionAuditModal } from "./TransactionAuditModal";
import { ProofLightboxModal } from "./ProofLightboxModal";
import { LogManualPaymentModal } from "./LogManualPaymentModal";
import { BulkActionBar } from "./BulkActionBar";
import { exportTransactionsToCsv } from "./exportUtils";
import { TablePaginationFooter } from "@/components/dashboard/TablePaginationFooter";

export const TransactionManagementContent: React.FC = () => {
  const [transactions, setTransactions] = useState<TransactionRecord[]>(INITIAL_TRANSACTIONS);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [sortBy, setSortBy] = useState<SortOption>("newest");
  const [activeChannel, setActiveChannel] = useState<ChannelTabId>("all");
  const [activeStatus, setActiveStatus] = useState<VerificationStatus | "all">("all");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(10);

  // Modals state
  const [auditModalTx, setAuditModalTx] = useState<TransactionRecord | null>(null);
  const [isAuditModalOpen, setIsAuditModalOpen] = useState<boolean>(false);
  const [proofModalTx, setProofModalTx] = useState<TransactionRecord | null>(null);
  const [isLogManualOpen, setIsLogManualOpen] = useState<boolean>(false);

  // Dynamic duplicate detection across all current records
  const allVerifiedTrxIds = useMemo(() => {
    return transactions.map((t) => t.trxId.toLowerCase().trim());
  }, [transactions]);

  const transactionsWithDuplicates = useMemo(() => {
    const counts: Record<string, number> = {};
    transactions.forEach((t) => {
      const key = t.trxId.toLowerCase().trim();
      counts[key] = (counts[key] || 0) + 1;
    });

    return transactions.map((t) => ({
      ...t,
      isDuplicate: counts[t.trxId.toLowerCase().trim()] > 1,
    }));
  }, [transactions]);

  // Filtered & Sorted Transactions
  const filteredTransactions = useMemo(() => {
    let result = [...transactionsWithDuplicates];

    // Channel filter
    if (activeChannel === "inquiry") {
      result = result.filter((t) => t.isUnmatched || t.orderId === "Unlinked");
    } else if (activeChannel !== "all") {
      result = result.filter(
        (t) => t.method.toLowerCase() === activeChannel.toLowerCase()
      );
    }

    // Status filter (from KPI clicks)
    if (activeStatus !== "all") {
      result = result.filter((t) => t.verificationStatus === activeStatus);
    }

    // Search filter
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase().trim();
      result = result.filter(
        (t) =>
          t.trxId.toLowerCase().includes(term) ||
          t.orderId.toLowerCase().includes(term) ||
          t.customerPhone.includes(term) ||
          t.customerName.toLowerCase().includes(term) ||
          t.receivingAccount.toLowerCase().includes(term)
      );
    }

    // Sorting
    result.sort((a, b) => {
      if (sortBy === "newest") return b.sn - a.sn;
      if (sortBy === "oldest") return a.sn - b.sn;
      if (sortBy === "amount_desc") return b.claimedAmount - a.claimedAmount;
      if (sortBy === "amount_asc") return a.claimedAmount - b.claimedAmount;
      if (sortBy === "unverified_first") {
        if (a.verificationStatus === "unverified" && b.verificationStatus !== "unverified") return -1;
        if (b.verificationStatus === "unverified" && a.verificationStatus !== "unverified") return 1;
        return b.sn - a.sn;
      }
      return 0;
    });

    return result;
  }, [transactionsWithDuplicates, activeChannel, activeStatus, searchTerm, sortBy]);

  // Pagination calculations
  const totalRecords = filteredTransactions.length;
  const totalPages = Math.max(1, Math.ceil(totalRecords / pageSize));
  const safeCurrentPage = Math.min(currentPage, totalPages);

  const paginatedTransactions = useMemo(() => {
    const start = (safeCurrentPage - 1) * pageSize;
    return filteredTransactions.slice(start, start + pageSize);
  }, [filteredTransactions, safeCurrentPage, pageSize]);

  // Handlers for Selection
  const handleToggleSelectAll = () => {
    const visibleIds = paginatedTransactions.map((t) => t.id);
    const allVisibleSelected =
      visibleIds.length > 0 && visibleIds.every((id) => selectedIds.includes(id));

    if (allVisibleSelected) {
      setSelectedIds((prev) => prev.filter((id) => !visibleIds.includes(id)));
    } else {
      setSelectedIds((prev) => Array.from(new Set([...prev, ...visibleIds])));
    }
  };

  const handleToggleSelectOne = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  // Handlers for Status Change
  const handleStatusChange = (id: string, newStatus: VerificationStatus) => {
    setTransactions((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t;
        const now = new Date();
        return {
          ...t,
          verificationStatus: newStatus,
          verifiedAmount: newStatus === "verified" ? t.claimedAmount : 0,
          verifiedAt: newStatus === "verified" ? now.toLocaleString() : undefined,
          verifiedBy: newStatus === "verified" ? "Admin (Manual)" : undefined,
        };
      })
    );
  };

  // Handlers for Audit Modal
  const handleOpenAudit = (transaction: TransactionRecord) => {
    setAuditModalTx(transaction);
    setIsAuditModalOpen(true);
  };

  const handleSaveAudit = (
    id: string,
    updatedData: {
      trxId: string;
      verifiedAmount: number;
      adminNote: string;
      verificationStatus: VerificationStatus;
    }
  ) => {
    setTransactions((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updatedData } : t))
    );
  };

  // Handlers for Lightbox
  const handleOpenProof = (transaction: TransactionRecord) => {
    setProofModalTx(transaction);
  };

  // Handlers for Log Manual Payment
  const handleLogManualSubmit = (newTx: Omit<TransactionRecord, "id" | "sn">) => {
    const newEntry: TransactionRecord = {
      ...newTx,
      id: `tx-${Date.now()}`,
      sn: transactions.length + 1,
    };
    setTransactions((prev) => [newEntry, ...prev]);
  };

  // Handlers for KPI filter clicks
  const handleKpiFilter = (channel?: ChannelTabId, status?: VerificationStatus) => {
    if (channel) {
      setActiveChannel(channel);
      setActiveStatus("all");
    } else if (status) {
      setActiveStatus((prev) => (prev === status ? "all" : status));
    }
    setCurrentPage(1);
  };

  // Bulk Actions
  const handleVerifySelected = () => {
    setTransactions((prev) =>
      prev.map((t) =>
        selectedIds.includes(t.id)
          ? { ...t, verificationStatus: "verified", verifiedAmount: t.claimedAmount }
          : t
      )
    );
    setSelectedIds([]);
  };

  const handleMarkFalseSelected = () => {
    setTransactions((prev) =>
      prev.map((t) =>
        selectedIds.includes(t.id)
          ? { ...t, verificationStatus: "false", verifiedAmount: 0 }
          : t
      )
    );
    setSelectedIds([]);
  };

  return (
    <div className="w-full max-w-[1080px] mx-auto space-y-5 pb-12 font-sans">
      {/* 1. Top Transaction Summary Hero Banner */}
      <TransactionHeroBanner
        onSelectFilter={handleKpiFilter}
        activeChannel={activeChannel}
        activeStatus={activeStatus}
      />

      {/* 2. Search, Filter & Channel Tabs Panel */}
      <TransactionFilterBar
        searchTerm={searchTerm}
        onSearchChange={(term) => {
          setSearchTerm(term);
          setCurrentPage(1);
        }}
        sortBy={sortBy}
        onSortChange={setSortBy}
        activeChannel={activeChannel}
        onChannelChange={(ch) => {
          setActiveChannel(ch);
          setActiveStatus("all");
          setCurrentPage(1);
        }}
        onExport={() => exportTransactionsToCsv(filteredTransactions)}
        onOpenLogManual={() => setIsLogManualOpen(true)}
      />

      {/* 3. Transactions Data Table */}
      <TransactionTable
        transactions={paginatedTransactions}
        selectedIds={selectedIds}
        onToggleSelectAll={handleToggleSelectAll}
        onToggleSelectOne={handleToggleSelectOne}
        onStatusChange={handleStatusChange}
        onOpenAudit={handleOpenAudit}
        onOpenProof={handleOpenProof}
      />

      {/* 3b. Common Pagination Footer */}
      <TablePaginationFooter
        selectedCount={selectedIds.length}
        currentPage={safeCurrentPage}
        totalPages={totalPages}
        pageSize={pageSize}
        totalRecords={totalRecords}
        onPageChange={(page) =>
          setCurrentPage(Math.min(Math.max(1, page), totalPages))
        }
        onPageSizeChange={(size) => {
          setPageSize(size);
          setCurrentPage(1);
        }}
        onExportClick={() => exportTransactionsToCsv(filteredTransactions)}
      />

      {/* 4. Transaction Verification & Audit Modal */}
      <TransactionAuditModal
        transaction={auditModalTx}
        allVerifiedTrxIds={allVerifiedTrxIds}
        isOpen={isAuditModalOpen}
        onClose={() => {
          setIsAuditModalOpen(false);
          setAuditModalTx(null);
        }}
        onSaveAudit={handleSaveAudit}
      />

      {/* 5. Proof Lightbox Modal */}
      <ProofLightboxModal
        transaction={proofModalTx}
        onClose={() => setProofModalTx(null)}
      />

      {/* 6. Log Manual / Orphan Payment Modal */}
      <LogManualPaymentModal
        isOpen={isLogManualOpen}
        onClose={() => setIsLogManualOpen(false)}
        onSubmit={handleLogManualSubmit}
      />

      {/* 7. Floating Bulk Action Bar */}
      <BulkActionBar
        selectedCount={selectedIds.length}
        onVerifySelected={handleVerifySelected}
        onMarkFalseSelected={handleMarkFalseSelected}
        onExportSelected={() => {
          const selectedRecords = transactions.filter((t) =>
            selectedIds.includes(t.id)
          );
          exportTransactionsToCsv(selectedRecords);
        }}
        onClearSelection={() => setSelectedIds([])}
      />
    </div>
  );
};
