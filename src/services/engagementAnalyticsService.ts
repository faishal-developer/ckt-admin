import {
  EngagementFilterTabId,
  EngagementFilterTab,
  EngagementTimeframe,
  EngagementKpiMetric,
  EngagementSplinePoint,
  EngagementProductItem,
  EngagementCategoryItem,
  EngagementCustomerCohort,
} from "@/types/engagementAnalytics";

export const ENGAGEMENT_FILTER_TABS: EngagementFilterTab[] = [
  { id: "time-graph", label: "Time Graph" },
  { id: "product-base", label: "Product Base" },
  { id: "category-base", label: "Category Base" },
  { id: "customer-base", label: "Customer Base" },
];

export const ENGAGEMENT_KPIS: EngagementKpiMetric[] = [
  {
    id: "unique-visitor",
    label: "Unique Visitor",
    value: "2450",
    change: "12.66%",
    isPositive: true,
    subTrendValue: "563",
  },
  {
    id: "total-order",
    label: "Total Order",
    value: "650",
    change: "6.50%",
    isPositive: false,
    subTrendValue: "563",
  },
  {
    id: "love-like",
    label: "Love / Like",
    value: "2450",
    change: "12.66%",
    isPositive: true,
    subTrendValue: "563",
  },
  {
    id: "question",
    label: "Question",
    value: "1500",
    change: "12.66%",
    isPositive: true,
    subTrendValue: "563",
  },
  {
    id: "rating-star",
    label: "Rating / Star",
    value: "650",
    change: "12.66%",
    isPositive: true,
    subTrendValue: "563",
  },
  {
    id: "review",
    label: "Review",
    value: "350",
    change: "6.50%",
    isPositive: false,
    subTrendValue: "563",
  },
  {
    id: "share-call",
    label: "Share / Call",
    value: "123",
    change: "12.66%",
    isPositive: true,
    subTrendValue: "563",
  },
  {
    id: "message",
    label: "Message",
    value: "5150",
    change: "6.50%",
    isPositive: false,
    subTrendValue: "563",
  },
];

// 12-point Yearly dataset matching exact Figma X-Axis labels
export const YEARLY_SERIES_DATA: EngagementSplinePoint[] = [
  { label: "Figma", uniqueVisitor: 45, totalOrder: 30, loveLikeCount: 22 },
  { label: "Sketch", uniqueVisitor: 55, totalOrder: 42, loveLikeCount: 38 },
  { label: "XD", uniqueVisitor: 48, totalOrder: 35, loveLikeCount: 50 },
  { label: "PS", uniqueVisitor: 75, totalOrder: 58, loveLikeCount: 42 },
  { label: "AI", uniqueVisitor: 88, totalOrder: 72, loveLikeCount: 65 },
  { label: "CorelDRAW", uniqueVisitor: 68, totalOrder: 52, loveLikeCount: 48 },
  { label: "InDesign", uniqueVisitor: 60, totalOrder: 46, loveLikeCount: 35 },
  { label: "Canva", uniqueVisitor: 82, totalOrder: 64, loveLikeCount: 78 },
  { label: "Webflow", uniqueVisitor: 92, totalOrder: 80, loveLikeCount: 68 },
  { label: "Affinity", uniqueVisitor: 74, totalOrder: 58, loveLikeCount: 52 },
  { label: "Marker", uniqueVisitor: 65, totalOrder: 48, loveLikeCount: 44 },
  { label: "Figma", uniqueVisitor: 85, totalOrder: 70, loveLikeCount: 60 },
];

export const MONTHLY_SERIES_DATA: EngagementSplinePoint[] = [
  { label: "Jan", uniqueVisitor: 38, totalOrder: 25, loveLikeCount: 20 },
  { label: "Feb", uniqueVisitor: 46, totalOrder: 32, loveLikeCount: 28 },
  { label: "Mar", uniqueVisitor: 54, totalOrder: 40, loveLikeCount: 35 },
  { label: "Apr", uniqueVisitor: 62, totalOrder: 48, loveLikeCount: 44 },
  { label: "May", uniqueVisitor: 78, totalOrder: 60, loveLikeCount: 58 },
  { label: "Jun", uniqueVisitor: 85, totalOrder: 68, loveLikeCount: 70 },
  { label: "Jul", uniqueVisitor: 72, totalOrder: 55, loveLikeCount: 52 },
  { label: "Aug", uniqueVisitor: 80, totalOrder: 64, loveLikeCount: 66 },
  { label: "Sep", uniqueVisitor: 88, totalOrder: 74, loveLikeCount: 72 },
  { label: "Oct", uniqueVisitor: 94, totalOrder: 82, loveLikeCount: 80 },
  { label: "Nov", uniqueVisitor: 86, totalOrder: 70, loveLikeCount: 65 },
  { label: "Dec", uniqueVisitor: 92, totalOrder: 78, loveLikeCount: 75 },
];

