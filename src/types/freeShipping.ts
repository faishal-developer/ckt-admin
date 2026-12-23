export type FreeShippingTabId =
  | "time-graph"
  | "all-free-ship"
  | "only-dhaka"
  | "all-bangladesh";

export type TimeframeId = "Daily" | "Weekly" | "Monthly";

export type FreeShippingSortOption =
  | "newest"
  | "oldest"
  | "order-value-desc"
  | "order-value-asc"
  | "discount-desc";

export type OrderStatus = "Delivered" | "Cancel" | "Pending";

export interface FreeShippingKpiCard {
  id: string;
  title: string;
  value: string;
  trend: string;
  trendDirection: "up" | "down";
  subValue: string;
}

export interface FreeShippingOrderRow {
  id: string;
  sn: number;
  time: string; // e.g., "10:23:11 PM"
  date: string; // e.g., "05/06/2026"
  orderId: string; // e.g., "#3026"
  customerName: string; // e.g., "Rahim Uddin"
  customerPhone: string; // e.g., "01845145632"
  offerBadge: string; // e.g., "Free Shipping"
  area: string; // e.g., "Rajshahi Sadar" or "Dhanmondi"
  district: string; // e.g., "Rajshahi" or "Dhaka"
  isDhaka: boolean;
  discountAmount: number; // e.g., 120 or 60
  orderValue: number; // e.g., 2500
  orderStatus: OrderStatus;
}

export interface ChartDataPoint {
  label: string;
  orderValue: number; // in thousands e.g. 150 for 150K
  discountValue: number; // in thousands e.g. 35 for 35K
  rawOrderValue: number; // e.g. 150000
  rawDiscountValue: number; // e.g. 35000
  freeShipCount: number;
  orderCount: number;
  freeShipUserCount: number;
  freeShipProductSoldCount: number;
}

export interface FreeShippingSummaryMetrics {
  totalOrders: number;
  totalDiscount: number;
  totalCustomers: number;
  uniqueCustomers: number;
}
