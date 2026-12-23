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
  { label: "Jan", uniqueVisitor: 45, totalOrder: 30, loveLikeCount: 22, questionCount: 18, ratingCount: 26, reviewCount: 16, shareCallCount: 14, messageCount: 20 },
  { label: "Feb", uniqueVisitor: 55, totalOrder: 42, loveLikeCount: 38, questionCount: 24, ratingCount: 32, reviewCount: 22, shareCallCount: 19, messageCount: 28 },
  { label: "Mar", uniqueVisitor: 48, totalOrder: 35, loveLikeCount: 50, questionCount: 28, ratingCount: 36, reviewCount: 25, shareCallCount: 21, messageCount: 30 },
  { label: "Apr", uniqueVisitor: 75, totalOrder: 58, loveLikeCount: 42, questionCount: 34, ratingCount: 48, reviewCount: 30, shareCallCount: 26, messageCount: 38 },
  { label: "May", uniqueVisitor: 88, totalOrder: 72, loveLikeCount: 65, questionCount: 42, ratingCount: 56, reviewCount: 38, shareCallCount: 32, messageCount: 46 },
  { label: "Jun", uniqueVisitor: 68, totalOrder: 52, loveLikeCount: 48, questionCount: 36, ratingCount: 44, reviewCount: 30, shareCallCount: 24, messageCount: 34 },
  { label: "Jul", uniqueVisitor: 60, totalOrder: 46, loveLikeCount: 35, questionCount: 30, ratingCount: 40, reviewCount: 26, shareCallCount: 22, messageCount: 32 },
  { label: "Aug", uniqueVisitor: 82, totalOrder: 64, loveLikeCount: 78, questionCount: 44, ratingCount: 58, reviewCount: 40, shareCallCount: 34, messageCount: 48 },
  { label: "Sep", uniqueVisitor: 92, totalOrder: 80, loveLikeCount: 68, questionCount: 50, ratingCount: 66, reviewCount: 46, shareCallCount: 38, messageCount: 54 },
  { label: "Oct", uniqueVisitor: 74, totalOrder: 58, loveLikeCount: 52, questionCount: 38, ratingCount: 50, reviewCount: 34, shareCallCount: 28, messageCount: 42 },
  { label: "Nov", uniqueVisitor: 65, totalOrder: 48, loveLikeCount: 44, questionCount: 32, ratingCount: 46, reviewCount: 28, shareCallCount: 25, messageCount: 36 },
  { label: "Dec", uniqueVisitor: 85, totalOrder: 70, loveLikeCount: 60, questionCount: 46, ratingCount: 62, reviewCount: 42, shareCallCount: 36, messageCount: 50 },
];

export const MONTHLY_SERIES_DATA: EngagementSplinePoint[] = [
  { label: "Jan", uniqueVisitor: 38, totalOrder: 25, loveLikeCount: 20, questionCount: 16, ratingCount: 22, reviewCount: 14, shareCallCount: 12, messageCount: 18 },
  { label: "Feb", uniqueVisitor: 46, totalOrder: 32, loveLikeCount: 28, questionCount: 20, ratingCount: 28, reviewCount: 18, shareCallCount: 15, messageCount: 22 },
  { label: "Mar", uniqueVisitor: 54, totalOrder: 40, loveLikeCount: 35, questionCount: 26, ratingCount: 34, reviewCount: 22, shareCallCount: 19, messageCount: 28 },
  { label: "Apr", uniqueVisitor: 62, totalOrder: 48, loveLikeCount: 44, questionCount: 30, ratingCount: 40, reviewCount: 26, shareCallCount: 22, messageCount: 32 },
  { label: "May", uniqueVisitor: 78, totalOrder: 60, loveLikeCount: 58, questionCount: 38, ratingCount: 52, reviewCount: 34, shareCallCount: 28, messageCount: 42 },
  { label: "Jun", uniqueVisitor: 85, totalOrder: 68, loveLikeCount: 70, questionCount: 44, ratingCount: 60, reviewCount: 40, shareCallCount: 32, messageCount: 48 },
  { label: "Jul", uniqueVisitor: 72, totalOrder: 55, loveLikeCount: 52, questionCount: 36, ratingCount: 48, reviewCount: 32, shareCallCount: 26, messageCount: 38 },
  { label: "Aug", uniqueVisitor: 80, totalOrder: 64, loveLikeCount: 66, questionCount: 42, ratingCount: 56, reviewCount: 38, shareCallCount: 30, messageCount: 44 },
  { label: "Sep", uniqueVisitor: 88, totalOrder: 74, loveLikeCount: 72, questionCount: 48, ratingCount: 64, reviewCount: 44, shareCallCount: 36, messageCount: 52 },
  { label: "Oct", uniqueVisitor: 94, totalOrder: 82, loveLikeCount: 80, questionCount: 52, ratingCount: 70, reviewCount: 48, shareCallCount: 40, messageCount: 58 },
  { label: "Nov", uniqueVisitor: 86, totalOrder: 70, loveLikeCount: 65, questionCount: 45, ratingCount: 62, reviewCount: 41, shareCallCount: 34, messageCount: 49 },
  { label: "Dec", uniqueVisitor: 92, totalOrder: 78, loveLikeCount: 75, questionCount: 50, ratingCount: 68, reviewCount: 46, shareCallCount: 38, messageCount: 55 },
];

