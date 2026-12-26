export type OrderStatus =
  | "All Orders"
  | "Pending"
  | "Approved"
  | "On Hold"
  | "Processing"
  | "Shipped"
  | "Delivered"
  | "Partial"
  | "Cancel"
  | "Returned"
  | "Lost & Damage"
  | "Refund / Warranty";

export type PaymentTypeFilter =
  | "All Types"
  | "Full COD"
  | "Delivery"
  | "Partial"
  | "Pre-Paid";

export type OrderSortOption =
  | "Newest First"
  | "Oldest First"
  | "Highest Amount"
  | "Lowest Amount";

export interface OrderItem {
  id: string;
  title: string;
  variants: string;
  sku: string;
  category: string;
  unitPrice: number;
  quantity: number;
  lineTotal: number;
  imageUrl?: string;
}

export interface PaymentStatusInfo {
  type: "Paid" | "Partial" | "Full COD" | "Delivery";
  amount: number;
  formattedText: string;
}

export interface CustomerMetrics {
  fraudScore: number;
  successDeliveries: number;
  successPercentage: number;
  cancelledCount: number;
  cancelledPercentage: number;
  returnCount: number;
  returnPercentage: number;
  totalOrders: number;
}

export type CustomerTag =
  | "Unassigned"
  | "Important"
  | "Fraud"
  | "Banned"
  | "Paikari Buyer";

export interface OrderRecord {
  id: string;
  orderNumber: string;
  customerName: string;
  customerTag?: CustomerTag;
  customerAvatar?: string;
  address: string;
  phone: string;
  timestamp: string;
  consignmentId: string;
  fraudMetricsText: string;
  discountTk: number;
  subtotalTk: number;
  grandTotalTk: number;
  status: OrderStatus;
  paymentStatus: PaymentStatusInfo;
  items: OrderItem[];
  customerMetrics?: CustomerMetrics;
}
