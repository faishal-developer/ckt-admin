import {
  CategoryBreakdownItem,
  ExpenseCategory,
  ExpenseEntry,
  FinancialKpiCard,
  GroupingMode,
  MatrixCellData,
  MatrixColumn,
} from './types';

export function formatBDT(amount: number): string {
  const formatted = new Intl.NumberFormat('en-IN').format(Math.round(amount));
  return `${formatted} BDT`;
}

export function formatNumber(val: number): string {
  return new Intl.NumberFormat('en-IN').format(val);
}

const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

/**
 * Derives dynamic matrix columns from expense entries based on selected grouping mode.
 */
export function buildMatrixColumns(
  entries: ExpenseEntry[],
  grouping: GroupingMode
): MatrixColumn[] {
  const groupsMap = new Map<string, { label: string; dateKey: string; entries: ExpenseEntry[] }>();

  entries.forEach((e) => {
    const parts = e.expenseDate.split('-');
    const year = parts[0];
    const monthIndex = parseInt(parts[1], 10) - 1;
    const day = parts[2] ? parseInt(parts[2], 10) : 1;
    const monthName = MONTH_NAMES[monthIndex] || 'January';

    let key = '';
    let label = '';

    if (grouping === 'day') {
      key = e.expenseDate;
      label = `${day} ${monthName}, ${year}`;
    } else if (grouping === 'year') {
      key = year;
      label = year;
    } else {
      // Month: show clean month heading (e.g., "December", "November", "October")
      key = `${year}-${parts[1]}`;
      label = monthName;
    }

    if (!groupsMap.has(key)) {
      groupsMap.set(key, { label, dateKey: key, entries: [] });
    }
    groupsMap.get(key)!.entries.push(e);
  });

  // Sort descending by dateKey
  const sortedKeys = Array.from(groupsMap.keys()).sort((a, b) => b.localeCompare(a));

  return sortedKeys.map((key, idx) => {
    const group = groupsMap.get(key)!;
    let rev = 0;
    let exp = 0;

    group.entries.forEach((entry) => {
      if (entry.categoryId === 'cat-rev-total') {
        rev += entry.amountBDT;
      } else {
        exp += entry.amountBDT;
      }
    });

    return {
      id: `col-${key}`,
      label: group.label,
      dateKey: key,
      isLatest: idx === 0,
      totalRevenue: rev,
      totalExpense: exp,
      netProfitLoss: rev - exp,
    };
  });
}

/**
 * Computes cell values for a given category and column.
 */
export function getMatrixCellData(
  categoryId: string,
  column: MatrixColumn,
  entries: ExpenseEntry[]
): MatrixCellData {
  const matched = entries.filter((e) => {
    const inCat = e.categoryId === categoryId;
    if (!inCat) return false;

    if (column.dateKey.length === 10) {
      // Day match: YYYY-MM-DD
      return e.expenseDate === column.dateKey;
    } else if (column.dateKey.length === 4) {
      // Year match: YYYY
      return e.expenseDate.startsWith(column.dateKey);
    } else {
      // Month match: YYYY-MM
      return e.expenseDate.startsWith(column.dateKey);
    }
  });

  let paid = 0;
  let pending = 0;
  let hasPending = false;

  matched.forEach((m) => {
    if (m.status === 'PAID') {
      paid += m.amountBDT;
    } else {
      pending += m.amountBDT;
      hasPending = true;
    }
  });

  return {
    categoryId,
    columnId: column.id,
    paidAmountBDT: paid,
    pendingAmountBDT: pending,
    hasPending,
    entriesCount: matched.length,
  };
}

/**
 * Generates the 8 KPI Cards from active filtered entries.
 */