export const WEEKLY_SERIES_DATA: EngagementSplinePoint[] = [
  { label: "Mon", uniqueVisitor: 45, totalOrder: 35, loveLikeCount: 30 },
  { label: "Tue", uniqueVisitor: 58, totalOrder: 44, loveLikeCount: 40 },
  { label: "Wed", uniqueVisitor: 68, totalOrder: 52, loveLikeCount: 48 },
  { label: "Thu", uniqueVisitor: 72, totalOrder: 56, loveLikeCount: 50 },
  { label: "Fri", uniqueVisitor: 88, totalOrder: 75, loveLikeCount: 70 },
  { label: "Sat", uniqueVisitor: 95, totalOrder: 85, loveLikeCount: 82 },
  { label: "Sun", uniqueVisitor: 82, totalOrder: 68, loveLikeCount: 62 },
];

export const DAILY_SERIES_DATA: EngagementSplinePoint[] = [
  { label: "00:00", uniqueVisitor: 20, totalOrder: 12, loveLikeCount: 15 },
  { label: "02:00", uniqueVisitor: 15, totalOrder: 8, loveLikeCount: 10 },
  { label: "04:00", uniqueVisitor: 12, totalOrder: 5, loveLikeCount: 8 },
  { label: "06:00", uniqueVisitor: 25, totalOrder: 16, loveLikeCount: 18 },
  { label: "08:00", uniqueVisitor: 48, totalOrder: 35, loveLikeCount: 30 },
  { label: "10:00", uniqueVisitor: 72, totalOrder: 55, loveLikeCount: 45 },
  { label: "12:00", uniqueVisitor: 85, totalOrder: 68, loveLikeCount: 60 },
  { label: "14:00", uniqueVisitor: 78, totalOrder: 60, loveLikeCount: 52 },
  { label: "16:00", uniqueVisitor: 82, totalOrder: 65, loveLikeCount: 58 },
  { label: "18:00", uniqueVisitor: 92, totalOrder: 78, loveLikeCount: 72 },
  { label: "20:00", uniqueVisitor: 96, totalOrder: 84, loveLikeCount: 80 },
  { label: "22:00", uniqueVisitor: 64, totalOrder: 48, loveLikeCount: 42 },
];

export const MOCK_ENGAGEMENT_PRODUCTS: EngagementProductItem[] = [
  {
    id: "p-1",
    sn: 1,
    productName: "Arduino Uno R3 Compatible SMD Board CH340",
    sku: "cpbd-uno-smd",
    category: "Development Boards",
    uniqueVisitors: 1250,
    orders: 340,
    loveLikes: 890,
    questions: 42,
    reviews: 128,
    rating: 4.8,
    engagementScore: 92,
  },
  {
    id: "p-2",
    sn: 2,
    productName: "ESP32 WiFi + Bluetooth Dual Core NodeMCU-32",
    sku: "cpbd-esp32-nodemcu",
    category: "Wireless & IoT",
    uniqueVisitors: 980,
    orders: 290,
    loveLikes: 740,
    questions: 56,
    reviews: 95,
    rating: 4.9,
    engagementScore: 88,
  },
  {
    id: "p-3",
    sn: 3,
    productName: "Raspberry Pi 4 Model B (4GB RAM) UK Element14",
    sku: "cpbd-rpi4-4gb",
    category: "Single Board Computers",
    uniqueVisitors: 620,
    orders: 110,
    loveLikes: 580,
    questions: 38,
    reviews: 42,
    rating: 4.7,
    engagementScore: 78,
  },
  {
    id: "p-4",
    sn: 4,
    productName: "L298N Dual H-Bridge DC Stepper Motor Driver",
    sku: "cpbd-l298n-drv",
    category: "Robotics Hardware",
    uniqueVisitors: 710,
    orders: 220,
    loveLikes: 460,
    questions: 24,
    reviews: 64,
    rating: 4.6,
    engagementScore: 82,
  },
];

