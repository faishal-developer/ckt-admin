import {
  SearchKpiCard,
  SplineDataPoint,
  KeywordAnalyticsRow,
  UserSummaryRow,
  SearchSortOption,
  TimeGranularity,
} from "@/types/searchAnalytics";

export const MOCK_SEARCH_KPIS: SearchKpiCard[] = [
  { id: "kpi-1", label: "Total Keyword", value: "2450", trend: "up", trendColor: "#25D366" },
  { id: "kpi-2", label: "Total Hit", value: "3650", trend: "up", trendColor: "#25D366" },
  { id: "kpi-3", label: "Match Search", value: "2150", trend: "up", trendColor: "#25D366" },
  { id: "kpi-4", label: "Not Match Search", value: "750", trend: "down", trendColor: "#FF3B30" },
  { id: "kpi-5", label: "User", value: "1245", trend: "down", trendColor: "#FF3B30" },
  { id: "kpi-6", label: "Unique User", value: "1245", trend: "down", trendColor: "#FF3B30" },
  { id: "kpi-7", label: "Result Count", value: "24150", trend: "up", trendColor: "#25D366" },
  { id: "kpi-8", label: "Conversion Rate", value: "6.50%", trend: "up", trendColor: "#25D366" },
];

export const MOCK_SORT_OPTIONS: SearchSortOption[] = [
  { id: "hits-desc", label: "Most Hits" },
  { id: "newest", label: "Newest First" },
  { id: "conversion-desc", label: "Highest Conversion Rate" },
  { id: "zero-results", label: "Zero Results First" },
];

export const MOCK_YEARLY_SERIES: SplineDataPoint[] = [
  { timeLabel: "Jan", totalKeywords: 35, totalHit: 45, matchSearched: 32, notMatchedSearch: 13, uniqueUser: 25 },
  { timeLabel: "Feb", totalKeywords: 40, totalHit: 52, matchSearched: 38, notMatchedSearch: 14, uniqueUser: 28 },
  { timeLabel: "Mar", totalKeywords: 55, totalHit: 68, matchSearched: 51, notMatchedSearch: 17, uniqueUser: 42 },
  { timeLabel: "Apr", totalKeywords: 48, totalHit: 60, matchSearched: 44, notMatchedSearch: 16, uniqueUser: 38 },
  { timeLabel: "May", totalKeywords: 62, totalHit: 75, matchSearched: 56, notMatchedSearch: 19, uniqueUser: 50 },
  { timeLabel: "Jun", totalKeywords: 70, totalHit: 88, matchSearched: 66, notMatchedSearch: 22, uniqueUser: 65 },
  { timeLabel: "Jul", totalKeywords: 58, totalHit: 70, matchSearched: 52, notMatchedSearch: 18, uniqueUser: 48 },
  { timeLabel: "Aug", totalKeywords: 64, totalHit: 82, matchSearched: 61, notMatchedSearch: 21, uniqueUser: 55 },
  { timeLabel: "Sep", totalKeywords: 78, totalHit: 95, matchSearched: 72, notMatchedSearch: 23, uniqueUser: 72 },
  { timeLabel: "Oct", totalKeywords: 66, totalHit: 78, matchSearched: 60, notMatchedSearch: 18, uniqueUser: 58 },
  { timeLabel: "Nov", totalKeywords: 72, totalHit: 85, matchSearched: 65, notMatchedSearch: 20, uniqueUser: 62 },
  { timeLabel: "Dec", totalKeywords: 88, totalHit: 98, matchSearched: 79, notMatchedSearch: 19, uniqueUser: 80 },
];

export const MOCK_MONTHLY_SERIES: SplineDataPoint[] = [
  { timeLabel: "Day 1", totalKeywords: 28, totalHit: 35, matchSearched: 24, notMatchedSearch: 11, uniqueUser: 20 },
  { timeLabel: "Day 3", totalKeywords: 36, totalHit: 48, matchSearched: 35, notMatchedSearch: 13, uniqueUser: 30 },
  { timeLabel: "Day 6", totalKeywords: 50, totalHit: 62, matchSearched: 47, notMatchedSearch: 15, uniqueUser: 40 },
  { timeLabel: "Day 9", totalKeywords: 44, totalHit: 55, matchSearched: 40, notMatchedSearch: 15, uniqueUser: 35 },
  { timeLabel: "Day 12", totalKeywords: 58, totalHit: 70, matchSearched: 53, notMatchedSearch: 17, uniqueUser: 48 },
  { timeLabel: "Day 15", totalKeywords: 68, totalHit: 82, matchSearched: 62, notMatchedSearch: 20, uniqueUser: 60 },
  { timeLabel: "Day 18", totalKeywords: 54, totalHit: 68, matchSearched: 50, notMatchedSearch: 18, uniqueUser: 45 },
  { timeLabel: "Day 21", totalKeywords: 64, totalHit: 78, matchSearched: 59, notMatchedSearch: 19, uniqueUser: 52 },
  { timeLabel: "Day 24", totalKeywords: 74, totalHit: 90, matchSearched: 69, notMatchedSearch: 21, uniqueUser: 68 },
  { timeLabel: "Day 27", totalKeywords: 60, totalHit: 74, matchSearched: 56, notMatchedSearch: 18, uniqueUser: 50 },
  { timeLabel: "Day 29", totalKeywords: 70, totalHit: 86, matchSearched: 65, notMatchedSearch: 21, uniqueUser: 64 },
  { timeLabel: "Day 31", totalKeywords: 80, totalHit: 92, matchSearched: 72, notMatchedSearch: 20, uniqueUser: 72 },
];

