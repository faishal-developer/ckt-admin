import fs from "node:fs";
import path from "node:path";
import {
  PaymentCategoryType,
  PaymentProviderKey,
  PaymentWalletAccount,
  PaymentWalletTransaction,
  WalletTransactionStatus,
} from "@/components/project-builder/types";
import { pbStore } from "./projectBuilderStore";

const WALLET_STORE_FILE = path.join(process.cwd(), ".data", "payment-wallet.json");

function syncWalletFromDisk(): void {
  try {
    if (!fs.existsSync(WALLET_STORE_FILE)) return;
    const raw = fs.readFileSync(WALLET_STORE_FILE, "utf-8");
    const parsed = JSON.parse(raw) as {
      walletAccounts?: PaymentWalletAccount[];
      walletTransactions?: PaymentWalletTransaction[];
    };
    if (Array.isArray(parsed.walletAccounts)) pbStore.walletAccounts = parsed.walletAccounts;
    if (Array.isArray(parsed.walletTransactions)) pbStore.walletTransactions = parsed.walletTransactions;
  } catch {
    // Safe fallback to in-memory seed
  }
}

function persistWalletToDisk(): void {
  try {
    fs.mkdirSync(path.dirname(WALLET_STORE_FILE), { recursive: true });
    fs.writeFileSync(
      WALLET_STORE_FILE,
      JSON.stringify(
        {
          walletAccounts: pbStore.walletAccounts,
          walletTransactions: pbStore.walletTransactions,
        },
        null,
        2
      ),
      "utf-8"
    );
  } catch {
    // Ignore if filesystem is read-only
  }
}

export type WalletTabFilter = "all" | "wallet" | "cash";
export type WalletSortOption = "sn" | "status" | "name" | "recent";

export function getWalletAccounts(params?: {
  tab?: WalletTabFilter;
  search?: string;
  sort?: WalletSortOption;
  providerKey?: string;
  clientVisibleOnly?: boolean;
}): PaymentWalletAccount[] {
  const { tab = "all", search = "", sort = "sn", providerKey = "", clientVisibleOnly = false } = params ?? {};
  syncWalletFromDisk();
  let list = [...pbStore.walletAccounts];

  if (tab === "wallet") {
    list = list.filter((a) => a.categoryType === "WALLET");
  } else if (tab === "cash") {
    list = list.filter((a) => a.categoryType === "CASH");
  }
  if (providerKey) list = list.filter((a) => a.providerKey === providerKey);
  if (clientVisibleOnly) list = list.filter((a) => a.isActive && a.showOnClient);

  if (search.trim()) {
    const q = search.trim().toLowerCase();
    list = list.filter(
      (a) =>
        a.name.toLowerCase().includes(q) ||
        a.accountNumber.toLowerCase().includes(q) ||
        a.id.toLowerCase().includes(q) ||
        (a.accountHolderInfo && a.accountHolderInfo.toLowerCase().includes(q)) ||
        a.accountType.toLowerCase().includes(q)
    );
  }

  if (sort === "sn") list.sort((a, b) => a.serialNumber - b.serialNumber);
  if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));
  if (sort === "status") list.sort((a, b) => Number(b.isActive) - Number(a.isActive));
  if (sort === "recent") list.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));

  return list;
}

export function createWalletAccount(payload: {
  categoryType: PaymentCategoryType;
  providerKey: PaymentProviderKey;
  name: string;
  accountType: string;
  accountNumber: string;
  accountHolderInfo?: string | null;
  description?: string | null;
  logoUrl?: string | null;
  qrCodeUrl?: string | null;
  instructions?: string | null;
  requiresTrxId?: boolean;
  requiresSenderNumber?: boolean;
  minAmount?: number | null;
  maxAmount?: number | null;
  allowedProjectIds?: string[] | null;
  advancePercent?: number;
  serialNumber?: number;
  isActive?: boolean;
  showOnClient?: boolean;
}): PaymentWalletAccount {
  syncWalletFromDisk();
  const now = new Date().toISOString();
  const maxSn = pbStore.walletAccounts.reduce((m, a) => Math.max(m, a.serialNumber), 0);
  const record: PaymentWalletAccount = {
    id: `wal-${Date.now()}`,
    categoryType: payload.categoryType,
    providerKey: payload.providerKey,
    executionMode: "MANUAL",
    name: payload.name.trim(),
    accountType: payload.accountType.trim() || "Personal",
    accountNumber: payload.accountNumber.trim(),
    accountHolderInfo: payload.accountHolderInfo?.trim() || null,
    description: payload.description?.trim() || null,
    logoUrl: payload.logoUrl ?? null,
    qrCodeUrl: payload.qrCodeUrl ?? null,
    instructions: payload.instructions?.trim() || null,
    requiresTrxId: payload.requiresTrxId ?? payload.categoryType !== "CASH",
    requiresSenderNumber: payload.requiresSenderNumber ?? payload.categoryType !== "CASH",
    minAmount: payload.minAmount ?? null,
    maxAmount: payload.maxAmount ?? null,
    allowedProjectIds: payload.allowedProjectIds?.length ? payload.allowedProjectIds : null,
    advancePercent: Number(payload.advancePercent) || 0,
    serialNumber: payload.serialNumber && payload.serialNumber >= 1 ? payload.serialNumber : maxSn + 1,
    isActive: payload.isActive ?? true,
    showOnClient: payload.showOnClient ?? true,
    gatewayConfig: null,
    createdAt: now,
    updatedAt: now,
  };
  pbStore.walletAccounts.push(record);
  persistWalletToDisk();
  return record;
}

