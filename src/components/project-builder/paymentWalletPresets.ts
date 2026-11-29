import {
  PaymentCategoryType,
  PaymentProviderKey,
  PaymentWalletAccount,
  PaymentWalletTransaction,
} from "./types";

export interface PaymentProviderPreset {
  key: PaymentProviderKey;
  categoryType: PaymentCategoryType;
  label: string;
  badgeText: string;
  brandColor: string;
  defaultAccountType: string;
  defaultDescription: string;
  defaultInstructions: string;
  requiresProof: boolean;
}

export const PAYMENT_PROVIDER_PRESETS: PaymentProviderPreset[] = [
  { key: "bkash", categoryType: "WALLET", label: "bKash", badgeText: "bK", brandColor: "#E2136E", defaultAccountType: "Personal", defaultDescription: "Send Money to our verified bKash Personal number for instant order verification.", defaultInstructions: "1. Open bKash App and tap Send Money.\n2. Send exact amount to the number above.\n3. Enter your sender number & TrxID below.", requiresProof: true },
  { key: "nagad", categoryType: "WALLET", label: "Nagad", badgeText: "NG", brandColor: "#F6921E", defaultAccountType: "Personal", defaultDescription: "Fast Nagad Send Money payment with zero extra gateway fees.", defaultInstructions: "1. Open Nagad App and tap Send Money.\n2. Send exact amount to the number above.\n3. Enter your sender number & TrxID below.", requiresProof: true },
  { key: "rocket", categoryType: "WALLET", label: "Rocket", badgeText: "RK", brandColor: "#8C3494", defaultAccountType: "Personal", defaultDescription: "Pay via Dutch-Bangla Rocket mobile wallet.", defaultInstructions: "1. Dial *322# or open Rocket App.\n2. Send Money to the number above and submit TrxID.", requiresProof: true },
  { key: "upay", categoryType: "WALLET", label: "Upay", badgeText: "UP", brandColor: "#0055A5", defaultAccountType: "Merchant", defaultDescription: "Pay directly to our Upay Merchant wallet.", defaultInstructions: "1. Open Upay App and tap Payment.\n2. Complete payment and submit your TrxID.", requiresProof: true },
  { key: "manual", categoryType: "WALLET", label: "Manual Mobile Wallet", badgeText: "MW", brandColor: "#1877F2", defaultAccountType: "Personal", defaultDescription: "Manual mobile wallet transfer verified by our support team.", defaultInstructions: "Send Money to our manual wallet number and submit your TrxID.", requiresProof: true },
  { key: "bank_transfer", categoryType: "BANK", label: "Bank Transfer", badgeText: "BNK", brandColor: "#0F172A", defaultAccountType: "Bank A/C", defaultDescription: "Direct bank deposit or BEFTN/NPSB transfer for high-value builds.", defaultInstructions: "Transfer via BEFTN/NPSB to our bank account and enter your reference ID.", requiresProof: true },
  { key: "cash", categoryType: "CASH", label: "Cash on Delivery / Store Cash", badgeText: "COD", brandColor: "#25D366", defaultAccountType: "COD", defaultDescription: "Pay in cash upon delivery or at our store pickup counter.", defaultInstructions: "Pay cash on delivery across Bangladesh.", requiresProof: false },
  { key: "custom", categoryType: "WALLET", label: "Custom Provider", badgeText: "PAY", brandColor: "#4D4D4D", defaultAccountType: "Personal", defaultDescription: "Custom manual payment method.", defaultInstructions: "Follow payment instructions and submit your reference ID.", requiresProof: true },
];

const ts = "2026-11-28T08:00:00Z";
const base = { executionMode: "MANUAL" as const, logoUrl: null, qrCodeUrl: null, allowedProjectIds: null, gatewayConfig: null, createdAt: ts, updatedAt: ts };

