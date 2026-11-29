export type DateRangePreset = "Today" | "Yesterday" | "Last Week" | "Last Month" | "Custom";

export type CardTrendVariant = "positive" | "alert" | "neutral";

export type OrderSection = "lifecycle" | "ledger" | "payment";

export interface OrderStatusMetric {
  id: string;
  title: string;
  section: OrderSection;
  count: number;
  percentageChange: number;
  amountTk: number;
  variant: CardTrendVariant;
  trendDirection: "up" | "down";
  iconName?: string;
}

export interface OrderTrendPoint {
  label: string;
  orders: number;
  revenueTk: number;
}

export interface SampleOrderItem {
  id: string;
  customerName: string;
  phone: string;
  location: string;
  items: string;
  amountTk: number;
  status: string;
  paymentMethod: string;
  timestamp: string;
}

export interface ConsignmentTrackingInfo {
  trackingId: string;
  courierName: string;
  status: string;
  destination: string;
  updates: Array<{
    title: string;
    description: string;
    time: string;
    completed: boolean;
  }>;
}

export interface CustomerFraudReport {
  phone: string;
  customerName: string;
  totalOrders: number;
  deliveredOrders: number;
  cancelledOrders: number;
  returnedOrders: number;
  deliveryRatioPercentage: number;
  riskLevel: "Low Risk" | "Moderate Risk" | "High Risk";
  verifiedCourierRecords: number;
}

export type DrawerMode =
  | { type: "metric"; metric: OrderStatusMetric }
  | { type: "track" }
  | { type: "fraud" }
  | null;
