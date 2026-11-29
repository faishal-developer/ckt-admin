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
  { timeLabel: "Jan", totalSearch: 45, uniqueUser: 25, totalKeywords: 35 },
  { timeLabel: "Feb", totalSearch: 52, uniqueUser: 28, totalKeywords: 40 },
  { timeLabel: "Mar", totalSearch: 68, uniqueUser: 42, totalKeywords: 55 },
  { timeLabel: "Apr", totalSearch: 60, uniqueUser: 38, totalKeywords: 48 },
  { timeLabel: "May", totalSearch: 75, uniqueUser: 50, totalKeywords: 62 },
  { timeLabel: "Jun", totalSearch: 88, uniqueUser: 65, totalKeywords: 70 },
  { timeLabel: "Jul", totalSearch: 70, uniqueUser: 48, totalKeywords: 58 },
  { timeLabel: "Aug", totalSearch: 82, uniqueUser: 55, totalKeywords: 64 },
  { timeLabel: "Sep", totalSearch: 95, uniqueUser: 72, totalKeywords: 78 },
  { timeLabel: "Oct", totalSearch: 78, uniqueUser: 58, totalKeywords: 66 },
  { timeLabel: "Nov", totalSearch: 85, uniqueUser: 62, totalKeywords: 72 },
  { timeLabel: "Dec", totalSearch: 98, uniqueUser: 80, totalKeywords: 88 },
];

export const MOCK_MONTHLY_SERIES: SplineDataPoint[] = [
  { timeLabel: "Day 1", totalSearch: 35, uniqueUser: 20, totalKeywords: 28 },
  { timeLabel: "Day 3", totalSearch: 48, uniqueUser: 30, totalKeywords: 36 },
  { timeLabel: "Day 6", totalSearch: 62, uniqueUser: 40, totalKeywords: 50 },
  { timeLabel: "Day 9", totalSearch: 55, uniqueUser: 35, totalKeywords: 44 },
  { timeLabel: "Day 12", totalSearch: 70, uniqueUser: 48, totalKeywords: 58 },
  { timeLabel: "Day 15", totalSearch: 82, uniqueUser: 60, totalKeywords: 68 },
  { timeLabel: "Day 18", totalSearch: 68, uniqueUser: 45, totalKeywords: 54 },
  { timeLabel: "Day 21", totalSearch: 78, uniqueUser: 52, totalKeywords: 64 },
  { timeLabel: "Day 24", totalSearch: 90, uniqueUser: 68, totalKeywords: 74 },
  { timeLabel: "Day 27", totalSearch: 74, uniqueUser: 50, totalKeywords: 60 },
  { timeLabel: "Day 29", totalSearch: 86, uniqueUser: 64, totalKeywords: 70 },
  { timeLabel: "Day 31", totalSearch: 92, uniqueUser: 72, totalKeywords: 80 },
];

export const MOCK_WEEKLY_SERIES: SplineDataPoint[] = [
  { timeLabel: "W1", totalSearch: 40, uniqueUser: 24, totalKeywords: 32 },
  { timeLabel: "W2", totalSearch: 55, uniqueUser: 34, totalKeywords: 42 },
  { timeLabel: "W3", totalSearch: 72, uniqueUser: 46, totalKeywords: 58 },
  { timeLabel: "W4", totalSearch: 64, uniqueUser: 40, totalKeywords: 50 },
  { timeLabel: "W5", totalSearch: 78, uniqueUser: 52, totalKeywords: 62 },
  { timeLabel: "W6", totalSearch: 85, uniqueUser: 60, totalKeywords: 68 },
  { timeLabel: "W7", totalSearch: 70, uniqueUser: 48, totalKeywords: 56 },
  { timeLabel: "W8", totalSearch: 80, uniqueUser: 54, totalKeywords: 65 },
  { timeLabel: "W9", totalSearch: 92, uniqueUser: 70, totalKeywords: 76 },
  { timeLabel: "W10", totalSearch: 82, uniqueUser: 58, totalKeywords: 68 },
  { timeLabel: "W11", totalSearch: 88, uniqueUser: 65, totalKeywords: 72 },
  { timeLabel: "W12", totalSearch: 96, uniqueUser: 78, totalKeywords: 84 },
];

export const MOCK_DAILY_SERIES: SplineDataPoint[] = [
  { timeLabel: "00:00", totalSearch: 18, uniqueUser: 10, totalKeywords: 14 },
  { timeLabel: "02:00", totalSearch: 12, uniqueUser: 6, totalKeywords: 10 },
  { timeLabel: "04:00", totalSearch: 10, uniqueUser: 5, totalKeywords: 8 },
  { timeLabel: "06:00", totalSearch: 25, uniqueUser: 15, totalKeywords: 20 },
  { timeLabel: "08:00", totalSearch: 58, uniqueUser: 38, totalKeywords: 46 },
  { timeLabel: "10:00", totalSearch: 82, uniqueUser: 60, totalKeywords: 68 },
  { timeLabel: "12:00", totalSearch: 94, uniqueUser: 74, totalKeywords: 78 },
  { timeLabel: "14:00", totalSearch: 88, uniqueUser: 68, totalKeywords: 72 },
  { timeLabel: "16:00", totalSearch: 76, uniqueUser: 56, totalKeywords: 62 },
  { timeLabel: "18:00", totalSearch: 86, uniqueUser: 64, totalKeywords: 70 },
  { timeLabel: "20:00", totalSearch: 92, uniqueUser: 72, totalKeywords: 76 },
  { timeLabel: "22:00", totalSearch: 64, uniqueUser: 42, totalKeywords: 52 },
];

export const getSeriesByGranularity = (granularity: TimeGranularity): SplineDataPoint[] => {
  switch (granularity) {
    case "daily":
      return MOCK_DAILY_SERIES;
    case "weekly":
      return MOCK_WEEKLY_SERIES;
    case "monthly":
      return MOCK_MONTHLY_SERIES;
    case "yearly":
      return MOCK_YEARLY_SERIES;
    default:
      return MOCK_YEARLY_SERIES;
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
