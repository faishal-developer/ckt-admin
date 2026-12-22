import {
  ProductViewKpiMetric,
  ProductViewSplinePoint,
  ProductBaseRow,
  CategoryBaseRow,
} from "@/types/productViewAnalytics";

export const ACTIVE_PRODUCT_COUNT = 1250;

export const MOCK_PRODUCT_VIEW_KPIS: ProductViewKpiMetric[] = [
  { id: "kpi-1", label: "Total View", value: "2450", trend: "up" },
  { id: "kpi-2", label: "Unique Visitor", value: "3650", trend: "up" },
  {
    id: "kpi-3",
    label: "Device",
    value: "2150",
    trend: "up",
    deviceBreakdown: { mobile: "1,480", laptop: "670" },
  },
  { id: "kpi-4", label: "Full View Count", value: "750", trend: "down" },
  { id: "kpi-5", label: "Add to Cart (Active)", value: "1245", trend: "down" },
  { id: "kpi-6", label: "Add to Wish Ratio", value: "1245", trend: "down" },
  { id: "kpi-7", label: "Order Ratio", value: "24150", trend: "up" },
  { id: "kpi-8", label: "Bounce Rate", value: "6.50%", trend: "up" },
];

export const MOCK_YEARLY_VIEW_SERIES: ProductViewSplinePoint[] = [
  { label: "Jan", totalView: 48, uniqueVisitor: 28, fullViewCount: 16 },
  { label: "Feb", totalView: 55, uniqueVisitor: 34, fullViewCount: 22 },
  { label: "Mar", totalView: 72, uniqueVisitor: 46, fullViewCount: 30 },
  { label: "Apr", totalView: 64, uniqueVisitor: 40, fullViewCount: 25 },
  { label: "May", totalView: 80, uniqueVisitor: 54, fullViewCount: 38 },
  { label: "Jun", totalView: 92, uniqueVisitor: 68, fullViewCount: 46 },
  { label: "Jul", totalView: 76, uniqueVisitor: 50, fullViewCount: 34 },
  { label: "Aug", totalView: 86, uniqueVisitor: 58, fullViewCount: 42 },
  { label: "Sep", totalView: 98, uniqueVisitor: 74, fullViewCount: 52 },
  { label: "Oct", totalView: 82, uniqueVisitor: 60, fullViewCount: 40 },
  { label: "Nov", totalView: 90, uniqueVisitor: 66, fullViewCount: 45 },
  { label: "Dec", totalView: 100, uniqueVisitor: 82, fullViewCount: 58 },
];

export const MOCK_HOURLY_VIEW_SERIES: ProductViewSplinePoint[] = [
  { label: "10m", totalView: 24, uniqueVisitor: 15, fullViewCount: 8 },
  { label: "20m", totalView: 32, uniqueVisitor: 21, fullViewCount: 12 },
  { label: "30m", totalView: 45, uniqueVisitor: 30, fullViewCount: 18 },
  { label: "40m", totalView: 39, uniqueVisitor: 25, fullViewCount: 14 },
  { label: "50m", totalView: 52, uniqueVisitor: 35, fullViewCount: 22 },
  { label: "Now", totalView: 60, uniqueVisitor: 42, fullViewCount: 27 },
];

export const MOCK_MONTHLY_VIEW_SERIES: ProductViewSplinePoint[] = [
  { label: "Day 1", totalView: 38, uniqueVisitor: 22, fullViewCount: 12 },
  { label: "Day 3", totalView: 50, uniqueVisitor: 32, fullViewCount: 20 },
  { label: "Day 6", totalView: 65, uniqueVisitor: 42, fullViewCount: 28 },
  { label: "Day 9", totalView: 58, uniqueVisitor: 36, fullViewCount: 24 },
  { label: "Day 12", totalView: 74, uniqueVisitor: 50, fullViewCount: 35 },
  { label: "Day 15", totalView: 85, uniqueVisitor: 62, fullViewCount: 44 },
  { label: "Day 18", totalView: 70, uniqueVisitor: 48, fullViewCount: 32 },
  { label: "Day 21", totalView: 82, uniqueVisitor: 56, fullViewCount: 39 },
  { label: "Day 24", totalView: 94, uniqueVisitor: 70, fullViewCount: 49 },
  { label: "Day 27", totalView: 80, uniqueVisitor: 58, fullViewCount: 38 },
  { label: "Day 29", totalView: 88, uniqueVisitor: 64, fullViewCount: 43 },
  { label: "Day 31", totalView: 96, uniqueVisitor: 78, fullViewCount: 54 },
];