export const MOCK_WEEKLY_SERIES: SplineDataPoint[] = [
  { timeLabel: "W1", totalKeywords: 32, totalHit: 40, matchSearched: 29, notMatchedSearch: 11, uniqueUser: 24 },
  { timeLabel: "W2", totalKeywords: 42, totalHit: 55, matchSearched: 41, notMatchedSearch: 14, uniqueUser: 34 },
  { timeLabel: "W3", totalKeywords: 58, totalHit: 72, matchSearched: 54, notMatchedSearch: 18, uniqueUser: 46 },
  { timeLabel: "W4", totalKeywords: 50, totalHit: 64, matchSearched: 48, notMatchedSearch: 16, uniqueUser: 40 },
  { timeLabel: "W5", totalKeywords: 62, totalHit: 78, matchSearched: 59, notMatchedSearch: 19, uniqueUser: 52 },
  { timeLabel: "W6", totalKeywords: 68, totalHit: 85, matchSearched: 64, notMatchedSearch: 21, uniqueUser: 60 },
  { timeLabel: "W7", totalKeywords: 56, totalHit: 70, matchSearched: 52, notMatchedSearch: 18, uniqueUser: 48 },
  { timeLabel: "W8", totalKeywords: 65, totalHit: 80, matchSearched: 61, notMatchedSearch: 19, uniqueUser: 54 },
  { timeLabel: "W9", totalKeywords: 76, totalHit: 92, matchSearched: 71, notMatchedSearch: 21, uniqueUser: 70 },
  { timeLabel: "W10", totalKeywords: 68, totalHit: 82, matchSearched: 63, notMatchedSearch: 19, uniqueUser: 58 },
  { timeLabel: "W11", totalKeywords: 72, totalHit: 88, matchSearched: 67, notMatchedSearch: 21, uniqueUser: 65 },
  { timeLabel: "W12", totalKeywords: 84, totalHit: 96, matchSearched: 75, notMatchedSearch: 21, uniqueUser: 78 },
];

export const MOCK_DAILY_SERIES: SplineDataPoint[] = [
  { timeLabel: "00:00", totalKeywords: 14, totalHit: 18, matchSearched: 13, notMatchedSearch: 5, uniqueUser: 10 },
  { timeLabel: "02:00", totalKeywords: 10, totalHit: 12, matchSearched: 9, notMatchedSearch: 3, uniqueUser: 6 },
  { timeLabel: "04:00", totalKeywords: 8, totalHit: 10, matchSearched: 7, notMatchedSearch: 3, uniqueUser: 5 },
  { timeLabel: "06:00", totalKeywords: 20, totalHit: 25, matchSearched: 18, notMatchedSearch: 7, uniqueUser: 15 },
  { timeLabel: "08:00", totalKeywords: 46, totalHit: 58, matchSearched: 43, notMatchedSearch: 15, uniqueUser: 38 },
  { timeLabel: "10:00", totalKeywords: 68, totalHit: 82, matchSearched: 62, notMatchedSearch: 20, uniqueUser: 60 },
  { timeLabel: "12:00", totalKeywords: 78, totalHit: 94, matchSearched: 72, notMatchedSearch: 22, uniqueUser: 74 },
  { timeLabel: "14:00", totalKeywords: 72, totalHit: 88, matchSearched: 67, notMatchedSearch: 21, uniqueUser: 68 },
  { timeLabel: "16:00", totalKeywords: 62, totalHit: 76, matchSearched: 57, notMatchedSearch: 19, uniqueUser: 56 },
  { timeLabel: "18:00", totalKeywords: 70, totalHit: 86, matchSearched: 65, notMatchedSearch: 21, uniqueUser: 64 },
  { timeLabel: "20:00", totalKeywords: 76, totalHit: 92, matchSearched: 70, notMatchedSearch: 22, uniqueUser: 72 },
  { timeLabel: "22:00", totalKeywords: 52, totalHit: 64, matchSearched: 48, notMatchedSearch: 16, uniqueUser: 42 },
];

export const MOCK_HOURLY_SERIES: SplineDataPoint[] = [
  { timeLabel: "10m", totalKeywords: 11, totalHit: 14, matchSearched: 10, notMatchedSearch: 4, uniqueUser: 9 },
  { timeLabel: "20m", totalKeywords: 17, totalHit: 22, matchSearched: 16, notMatchedSearch: 6, uniqueUser: 14 },
  { timeLabel: "30m", totalKeywords: 24, totalHit: 31, matchSearched: 23, notMatchedSearch: 8, uniqueUser: 20 },
  { timeLabel: "40m", totalKeywords: 22, totalHit: 28, matchSearched: 20, notMatchedSearch: 8, uniqueUser: 18 },
  { timeLabel: "50m", totalKeywords: 29, totalHit: 36, matchSearched: 27, notMatchedSearch: 9, uniqueUser: 24 },
  { timeLabel: "Now", totalKeywords: 34, totalHit: 42, matchSearched: 32, notMatchedSearch: 10, uniqueUser: 29 },
];

