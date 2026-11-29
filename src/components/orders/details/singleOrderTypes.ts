export interface SingleOrderItem {
  id: string;
  title: string;
  variants: string;
  sku: string;
  category: string;
  unitPrice: number;
  quantity: number;
  itemDiscountTk: number;
  imageUrl?: string;
}

export interface OrderDiscounts {
  couponDiscountTk: number;
  couponCode: string;
  freeDeliveryTk: number;
  flashSaleTk: number;
  packageDiscountTk: number;
  coinDiscountTk: number;
  loyaltyDiscountTk: number;
  adminDiscountTk: number;
}

export interface PaymentTransaction {
  id: string;
  method: "Bkash" | "Nagad" | "Bank" | "Cash" | "Card";
  transactionRef: string;
  amount: number;
  timestamp: string;
}

export interface TimelineStep {
  id: string;
  title: string;
  time?: string;
  completed: boolean;
  active: boolean;
  iconName: "ShoppingBag" | "Check" | "RefreshCw" | "Truck" | "CheckCircle2" | "RotateCcw" | "FileCheck";
}

export interface CustomerNoteInfo {
  note: string;
}

export interface AdminNoteInfo {
  author: string;
  timestamp: string;
  note: string;
}

export interface SingleOrderDetailRecord {
  orderId: string;
  customerId: string;
  orderTimestamp: string;
  status: "Pending" | "Approved" | "Processing" | "Shipped" | "Delivered" | "Cancel" | "On Hold";
  customerName: string;
  customerPhone: string;
  deliveryLocation: string;
  googleMapQuery: string;
  deliveryCharge: number;
  items: SingleOrderItem[];
  discounts: OrderDiscounts;
  payments: PaymentTransaction[];
  timeline: TimelineStep[];
  customerNote: CustomerNoteInfo;
  adminNotes: AdminNoteInfo[];
}