export const MOCK_WEEKLY_VIEW_SERIES: ProductViewSplinePoint[] = [
  { label: "Sat", totalView: 60, uniqueVisitor: 42, fullViewCount: 26 },
  { label: "Sun", totalView: 75, uniqueVisitor: 52, fullViewCount: 35 },
  { label: "Mon", totalView: 85, uniqueVisitor: 60, fullViewCount: 44 },
  { label: "Tue", totalView: 72, uniqueVisitor: 48, fullViewCount: 32 },
  { label: "Wed", totalView: 90, uniqueVisitor: 68, fullViewCount: 48 },
  { label: "Thu", totalView: 98, uniqueVisitor: 76, fullViewCount: 56 },
  { label: "Fri", totalView: 82, uniqueVisitor: 58, fullViewCount: 40 },
];

export const MOCK_DAILY_VIEW_SERIES: ProductViewSplinePoint[] = [
  { label: "12 AM", totalView: 22, uniqueVisitor: 14, fullViewCount: 8 },
  { label: "2 AM", totalView: 16, uniqueVisitor: 10, fullViewCount: 5 },
  { label: "4 AM", totalView: 12, uniqueVisitor: 8, fullViewCount: 4 },
  { label: "6 AM", totalView: 28, uniqueVisitor: 18, fullViewCount: 11 },
  { label: "8 AM", totalView: 45, uniqueVisitor: 30, fullViewCount: 20 },
  { label: "10 AM", totalView: 72, uniqueVisitor: 52, fullViewCount: 36 },
  { label: "12 PM", totalView: 88, uniqueVisitor: 64, fullViewCount: 45 },
  { label: "2 PM", totalView: 78, uniqueVisitor: 56, fullViewCount: 38 },
  { label: "4 PM", totalView: 84, uniqueVisitor: 62, fullViewCount: 42 },
  { label: "6 PM", totalView: 95, uniqueVisitor: 72, fullViewCount: 51 },
  { label: "8 PM", totalView: 100, uniqueVisitor: 80, fullViewCount: 58 },
  { label: "10 PM", totalView: 68, uniqueVisitor: 48, fullViewCount: 30 },
];

export const MOCK_PRODUCT_BASE_ROWS: ProductBaseRow[] = [
  {
    id: "p-1",
    sku: "ARD-UNO-R3",
    title: "Arduino Uno R3 DIP Microcontroller",
    category: "Microcontrollers",
    totalViews: 8420,
    uniqueVisitors: 4950,
    cartCount: 1240,
    conversionRate: "14.7%",
    bounceRate: "18.2%",
  },
  {
    id: "p-2",
    sku: "ESP32-WROOM-32D",
    title: "ESP32 WiFi + Bluetooth Development Board",
    category: "Wireless & IoT",
    totalViews: 7120,
    uniqueVisitors: 4210,
    cartCount: 980,
    conversionRate: "13.8%",
    bounceRate: "21.5%",
  },
  {
    id: "p-3",
    sku: "SG90-SERVO-9G",
    title: "Tower Pro SG90 9g Mini Micro Servo",
    category: "Motors & Actuators",
    totalViews: 5890,
    uniqueVisitors: 3450,
    cartCount: 860,
    conversionRate: "14.6%",
    bounceRate: "19.8%",
  },
  {
    id: "p-4",
    sku: "L298N-DUAL-H",
    title: "L298N Dual H-Bridge Motor Driver Module",
    category: "Robotics & Drivers",
    totalViews: 4920,
    uniqueVisitors: 2890,
    cartCount: 650,
    conversionRate: "13.2%",
    bounceRate: "24.1%",
  },
];

export const MOCK_CATEGORY_BASE_ROWS: CategoryBaseRow[] = [
  {
    id: "c-1",
    category: "Microcontrollers & Dev Boards",
    productCount: 48,
    views: 28450,
    visitors: 16800,
    cartShare: "34.5%",
    growth: "+14.2%",
  },
  {
    id: "c-2",
    category: "Sensors & Measurement Modules",
    productCount: 85,
    views: 22100,
    visitors: 13400,
    cartShare: "26.8%",
    growth: "+9.8%",
  },
  {
    id: "c-3",
    category: "Motors, Actuators & Drivers",
    productCount: 62,
    views: 18900,
    visitors: 11200,
    cartShare: "22.4%",
    growth: "+11.5%",
  },
  {
    id: "c-4",
    category: "Power Supplies & Batteries",
    productCount: 34,
    views: 14250,
    visitors: 8900,
    cartShare: "16.3%",
    growth: "+6.4%",
  },
];