export const WEEKLY_SERIES_DATA: EngagementSplinePoint[] = [
  { label: "Mon", uniqueVisitor: 45, totalOrder: 35, loveLikeCount: 30, questionCount: 22, ratingCount: 30, reviewCount: 18, shareCallCount: 16, messageCount: 24 },
  { label: "Tue", uniqueVisitor: 58, totalOrder: 44, loveLikeCount: 40, questionCount: 28, ratingCount: 38, reviewCount: 24, shareCallCount: 20, messageCount: 31 },
  { label: "Wed", uniqueVisitor: 68, totalOrder: 52, loveLikeCount: 48, questionCount: 34, ratingCount: 46, reviewCount: 30, shareCallCount: 25, messageCount: 38 },
  { label: "Thu", uniqueVisitor: 72, totalOrder: 56, loveLikeCount: 50, questionCount: 36, ratingCount: 50, reviewCount: 32, shareCallCount: 28, messageCount: 42 },
  { label: "Fri", uniqueVisitor: 88, totalOrder: 75, loveLikeCount: 70, questionCount: 48, ratingCount: 64, reviewCount: 44, shareCallCount: 36, messageCount: 54 },
  { label: "Sat", uniqueVisitor: 95, totalOrder: 85, loveLikeCount: 82, questionCount: 56, ratingCount: 72, reviewCount: 50, shareCallCount: 42, messageCount: 62 },
  { label: "Sun", uniqueVisitor: 82, totalOrder: 68, loveLikeCount: 62, questionCount: 42, ratingCount: 58, reviewCount: 38, shareCallCount: 32, messageCount: 48 },
];

export const DAILY_SERIES_DATA: EngagementSplinePoint[] = [
  { label: "00:00", uniqueVisitor: 20, totalOrder: 12, loveLikeCount: 15, questionCount: 11, ratingCount: 14, reviewCount: 10, shareCallCount: 10, messageCount: 12 },
  { label: "02:00", uniqueVisitor: 15, totalOrder: 8, loveLikeCount: 10, questionCount: 10, ratingCount: 11, reviewCount: 10, shareCallCount: 10, messageCount: 10 },
  { label: "04:00", uniqueVisitor: 12, totalOrder: 5, loveLikeCount: 8, questionCount: 10, ratingCount: 10, reviewCount: 10, shareCallCount: 10, messageCount: 10 },
  { label: "06:00", uniqueVisitor: 25, totalOrder: 16, loveLikeCount: 18, questionCount: 14, ratingCount: 18, reviewCount: 12, shareCallCount: 11, messageCount: 15 },
  { label: "08:00", uniqueVisitor: 48, totalOrder: 35, loveLikeCount: 30, questionCount: 24, ratingCount: 32, reviewCount: 20, shareCallCount: 18, messageCount: 26 },
  { label: "10:00", uniqueVisitor: 72, totalOrder: 55, loveLikeCount: 45, questionCount: 34, ratingCount: 48, reviewCount: 30, shareCallCount: 26, messageCount: 38 },
  { label: "12:00", uniqueVisitor: 85, totalOrder: 68, loveLikeCount: 60, questionCount: 44, ratingCount: 60, reviewCount: 40, shareCallCount: 32, messageCount: 48 },
  { label: "14:00", uniqueVisitor: 78, totalOrder: 60, loveLikeCount: 52, questionCount: 38, ratingCount: 54, reviewCount: 35, shareCallCount: 29, messageCount: 44 },
  { label: "16:00", uniqueVisitor: 82, totalOrder: 65, loveLikeCount: 58, questionCount: 41, ratingCount: 58, reviewCount: 38, shareCallCount: 31, messageCount: 46 },
  { label: "18:00", uniqueVisitor: 92, totalOrder: 78, loveLikeCount: 72, questionCount: 50, ratingCount: 68, reviewCount: 46, shareCallCount: 38, messageCount: 56 },
  { label: "20:00", uniqueVisitor: 96, totalOrder: 84, loveLikeCount: 80, questionCount: 54, ratingCount: 74, reviewCount: 50, shareCallCount: 42, messageCount: 62 },
  { label: "22:00", uniqueVisitor: 64, totalOrder: 48, loveLikeCount: 42, questionCount: 30, ratingCount: 44, reviewCount: 28, shareCallCount: 24, messageCount: 34 },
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
  { label: "10m", uniqueVisitor: 22, totalOrder: 12, loveLikeCount: 14, questionCount: 11, ratingCount: 13, reviewCount: 10, shareCallCount: 10, messageCount: 11 },
  { label: "20m", uniqueVisitor: 34, totalOrder: 16, loveLikeCount: 19, questionCount: 14, ratingCount: 18, reviewCount: 12, shareCallCount: 11, messageCount: 15 },
  { label: "30m", uniqueVisitor: 41, totalOrder: 20, loveLikeCount: 26, questionCount: 18, ratingCount: 24, reviewCount: 16, shareCallCount: 14, messageCount: 20 },
  { label: "40m", uniqueVisitor: 38, totalOrder: 18, loveLikeCount: 23, questionCount: 16, ratingCount: 21, reviewCount: 14, shareCallCount: 12, messageCount: 18 },
  { label: "50m", uniqueVisitor: 49, totalOrder: 25, loveLikeCount: 31, questionCount: 21, ratingCount: 28, reviewCount: 19, shareCallCount: 16, messageCount: 24 },
  { label: "Now", uniqueVisitor: 56, totalOrder: 30, loveLikeCount: 37, questionCount: 25, ratingCount: 33, reviewCount: 22, shareCallCount: 19, messageCount: 28 },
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
    questionCount: Math.min(100, Math.max(10, Math.round(d.questionCount * factor))),
    ratingCount: Math.min(100, Math.max(10, Math.round(d.ratingCount * factor))),
    reviewCount: Math.min(100, Math.max(10, Math.round(d.reviewCount * factor))),
    shareCallCount: Math.min(100, Math.max(10, Math.round(d.shareCallCount * factor))),
    messageCount: Math.min(100, Math.max(10, Math.round(d.messageCount * factor))),
  }));
}
