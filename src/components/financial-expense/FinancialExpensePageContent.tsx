'use client';

import React, { useMemo, useState } from 'react';
import {
  ExpenseCategory,
  ExpenseEntry,
  ExpensePaymentStatus,
  GroupingMode,
  MatrixColumn,
  SortOption,
  TimeframeFilter,
  ViewTab,
} from './types';
import { DEFAULT_EXPENSE_CATEGORIES } from './defaultCategories';
import { INITIAL_EXPENSE_ENTRIES } from './mockFinancialData';
import {
  buildMatrixColumns,
  generateFinancialKpiCards,
  getMatrixCellData,
} from './financialEngine';
import { FinancialHeroBanner } from './FinancialHeroBanner';
import { FinancialFilterBar } from './FinancialFilterBar';
import { ExpenseLedgerMatrixTable } from './ExpenseLedgerMatrixTable';
import { FinancialSummaryView } from './FinancialSummaryView';
import { AddCostingModal } from './AddCostingModal';
import { CellDrilldownDrawer } from './CellDrilldownDrawer';

export const FinancialExpensePageContent: React.FC = () => {
  const [categories, setCategories] = useState<ExpenseCategory[]>(
    DEFAULT_EXPENSE_CATEGORIES
  );
  const [entries, setEntries] = useState<ExpenseEntry[]>(INITIAL_EXPENSE_ENTRIES);

  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [activeTab, setActiveTab] = useState<ViewTab>('all_report');
  const [timeframe, setTimeframe] = useState<TimeframeFilter>('this_month');
  const [grouping, setGrouping] = useState<GroupingMode>('month');

  const [isAddCostingOpen, setIsAddCostingOpen] = useState(false);
  const [drilldownCategory, setDrilldownCategory] = useState<ExpenseCategory | null>(
    null
  );
  const [drilldownColumn, setDrilldownColumn] = useState<MatrixColumn | null>(null);

  // Filter entries based on search & view tab
  const filteredEntries = useMemo(() => {
    let list = [...entries];

    // If 'This Month Expense' tab is active, filter to the latest/current month
    if (activeTab === 'this_month') {
      const now = new Date();
      const currentMonthKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
      const hasCurrentMonth = list.some((e) => e.expenseDate.startsWith(currentMonthKey));
      const targetMonthKey = hasCurrentMonth
        ? currentMonthKey
        : [...list]
            .map((e) => e.expenseDate.slice(0, 7))
            .sort((a, b) => b.localeCompare(a))[0];
      if (targetMonthKey) {
        list = list.filter((e) => e.expenseDate.startsWith(targetMonthKey));
      }
    }

    // Filter by keyword search (title, category name, notes)
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      list = list.filter(
        (e) =>
          e.title.toLowerCase().includes(q) ||
          e.categoryName.toLowerCase().includes(q) ||
          (e.notes && e.notes.toLowerCase().includes(q))
      );
    }

    // Sort entries
    list.sort((a, b) => {
      switch (sortBy) {
        case 'newest':
          return b.expenseDate.localeCompare(a.expenseDate);
        case 'oldest':
          return a.expenseDate.localeCompare(b.expenseDate);
        case 'amount_desc':
          return b.amountBDT - a.amountBDT;
        case 'amount_asc':
          return a.amountBDT - b.amountBDT;
        case 'category_asc':
          return a.categoryName.localeCompare(b.categoryName);
        case 'category_desc':
          return b.categoryName.localeCompare(a.categoryName);
        case 'pending_first':
          return a.status === 'PENDING' ? -1 : 1;
        case 'paid_first':
          return a.status === 'PAID' ? -1 : 1;
        default:
          return 0;
      }
    });

    return list;
  }, [entries, activeTab, searchTerm, sortBy]);

  // Derived Matrix Columns
  const matrixColumns = useMemo(() => {
    return buildMatrixColumns(filteredEntries, grouping);
  }, [filteredEntries, grouping]);

  // Derived 8 KPI Cards
  const kpiCards = useMemo(() => {
    return generateFinancialKpiCards(filteredEntries);
  }, [filteredEntries]);

  // Handle adding an entry
  const handleAddEntry = (entryData: Omit<ExpenseEntry, 'id' | 'createdAt'>) => {
    const newEntry: ExpenseEntry = {
      ...entryData,
      id: `exp-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setEntries((prev) => [newEntry, ...prev]);
  };

  // Handle creating a custom category
  const handleCreateCustomCategory = (name: string): ExpenseCategory => {
    const newCat: ExpenseCategory = {
      id: `cat-custom-${Date.now()}`,
      name: `${name} *`,
      slug: name.toLowerCase().replace(/\s+/g, '-'),
      isCore: false,
      isAutoCalculated: false,
      displayOrder: categories.length + 1,
    };
    setCategories((prev) => [...prev, newCat]);
    return newCat;
  };

  // Handle cell click
  const handleCellClick = (category: ExpenseCategory, column: MatrixColumn) => {
    setDrilldownCategory(category);
    setDrilldownColumn(column);
  };

  // Toggle status of a specific entry
  const handleToggleEntryStatus = (entryId: string) => {
    setEntries((prev) =>
      prev.map((e) =>
        e.id === entryId
          ? { ...e, status: e.status === 'PAID' ? 'PENDING' : 'PAID' }
          : e
      )
    );
  };

  // Delete a specific entry
  const handleDeleteEntry = (entryId: string) => {
    setEntries((prev) => prev.filter((e) => e.id !== entryId));
  };

  // Quick add to specific cell
  const handleAddEntryToCell = (
    title: string,
    amount: number,
    status: ExpensePaymentStatus
  ) => {
    if (!drilldownCategory || !drilldownColumn) return;
    const dateVal =
      drilldownColumn.dateKey.length === 10
        ? drilldownColumn.dateKey
        : `${drilldownColumn.dateKey}-01`;

    handleAddEntry({
      categoryId: drilldownCategory.id,
      categoryName: drilldownCategory.name,
      title,
      amountBDT: amount,
      expenseDate: dateVal,
      status,
    });
  };

  // CSV Export
  const handleExportCsv = () => {
    const headers = ['Category', ...matrixColumns.map((c) => `"${c.label}"`)];
    const rows = categories.map((cat) => {
      const vals = matrixColumns.map((col) => {
        const cell = getMatrixCellData(cat.id, col, entries);
        return cell.paidAmountBDT + (cell.hasPending ? ` (Pending: ${cell.pendingAmountBDT})` : '');
      });
      return [`"${cat.name.replace(/\s*\*/g, '')}"`, ...vals].join(',');
    });

    const csvContent =
      'data:text/csv;charset=utf-8,' +
      [headers.join(','), ...rows].join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `financial_expense_report_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="w-full max-w-[1240px] mx-auto p-4 md:p-6 space-y-5">
      {/* Top Hero Overview Banner & 8 KPI Grid */}
      <FinancialHeroBanner cards={kpiCards} />

      {/* Filter, Search, Sort & Action Control Bar */}
      <FinancialFilterBar
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        sortBy={sortBy}
        onSortChange={setSortBy}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        timeframe={timeframe}
        onTimeframeChange={setTimeframe}
        grouping={grouping}
        onGroupingChange={setGrouping}
        onOpenAddCosting={() => setIsAddCostingOpen(true)}
      />

      {/* Tab View Switching: Matrix Table vs. Summary Charts */}
      {activeTab === 'summary' ? (
        <FinancialSummaryView
          categories={categories}
          columns={matrixColumns}
          entries={filteredEntries}
          onExportCsv={handleExportCsv}
        />
      ) : (
        <ExpenseLedgerMatrixTable
          categories={categories}
          columns={matrixColumns}
          entries={filteredEntries}
          onCellClick={handleCellClick}
        />
      )}

      {/* '+ Add Costing' Modal Form */}
      <AddCostingModal
        isOpen={isAddCostingOpen}
        onClose={() => setIsAddCostingOpen(false)}
        categories={categories}
        onAddEntry={handleAddEntry}
        onCreateCustomCategory={handleCreateCustomCategory}
      />

      {/* Cell Drill-Down Drawer */}
      <CellDrilldownDrawer
        category={drilldownCategory}
        column={drilldownColumn}
        entries={entries}
        onClose={() => {
          setDrilldownCategory(null);
          setDrilldownColumn(null);
        }}
        onToggleStatus={handleToggleEntryStatus}
        onDeleteEntry={handleDeleteEntry}
        onAddEntryToCell={handleAddEntryToCell}
      />
    </div>
  );
};