export function generateFinancialKpiCards(entries: ExpenseEntry[]): FinancialKpiCard[] {
  let grossRev = 0;
  let totalExp = 0;

  entries.forEach((e) => {
    if (e.categoryId === 'cat-rev-total') {
      grossRev += e.amountBDT;
    } else {
      totalExp += e.amountBDT;
    }
  });

  const totalDiscount = Math.round(grossRev * 0.074); // ~7.4% promotional discount
  const netRev = Math.max(0, grossRev - totalDiscount);
  const profitLoss = netRev - totalExp;
  const marginPercent = netRev > 0 ? ((profitLoss / netRev) * 100).toFixed(1) : '0.0';
  const isProfitable = profitLoss >= 0;

  return [
    {
      id: 'estimate-revenue',
      label: 'Estimate Revenue',
      value: formatBDT(grossRev),
      numericValue: grossRev,
      changePercentage: '+12.88%',
      isPositiveTrend: true,
      trendColor: '#25D366',
      comparisonCount: '583',
    },
    {
      id: 'total-discount',
      label: 'Total Discount',
      value: formatBDT(totalDiscount),
      numericValue: totalDiscount,
      changePercentage: '+4.50%',
      isPositiveTrend: true,
      trendColor: '#25D366',
      comparisonCount: '583',
    },
    {
      id: 'net-revenue',
      label: 'Net Revenue',
      value: formatBDT(netRev),
      numericValue: netRev,
      changePercentage: '+13.50%',
      isPositiveTrend: true,
      trendColor: '#25D366',
      comparisonCount: '583',
    },
    {
      id: 'total-expense',
      label: 'Total Expense',
      value: formatBDT(totalExp),
      numericValue: totalExp,
      changePercentage: '8.50%',
      isPositiveTrend: false,
      trendColor: '#FF3300',
      comparisonCount: '583',
    },
    {
      id: 'estimate-profit-loss',
      label: 'Estimate Loss/Profit',
      value: `${isProfitable ? '+' : ''}${formatBDT(profitLoss)}`,
      numericValue: profitLoss,
      changePercentage: isProfitable ? '+28.4%' : '-15.2%',
      isPositiveTrend: isProfitable,
      trendColor: isProfitable ? '#25D366' : '#FF3300',
      comparisonCount: '583',
      isTranslucent: true,
    },
    {
      id: 'profit-loss-margin',
      label: 'Loss/Profit Margin',
      value: `${marginPercent}%`,
      numericValue: Number(marginPercent),
      changePercentage: '+3.2%',
      isPositiveTrend: true,
      trendColor: '#25D366',
      comparisonCount: '583',
      isTranslucent: true,
    },
    {
      id: 'share-conversions',
      label: 'Share',
      value: '1,250',
      numericValue: 1250,
      changePercentage: '+8.2%',
      isPositiveTrend: true,
      trendColor: '#25D366',
      comparisonCount: '583',
      isTranslucent: true,
    },
    {
      id: 'message-call-inquiries',
      label: 'Message/Call',
      value: '3,420',
      numericValue: 3420,
      changePercentage: '+5.1%',
      isPositiveTrend: true,
      trendColor: '#25D366',
      comparisonCount: '583',
      isTranslucent: true,
    },
  ];
}

const CATEGORY_COLORS = [
  '#1877F2',
  '#00C9FF',
  '#92FE9D',
  '#FB923C',
  '#EAB308',
  '#6366F1',
  '#FE549E',
  '#10B981',
  '#A855F7',
  '#EC4899',
  '#3B82F6',
  '#F59E0B',
];

/**
 * Calculates category-wise expense distribution for summary charts.
 */
export function getCategoryBreakdown(
  categories: ExpenseCategory[],
  entries: ExpenseEntry[]
): CategoryBreakdownItem[] {
  const expenseCats = categories.filter((c) => !c.isRevenue && !c.isSummary && !c.isDisabled);
  const totalsMap = new Map<string, number>();
  let overallExpense = 0;

  expenseCats.forEach((c) => totalsMap.set(c.id, 0));

  entries.forEach((e) => {
    if (totalsMap.has(e.categoryId)) {
      totalsMap.set(e.categoryId, (totalsMap.get(e.categoryId) || 0) + e.amountBDT);
      overallExpense += e.amountBDT;
    }
  });

  return expenseCats
    .map((c, i) => {
      const amount = totalsMap.get(c.id) || 0;
      const share = overallExpense > 0 ? (amount / overallExpense) * 100 : 0;
      return {
        categoryId: c.id,
        categoryName: c.name.replace(/\s*\*/g, ''),
        totalAmountBDT: amount,
        percentageShare: Number(share.toFixed(1)),
        color: CATEGORY_COLORS[i % CATEGORY_COLORS.length],
      };
    })
    .filter((item) => item.totalAmountBDT > 0)
    .sort((a, b) => b.totalAmountBDT - a.totalAmountBDT);
}
