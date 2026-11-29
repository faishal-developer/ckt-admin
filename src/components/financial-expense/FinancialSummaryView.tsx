'use client';

import React from 'react';
import { Download } from 'lucide-react';
import {
  CategoryBreakdownItem,
  ExpenseCategory,
  ExpenseEntry,
  MatrixColumn,
} from './types';
import { formatBDT, getCategoryBreakdown } from './financialEngine';

interface FinancialSummaryViewProps {
  categories: ExpenseCategory[];
  columns: MatrixColumn[];
  entries: ExpenseEntry[];
  onExportCsv: () => void;
}

export const FinancialSummaryView: React.FC<FinancialSummaryViewProps> = ({
  categories,
  columns,
  entries,
  onExportCsv,
}) => {
  const breakdown: CategoryBreakdownItem[] = getCategoryBreakdown(categories, entries);
  const maxBarValue = Math.max(
    ...columns.map((c) => Math.max(c.totalRevenue, c.totalExpense, Math.abs(c.netProfitLoss))),
    1000
  );

  return (
    <div className="w-full space-y-6">
      {/* Top Header & Export Action */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-[20px] font-bold text-[#494949]">
            Financial Health &amp; Analytics Summary
          </h2>
          <p className="text-[12px] text-[#777777] mt-0.5">
            Visual trends comparing revenue, operational expenses, and net profit margins.
          </p>
        </div>

        <button
          type="button"
          onClick={onExportCsv}
          className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1877F2] hover:bg-[#166fe5] text-white text-[12.5px] font-semibold shadow-xs transition-colors cursor-pointer"
        >
          <Download className="w-4 h-4" />
          <span>Export Report (CSV)</span>
        </button>
      </div>

      {/* Two-Column Analytics Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Revenue vs Expense vs Profit Bar Chart (7 cols) */}
        <div className="lg:col-span-7 bg-white rounded-[6px] border border-[#9CA3AF] p-5 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-[14px] font-bold text-[#333333]">
              Revenue vs. Expense vs. Net Profit
            </h3>
            {/* Chart Legend */}
            <div className="flex items-center gap-3 text-[11px] font-medium text-[#666666]">
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-[#1877F2]" />
                Revenue
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-[#FB923C]" />
                Expense
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2.5 h-2.5 rounded-full bg-[#25D366]" />
                Profit
              </span>
            </div>
          </div>

          {/* Comparative Vertical Bar Chart Container */}
          <div className="h-[260px] flex items-end gap-6 pt-6 pb-2 px-3 border-b border-[#E2E8F0] overflow-x-auto scrollbar-thin">
            {columns.map((col) => {
              const revHeight = Math.max(8, Math.round((col.totalRevenue / maxBarValue) * 200));
              const expHeight = Math.max(8, Math.round((col.totalExpense / maxBarValue) * 200));
              const isProfit = col.netProfitLoss >= 0;
              const profitHeight = Math.max(
                6,
                Math.round((Math.abs(col.netProfitLoss) / maxBarValue) * 200)
              );

              return (
                <div
                  key={col.id}
                  className="flex flex-col items-center gap-2 min-w-[90px] flex-1 group"
                >
                  <div className="w-full flex items-end justify-center gap-1.5 h-[200px]">
                    {/* Revenue Bar */}
                    <div
                      className="w-5 bg-[#1877F2] rounded-t-[3px] hover:opacity-90 transition-all cursor-pointer relative"
                      style={{ height: `${revHeight}px` }}
                      title={`Revenue: ${formatBDT(col.totalRevenue)}`}
                    />
                    {/* Expense Bar */}
                    <div
                      className="w-5 bg-[#FB923C] rounded-t-[3px] hover:opacity-90 transition-all cursor-pointer relative"
                      style={{ height: `${expHeight}px` }}
                      title={`Expense: ${formatBDT(col.totalExpense)}`}
                    />
                    {/* Profit/Loss Bar */}
                    <div
                      className={`w-5 ${isProfit ? 'bg-[#25D366]' : 'bg-[#FF3300]'} rounded-t-[3px] hover:opacity-90 transition-all cursor-pointer relative`}
                      style={{ height: `${profitHeight}px` }}
                      title={`Net ${isProfit ? 'Profit' : 'Loss'}: ${formatBDT(col.netProfitLoss)}`}
                    />
                  </div>
                  {/* Period Label */}
                  <span className="text-[11px] font-semibold text-[#4D4D4D] text-center truncate w-full">
                    {col.label.split(',')[0]}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-between text-[11px] text-[#808080]">
            <span>Values rendered in Bangladeshi Taka (BDT)</span>
            <span>Hover bars for exact amounts</span>
          </div>
        </div>

        {/* Right: Expense Breakdown by Category (5 cols) */}
        <div className="lg:col-span-5 bg-white rounded-[6px] border border-[#9CA3AF] p-5 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-[14px] font-bold text-[#333333]">
              Expense Distribution by Category
            </h3>
            <span className="text-[11px] text-[#808080]">Top Spends</span>
          </div>

          {/* Category Progress Bars */}
          <div className="space-y-3.5 max-h-[260px] overflow-y-auto pr-1 scrollbar-thin">
            {breakdown.length === 0 ? (
              <p className="text-[12px] text-[#808080] py-6 text-center">
                No recorded operational expenses in this period.
              </p>
            ) : (
              breakdown.map((item) => (
                <div key={item.categoryId} className="space-y-1">
                  <div className="flex items-center justify-between text-[11.5px]">
                    <div className="flex items-center gap-1.5 truncate max-w-[200px]">
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="font-semibold text-[#4D4D4D] truncate">
                        {item.categoryName}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 font-mono shrink-0">
                      <span className="font-bold text-[#333333]">
                        {formatBDT(item.totalAmountBDT)}
                      </span>
                      <span className="text-[#808080] text-[10.5px]">
                        ({item.percentageShare}%)
                      </span>
                    </div>
                  </div>

                  {/* Progress Bar Track */}
                  <div className="w-full h-1.5 bg-[#E2E8F0] rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${item.percentageShare}%`,
                        backgroundColor: item.color,
                      }}
                    />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