export const MOCK_ENGAGEMENT_CATEGORIES: EngagementCategoryItem[] = [
  {
    id: "c-1",
    categoryName: "Development Boards & Microcontrollers",
    productsCount: 48,
    uniqueVisitors: 4500,
    totalOrders: 1150,
    loveLikes: 3200,
    inquiries: 184,
    engagementRate: "28.4%",
  },
  {
    id: "c-2",
    categoryName: "Sensors & Measurement Modules",
    productsCount: 65,
    uniqueVisitors: 3800,
    totalOrders: 940,
    loveLikes: 2600,
    inquiries: 142,
    engagementRate: "24.7%",
  },
  {
    id: "c-3",
    categoryName: "Robotics, DIY Hardware & Motors",
    productsCount: 82,
    uniqueVisitors: 5200,
    totalOrders: 1420,
    loveLikes: 3900,
    inquiries: 220,
    engagementRate: "31.2%",
  },
  {
    id: "c-4",
    categoryName: "Single Board Computers & Accessories",
    productsCount: 22,
    uniqueVisitors: 2100,
    totalOrders: 410,
    loveLikes: 1850,
    inquiries: 95,
    engagementRate: "19.5%",
  },
];

export const MOCK_ENGAGEMENT_COHORTS: EngagementCustomerCohort[] = [
  {
    id: "co-1",
    cohortName: "Robotics Clubs & University Labs",
    usersCount: 1420,
    avgEngagementTime: "4m 32s",
    interactionsPerUser: 14.8,
    conversionRate: "24.2%",
  },
  {
    id: "co-2",
    cohortName: "Makers, Hobbyists & STEM Students",
    usersCount: 5680,
    avgEngagementTime: "3m 15s",
    interactionsPerUser: 8.6,
    conversionRate: "16.8%",
  },
  {
    id: "co-3",
    cohortName: "B2B Hardware Engineers & Prototypers",
    usersCount: 850,
    avgEngagementTime: "5m 48s",
    interactionsPerUser: 18.2,
    conversionRate: "34.5%",
  },
  {
    id: "co-4",
    cohortName: "First-Time Visitors & Casual Shoppers",
    usersCount: 4500,
    avgEngagementTime: "1m 40s",
    interactionsPerUser: 3.4,
    conversionRate: "5.8%",
  },
];

const HOURLY_SERIES_DATA: EngagementSplinePoint[] = [
  { label: "10m", uniqueVisitor: 22, totalOrder: 6, loveLikeCount: 14 },
  { label: "20m", uniqueVisitor: 34, totalOrder: 9, loveLikeCount: 19 },
  { label: "30m", uniqueVisitor: 41, totalOrder: 12, loveLikeCount: 26 },
  { label: "40m", uniqueVisitor: 38, totalOrder: 10, loveLikeCount: 23 },
  { label: "50m", uniqueVisitor: 49, totalOrder: 15, loveLikeCount: 31 },
  { label: "Now", uniqueVisitor: 56, totalOrder: 18, loveLikeCount: 37 },
];

export function getEngagementTimeSeries(
  timeframe: EngagementTimeframe,
  filterTab: EngagementFilterTabId = "time-graph"
): EngagementSplinePoint[] {
  let baseData: EngagementSplinePoint[];
  switch (timeframe) {
    case "Daily":
      baseData = DAILY_SERIES_DATA;
      break;
    case "Weekly":
      baseData = WEEKLY_SERIES_DATA;
      break;
    case "Monthly":
    default:
      baseData = MONTHLY_SERIES_DATA;
      break;
  }

  // Multiplier variation based on tab selection
  const factor =
    filterTab === "product-base"
      ? 0.85
      : filterTab === "category-base"
      ? 1.15
      : filterTab === "customer-base"
      ? 0.95
      : 1.0;

  if (factor === 1.0) return baseData;

  return baseData.map((d) => ({
    ...d,
    uniqueVisitor: Math.min(100, Math.max(10, Math.round(d.uniqueVisitor * factor))),
    totalOrder: Math.min(100, Math.max(10, Math.round(d.totalOrder * factor))),
    loveLikeCount: Math.min(100, Math.max(10, Math.round(d.loveLikeCount * factor))),
  }));
}