export const getSeriesByGranularity = (granularity: TimeGranularity): SplineDataPoint[] => {
  switch (granularity) {
    case "daily":
      return MOCK_DAILY_SERIES;
    case "weekly":
      return MOCK_WEEKLY_SERIES;
    case "monthly":
    default:
      return MOCK_MONTHLY_SERIES;
  }
};

export const MOCK_KEYWORD_ROWS: KeywordAnalyticsRow[] = [
  {
    id: "kw-1",
    keyword: "Arduino Uno R3",
    hits: 680,
    resultsCount: 24,
    conversionRate: "12.4%",
    matchStatus: "match",
    lastSearched: "10 mins ago",
    category: "Microcontrollers",
  },
  {
    id: "kw-2",
    keyword: "ESP32-CAM WiFi Module",
    hits: 540,
    resultsCount: 16,
    conversionRate: "9.8%",
    matchStatus: "match",
    lastSearched: "25 mins ago",
    category: "IoT & Wireless",
  },
  {
    id: "kw-3",
    keyword: "SG90 Micro Servo 9g",
    hits: 490,
    resultsCount: 18,
    conversionRate: "8.5%",
    matchStatus: "match",
    lastSearched: "42 mins ago",
    category: "Motors & Servos",
  },
  {
    id: "kw-4",
    keyword: "Raspberry Pi 5 8GB",
    hits: 420,
    resultsCount: 0,
    conversionRate: "0.0%",
    matchStatus: "not-match",
    lastSearched: "1 hr ago",
    category: "SBCs",
  },
  {
    id: "kw-5",
    keyword: "HC-SR04 Ultrasonic",
    hits: 380,
    resultsCount: 32,
    conversionRate: "7.2%",
    matchStatus: "match",
    lastSearched: "1 hr ago",
    category: "Sensors",
  },
  {
    id: "kw-6",
    keyword: "STM32F401 Black Pill",
    hits: 310,
    resultsCount: 12,
    conversionRate: "6.8%",
    matchStatus: "match",
    lastSearched: "2 hrs ago",
    category: "Dev Boards",
  },
  {
    id: "kw-7",
    keyword: "L298N Motor Driver Module",
    hits: 280,
    resultsCount: 20,
    conversionRate: "5.4%",
    matchStatus: "match",
    lastSearched: "3 hrs ago",
    category: "Drivers",
  },
  {
    id: "kw-8",
    keyword: "LiPo 3S 2200mAh 30C",
    hits: 240,
    resultsCount: 0,
    conversionRate: "0.0%",
    matchStatus: "not-match",
    lastSearched: "4 hrs ago",
    category: "Batteries",
  },
  {
    id: "kw-9",
    keyword: "16x2 I2C Blue LCD",
    hits: 220,
    resultsCount: 14,
    conversionRate: "4.9%",
    matchStatus: "match",
    lastSearched: "5 hrs ago",
    category: "Displays",
  },
  {
    id: "kw-10",
    keyword: "MB102 Breadboard 830",
    hits: 190,
    resultsCount: 28,
    conversionRate: "3.8%",
    matchStatus: "match",
    lastSearched: "6 hrs ago",
    category: "Accessories",
  },
];

export const MOCK_USER_SUMMARY_ROWS: UserSummaryRow[] = [
  {
    userId: "USR-9021",
    userName: "Md. Tanvir Hasan",
    queryCount: 14,
    lastKeyword: "ESP32-CAM WiFi Module",
    matchedCount: 12,
    converted: true,
    timestamp: "10 mins ago",
  },
  {
    userId: "USR-9022",
    userName: "Farhan Ahmed",
    queryCount: 9,
    lastKeyword: "Arduino Uno R3",
    matchedCount: 9,
    converted: true,
    timestamp: "35 mins ago",
  },
  {
    userId: "USR-9023",
    userName: "Shakil Chowdhury",
    queryCount: 6,
    lastKeyword: "Raspberry Pi 5 8GB",
    matchedCount: 0,
    converted: false,
    timestamp: "1 hr ago",
  },
  {
    userId: "USR-9024",
    userName: "Nusrat Jahan",
    queryCount: 11,
    lastKeyword: "SG90 Micro Servo 9g",
    matchedCount: 10,
    converted: true,
    timestamp: "2 hrs ago",
  },
  {
    userId: "USR-9025",
    userName: "Rakibul Islam",
    queryCount: 4,
    lastKeyword: "LiPo 3S 2200mAh 30C",
    matchedCount: 0,
    converted: false,
    timestamp: "4 hrs ago",
  },
];