export const INITIAL_WALLET_ACCOUNTS: PaymentWalletAccount[] = [
  { ...base, id: "wal-1", categoryType: "WALLET", providerKey: "bkash", name: "bKash", accountType: "Personal", accountNumber: "01725648126", accountHolderInfo: "Personal • Send Money", description: "Send Money to our verified bKash Personal number for instant verification.", instructions: "1. Open bKash App and tap Send Money.\n2. Send exact amount to 01725648126.\n3. Enter your sender number & TrxID below.", requiresTrxId: true, requiresSenderNumber: true, minAmount: 50, maxAmount: 50000, advancePercent: 0, serialNumber: 1, isActive: true, showOnClient: true },
  { ...base, id: "wal-2", categoryType: "WALLET", providerKey: "nagad", name: "Nagad", accountType: "Personal", accountNumber: "01812345678", accountHolderInfo: "Personal • Send Money", description: "Fast Nagad Send Money payment with zero extra fees.", instructions: "1. Open Nagad App and tap Send Money.\n2. Send exact amount to 01812345678.", requiresTrxId: true, requiresSenderNumber: true, minAmount: 50, maxAmount: 50000, advancePercent: 0, serialNumber: 2, isActive: true, showOnClient: true },
  { ...base, id: "wal-3", categoryType: "WALLET", providerKey: "upay", name: "Upay", accountType: "Merchant", accountNumber: "01911223344", accountHolderInfo: "Merchant • Payment", description: "Pay directly to our Upay Merchant wallet.", instructions: "Tap Payment in Upay app and enter TrxID.", requiresTrxId: true, requiresSenderNumber: true, minAmount: 100, maxAmount: 30000, advancePercent: 0, serialNumber: 3, isActive: true, showOnClient: true },
  { ...base, id: "wal-4", categoryType: "WALLET", providerKey: "manual", name: "Manual", accountType: "Agent", accountNumber: "01677889900", accountHolderInfo: "Agent • Cash Out", description: "Agent Cash Out wallet for custom orders.", instructions: "Cash out to 01677889900 and provide TrxID.", requiresTrxId: true, requiresSenderNumber: true, minAmount: 100, maxAmount: 25000, advancePercent: 0, serialNumber: 4, isActive: false, showOnClient: false },
  { ...base, id: "wal-5", categoryType: "BANK", providerKey: "bank_transfer", name: "Bank Transfer", accountType: "Bank A/C", accountNumber: "01555888234152", accountHolderInfo: "City Bank • Dhanmondi Br.", description: "Direct bank deposit or BEFTN/NPSB transfer.", instructions: "Transfer via BEFTN/NPSB to A/C 01555888234152 (Circuit Point BD).", requiresTrxId: true, requiresSenderNumber: true, minAmount: 1000, maxAmount: 500000, advancePercent: 0, serialNumber: 5, isActive: true, showOnClient: true },
  { ...base, id: "wal-6", categoryType: "CASH", providerKey: "cash", name: "Cash", accountType: "COD", accountNumber: "Pay on Delivery", accountHolderInfo: "10% Advance for Custom Builds", description: "Pay cash upon delivery or at our pickup counter.", instructions: "Pay cash on delivery across Bangladesh.", requiresTrxId: false, requiresSenderNumber: false, minAmount: 0, maxAmount: 100000, advancePercent: 10, serialNumber: 6, isActive: true, showOnClient: true },
];

export const INITIAL_WALLET_TRANSACTIONS: PaymentWalletTransaction[] = [
  { id: "trx-101", walletAccountId: "wal-1", walletName: "bKash (01725648126)", orderId: "ORD-2091", customerName: "Tanvir Ahmed", customerPhone: "01711223344", senderAccountNumber: "01711223344", transactionId: "BKA9X72LM1", amount: 8645, proofImageUrl: null, status: "PENDING", adminNote: null, verifiedAt: null, createdAt: "2026-11-28T11:20:00Z" },
  { id: "trx-102", walletAccountId: "wal-2", walletName: "Nagad (01812345678)", orderId: "ORD-2088", customerName: "Nafisa Rahman", customerPhone: "01899887766", senderAccountNumber: "01899887766", transactionId: "NGD5541209", amount: 2500, proofImageUrl: null, status: "APPROVED", adminNote: "Matched in Nagad statement", verifiedAt: "2026-11-28T10:05:00Z", createdAt: "2026-11-28T09:50:00Z" },
  { id: "trx-103", walletAccountId: "wal-5", walletName: "Bank Transfer (01555888234152)", orderId: "ORD-2085", customerName: "Sajid Hasan", customerPhone: "01944556677", senderAccountNumber: "11022003344", transactionId: "BEFTN-88412", amount: 14200, proofImageUrl: null, status: "PENDING", adminNote: null, verifiedAt: null, createdAt: "2026-11-28T08:40:00Z" },
];
