export type ExpensePaymentStatus = 'PAID' | 'PENDING';
export type ExpenseFrequency = 'ONE_TIME' | 'MONTHLY_RECURRING';
export type GroupingMode = 'day' | 'month' | 'year';
export type TimeframeFilter =
  | 'today'
  | 'this_week'
  | 'this_month'
  | 'last_month'
  | 'this_quarter'
  | 'this_year'
  | 'last_year'
  | 'custom';

export type ViewTab = 'all_report' | 'this_month' | 'summary';

export type SortOption =
  | 'newest'
  | 'oldest'
  | 'amount_desc'
  | 'amount_asc'
  | 'category_asc'
  | 'category_desc'
  | 'pending_first'
  | 'paid_first';

export interface ExpenseCategory {
  id: string;
  name: string;
  slug: string;
  isCore: boolean;
  isAutoCalculated: boolean;
  isRevenue?: boolean;
  isSummary?: boolean;
  isDisabled?: boolean;
  displayOrder: number;
}

export interface ExpenseEntry {
  id: string;
  categoryId: string;
  categoryName: string;
  title: string;
  amountBDT: number;
  expenseDate: string; // YYYY-MM-DD
  status: ExpensePaymentStatus;
  isRecurring?: boolean;
  notes?: string;
  orderId?: string;
  createdAt: string;
}

export interface FinancialKpiCard {
  id: string;
  label: string;
  value: string;
  numericValue: number;
  changePercentage: string;
  isPositiveTrend: boolean;
  trendColor: string;
  comparisonCount: string;
  isTranslucent?: boolean;
}

export interface MatrixColumn {
  id: string;
  label: string;
  dateKey: string;
  isLatest: boolean;
  totalRevenue: number;
  totalExpense: number;
  netProfitLoss: number;
}

export interface MatrixCellData {
  categoryId: string;
  columnId: string;
  paidAmountBDT: number;
  pendingAmountBDT: number;
  hasPending: boolean;
  entriesCount: number;
}

export interface CategoryBreakdownItem {
  categoryId: string;
  categoryName: string;
  totalAmountBDT: number;
  percentageShare: number;
  color: string;
}

export interface FinancialSummaryReport {
  estimateRevenue: number;
  totalDiscount: number;
  netRevenue: number;
  totalExpense: number;
  estimateProfitLoss: number;
  profitLossMarginPercent: number;
  totalShareCount: number;
  totalMessageCallCount: number;
}
