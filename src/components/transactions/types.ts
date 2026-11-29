export type VerificationStatus = "unverified" | "verified" | "false";

export type PaymentMethod = "bkash" | "Nagad" | "Other" | "Bank";

export type OrderStatus = "Pending" | "On-Hold" | "Approved" | "Delivered";

export type ChannelTabId = "all" | "bkash" | "Nagad" | "Other" | "Bank" | "inquiry";

export type SortOption =
  | "newest"
  | "oldest"
  | "amount_desc"
  | "amount_asc"
  | "unverified_first";

export interface TransactionRecord {
  id: string;
  sn: number;
  time: string;
  date: string;
  orderId: string;
  customerName: string;
  customerPhone: string;
  trxId: string;
  method: PaymentMethod;
  claimedAmount: number;
  verifiedAmount?: number;
  orderStatus: OrderStatus;
  verificationStatus: VerificationStatus;
  screenshotUrl?: string;
  receivingAccount: string;
  orderTotal: number;
  previouslyPaid: number;
  adminNote?: string;
  verifiedAt?: string;
  verifiedBy?: string;
  isDuplicate?: boolean;
  isUnmatched?: boolean;
}

export interface TransactionKpiItem {
  id: string;
  label: string;
  value: number;
  trend: string;
  trendDirection: "up" | "down" | "neutral";
  count: number;
  filterChannel?: ChannelTabId;
  filterStatus?: VerificationStatus;
}