export function toggleWalletVisibility(
  id: string,
  updates: { isActive?: boolean; showOnClient?: boolean }
): PaymentWalletAccount | null {
  syncWalletFromDisk();
  const idx = pbStore.walletAccounts.findIndex((a) => a.id === id);
  if (idx < 0) return null;
  const cur = pbStore.walletAccounts[idx];
  const updated: PaymentWalletAccount = {
    ...cur,
    ...(typeof updates.isActive === "boolean" ? { isActive: updates.isActive } : {}),
    ...(typeof updates.showOnClient === "boolean" ? { showOnClient: updates.showOnClient } : {}),
    updatedAt: new Date().toISOString(),
  };
  pbStore.walletAccounts[idx] = updated;
  persistWalletToDisk();
  return updated;
}

export function getClientVisiblePaymentOptions(params?: {
  amount?: number | null;
  projectId?: string | null;
}): PaymentWalletAccount[] {
  syncWalletFromDisk();
  const amount = params?.amount;
  const projectId = params?.projectId;
  return pbStore.walletAccounts
    .filter((a) => {
      if (!a.isActive || !a.showOnClient) return false;
      if (a.executionMode !== "MANUAL") return false;
      if (typeof amount === "number" && Number.isFinite(amount)) {
        if (a.minAmount !== null && amount < a.minAmount) return false;
        if (a.maxAmount !== null && amount > a.maxAmount) return false;
      }
      if (projectId && a.allowedProjectIds && a.allowedProjectIds.length > 0) {
        if (!a.allowedProjectIds.includes(projectId)) return false;
      }
      return true;
    })
    .sort((a, b) => a.serialNumber - b.serialNumber);
}

export function updateWalletAccount(
  id: string,
  payload: Partial<PaymentWalletAccount>
): PaymentWalletAccount | null {
  syncWalletFromDisk();
  const idx = pbStore.walletAccounts.findIndex((a) => a.id === id);
  if (idx < 0) return null;
  const updated: PaymentWalletAccount = {
    ...pbStore.walletAccounts[idx],
    ...payload,
    updatedAt: new Date().toISOString(),
  };
  pbStore.walletAccounts[idx] = updated;
  persistWalletToDisk();
  return updated;
}

export function reorderWalletAccounts(items: Array<{ id: string; serialNumber: number }>) {
  syncWalletFromDisk();
  const map = new Map(items.map((i) => [i.id, i.serialNumber]));
  pbStore.walletAccounts.forEach((a) => {
    if (map.has(a.id)) a.serialNumber = map.get(a.id)!;
  });
  persistWalletToDisk();
  return getWalletAccounts();
}

export function deleteWalletAccount(id: string): boolean {
  syncWalletFromDisk();
  const before = pbStore.walletAccounts.length;
  pbStore.walletAccounts = pbStore.walletAccounts.filter((a) => a.id !== id);
  const deleted = pbStore.walletAccounts.length < before;
  if (deleted) persistWalletToDisk();
  return deleted;
}

