'use client';

import React from 'react';
import {
  ExpenseCategory,
  ExpenseEntry,
  MatrixColumn,
} from './types';
import { formatBDT, getMatrixCellData } from './financialEngine';

interface ExpenseLedgerMatrixTableProps {
  categories: ExpenseCategory[];
  columns: MatrixColumn[];
  entries: ExpenseEntry[];
  onCellClick: (category: ExpenseCategory, column: MatrixColumn) => void;
}

export const ExpenseLedgerMatrixTable: React.FC<ExpenseLedgerMatrixTableProps> = ({
  categories,
  columns,
  entries,
  onCellClick,
}) => {
  return (
    <div className="w-full space-y-3">
      {/* Section Heading */}
      <div className="flex items-center justify-between">
        <h2 className="text-[22px] font-bold text-[#494949] tracking-tight">
          Expense
        </h2>
        <span className="text-[12px] text-[#808080]">
          * Denotes core tracked and auto-synchronized financial categories
        </span>
      </div>

      {/* Matrix Table Container */}
      <div className="w-full bg-white rounded-[6px] border border-slate-200 shadow-xs overflow-hidden">
        <div className="overflow-x-auto scrollbar-thin">
          <table className="w-full border-collapse text-left min-w-[900px]">
            {/* Table Header */}
            <thead>
              <tr className="border-b border-slate-200">
                {/* Sticky Left Column Header (410px, #DBE5FF) */}
                <th className="sticky left-0 z-20 w-[380px] md:w-[410px] min-w-[340px] bg-[#DBE5FF] px-4 py-3 text-[13px] font-bold text-[#1877F2] border-r border-slate-200">
                  Category / Operational Costing
                </th>

                {/* Dynamic Period Columns */}
                {columns.map((col) => (
                  <th
                    key={col.id}
                    className="min-w-[170px] bg-[#1877F2] px-4 py-3 text-[12.5px] font-bold text-white text-right border-r border-white/30 last:border-r-0 whitespace-nowrap"
                  >
                    {col.label}
                  </th>
                ))}
              </tr>
            </thead>

            {/* Table Body */}
            <tbody className="text-[12.5px] text-[#4D4D4D]">
              {/* Category Rows */}
              {categories.map((cat) => {
                const isCore = cat.isCore;
                const isRevenue = cat.isRevenue;
                const isDisabled = cat.isDisabled;

                return (
                  <tr
                    key={cat.id}
                    className="border-b border-slate-300/20 hover:bg-[#F9FAFB] transition-colors"
                  >
                    {/* Sticky Left Category Cell */}
                    <td className="sticky left-0 z-10 bg-[#DBE5FF] px-4 py-2.5 font-medium border-r border-slate-200">
                      <div className="flex items-center justify-between gap-2">
                        <span className={isRevenue ? 'font-bold text-[#1877F2]' : 'text-[#333333]'}>
                          {cat.name.replace(/\s*\*/g, '')}
                          {isCore && <span className="text-[#FF3300] font-bold ml-1">*</span>}
                        </span>

                        {isDisabled && (
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-white text-[#777777] border border-slate-200">
                            Coming Soon
                          </span>
                        )}
                      </div>
                    </td>

                    {/* Column Cells */}
                    {columns.map((col) => {
                      const cell = getMatrixCellData(cat.id, col, entries);
                      const bgHighlight = col.isLatest ? 'bg-[#F1F4F7]' : 'bg-white';

                      if (isDisabled) {
                        return (
                          <td
                            key={col.id}
                            className={`px-4 py-2.5 text-right border-r border-slate-300/20 last:border-r-0 ${bgHighlight} text-[#BFBFBF]`}
                          >
                            —
                          </td>
                        );
                      }

                      return (
                        <td
                          key={col.id}
                          onClick={() => onCellClick(cat, col)}
                          className={`px-4 py-2.5 text-right border-r border-slate-300/20 last:border-r-0 ${bgHighlight} hover:bg-[#E2EDF4] cursor-pointer transition-colors group`}
                          title="Click to view details or add entries"
                        >
                          {cell.hasPending ? (
                            <div className="flex items-center justify-end gap-1.5">
                              {cell.paidAmountBDT > 0 && (
                                <span className="text-[#4D4D4D] font-medium">
                                  {formatBDT(cell.paidAmountBDT)}
                                </span>
                              )}
                              <span className="inline-block px-2.5 py-0.5 rounded-[15px] bg-[#DBE5FF] text-[#0059FF] text-[11px] font-bold">
                                Pending
                              </span>
                            </div>
                          ) : cell.paidAmountBDT > 0 ? (
                            <span className="font-semibold text-[#4D4D4D] group-hover:text-[#1877F2]">
                              {formatBDT(cell.paidAmountBDT)}
                            </span>
                          ) : (
                            <span className="text-[#BFBFBF]">0 BDT</span>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}

              {/* Total Expense Summary Row */}
              <tr className="border-t-2 border-[#1877F2] bg-[#F9FAFB] font-bold">
                <td className="sticky left-0 z-10 bg-[#DBE5FF] px-4 py-3 text-[13px] text-[#1877F2] border-r border-slate-200">
                  Total Expense
                </td>
                {columns.map((col) => {
                  const bgHighlight = col.isLatest ? 'bg-[#E2EDF4]' : 'bg-[#F9FAFB]';
                  return (
                    <td
                      key={col.id}
                      className={`px-4 py-3 text-right text-[13px] font-bold text-[#4D4D4D] border-r border-slate-300/20 last:border-r-0 ${bgHighlight}`}
                    >
                      {formatBDT(col.totalExpense)}
                    </td>
                  );
                })}
              </tr>

              {/* Net Profit / Loss Summary Row */}
              <tr className="border-t border-slate-300/30 bg-[#F1F4F7] font-bold">
                <td className="sticky left-0 z-10 bg-[#DBE5FF] px-4 py-3 text-[13px] text-[#333333] border-r border-slate-200">
                  Net Profit / Loss
                </td>
                {columns.map((col) => {
                  const isProfit = col.netProfitLoss >= 0;
                  const profitColor = isProfit ? '#25D366' : '#FF3300';
                  const bgHighlight = col.isLatest ? 'bg-[#E2EDF4]' : 'bg-[#F1F4F7]';

                  return (
                    <td
                      key={col.id}
                      className={`px-4 py-3 text-right text-[13px] font-extrabold border-r border-slate-300/20 last:border-r-0 ${bgHighlight}`}
                      style={{ color: profitColor }}
                    >
                      {isProfit ? '+' : ''}
                      {formatBDT(col.netProfitLoss)}
                    </td>
                  );
                })}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