export function bulkActionWalletAccounts(
  ids: string[],
  action: "activate" | "deactivate" | "delete"
): number {
  syncWalletFromDisk();
  const idSet = new Set(ids);
  if (action === "delete") {
    const before = pbStore.walletAccounts.length;
    pbStore.walletAccounts = pbStore.walletAccounts.filter((a) => !idSet.has(a.id));
    const count = before - pbStore.walletAccounts.length;
    if (count > 0) persistWalletToDisk();
    return count;
  }
  let count = 0;
  pbStore.walletAccounts.forEach((a) => {
    if (idSet.has(a.id)) {
      a.isActive = action === "activate";
      a.updatedAt = new Date().toISOString();
      count += 1;
    }
  });
  if (count > 0) persistWalletToDisk();
  return count;
}

export function getWalletTransactions(params?: {
  status?: "all" | "pending" | "approved" | "rejected";
  search?: string;
}): { items: PaymentWalletTransaction[]; pendingCount: number } {
  syncWalletFromDisk();
  const { status = "all", search = "" } = params ?? {};
  const pendingCount = pbStore.walletTransactions.filter((t) => t.status === "PENDING").length;
  let items = [...pbStore.walletTransactions].sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt)
  );
  if (status !== "all") {
    items = items.filter((t) => t.status === status.toUpperCase());
  }
  if (search.trim()) {
    const q = search.trim().toLowerCase();
    items = items.filter(
      (t) =>
        t.orderId.toLowerCase().includes(q) ||
        t.transactionId.toLowerCase().includes(q) ||
        t.customerName.toLowerCase().includes(q) ||
        t.senderAccountNumber.toLowerCase().includes(q) ||
        t.walletName.toLowerCase().includes(q)
    );
  }
  return { items, pendingCount };
}

export function verifyWalletTransaction(
  id: string,
  status: WalletTransactionStatus,
  adminNote?: string
): PaymentWalletTransaction | null {
  syncWalletFromDisk();
  const idx = pbStore.walletTransactions.findIndex((t) => t.id === id);
  if (idx < 0) return null;
  const updated: PaymentWalletTransaction = {
    ...pbStore.walletTransactions[idx],
    status,
    adminNote: adminNote?.trim() || pbStore.walletTransactions[idx].adminNote,
    verifiedAt: new Date().toISOString(),
  };
  pbStore.walletTransactions[idx] = updated;
  persistWalletToDisk();
  return updated;
}

export function createPublicPaymentSubmission(payload: {
  walletAccountId: string;
  orderId: string;
  customerName: string;
  customerPhone: string;
  senderAccountNumber: string;
  transactionId: string;
  amount: number;
  proofImageUrl?: string | null;
}): PaymentWalletTransaction {
  syncWalletFromDisk();
  const account = pbStore.walletAccounts.find((a) => a.id === payload.walletAccountId);
  const record: PaymentWalletTransaction = {
    id: `trx-${Date.now()}`,
    walletAccountId: payload.walletAccountId,
    walletName: account ? `${account.name} (${account.accountNumber})` : payload.walletAccountId,
    orderId: payload.orderId,
    customerName: payload.customerName,
    customerPhone: payload.customerPhone,
    senderAccountNumber: payload.senderAccountNumber,
    transactionId: payload.transactionId,
    amount: Number(payload.amount) || 0,
    proofImageUrl: payload.proofImageUrl ?? null,
    status: "PENDING",
    adminNote: null,
    verifiedAt: null,
    createdAt: new Date().toISOString(),
  };
  pbStore.walletTransactions.unshift(record);
  persistWalletToDisk();
  return record;
}

export function exportWalletCsv(tab: string, search = "", sort: WalletSortOption = "sn"): string {
  const esc = (v: string | number) => `"${String(v).replace(/"/g, '""')}"`;
  if (tab === "transaction") {
    const { items } = getWalletTransactions({ search });
    const headers = ["ID", "Order ID", "Wallet", "Customer", "Sender", "TrxID", "Amount", "Status"];
    const rows = items.map((t) =>
      [t.id, t.orderId, t.walletName, t.customerName, t.senderAccountNumber, t.transactionId, t.amount, t.status]
        .map(esc)
        .join(",")
    );
    return [headers.join(","), ...rows].join("\n");
  }
  const accounts = getWalletAccounts({ tab: tab as WalletTabFilter, search, sort });
  const headers = ["S.N", "ID", "Category", "Payment Option", "Account Type", "A/C Number", "Status"];
  const rows = accounts.map((a) =>
    [a.serialNumber, a.id, a.categoryType, a.name, a.accountType, a.accountNumber, a.isActive ? "Active" : "Inactive"]
      .map(esc)
      .join(",")
  );
  return [headers.join(","), ...rows].join("\n");
}
