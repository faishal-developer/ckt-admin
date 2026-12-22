'use client';

import React, { useState } from 'react';
import { Plus, Trash2, X } from 'lucide-react';
import {
  ExpenseCategory,
  ExpenseEntry,
  ExpensePaymentStatus,
  MatrixColumn,
} from './types';
import { formatBDT } from './financialEngine';

interface CellDrilldownDrawerProps {
  category: ExpenseCategory | null;
  column: MatrixColumn | null;
  entries: ExpenseEntry[];
  onClose: () => void;
  onToggleStatus: (entryId: string) => void;
  onDeleteEntry: (entryId: string) => void;
  onAddEntryToCell: (title: string, amount: number, status: ExpensePaymentStatus) => void;
}

export const CellDrilldownDrawer: React.FC<CellDrilldownDrawerProps> = ({
  category,
  column,
  entries,
  onClose,
  onToggleStatus,
  onDeleteEntry,
  onAddEntryToCell,
}) => {
  const [quickTitle, setQuickTitle] = useState('');
  const [quickAmount, setQuickAmount] = useState('');
  const [quickStatus, setQuickStatus] = useState<ExpensePaymentStatus>('PAID');
  const [showAddForm, setShowAddForm] = useState(false);

  if (!category || !column) return null;

  // Filter entries for this specific category and date
  const cellEntries = entries.filter((e) => {
    if (e.categoryId !== category.id) return false;
    if (column.dateKey.length === 10) return e.expenseDate === column.dateKey;
    return e.expenseDate.startsWith(column.dateKey);
  });

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = parseFloat(quickAmount);
    if (!quickTitle.trim() || isNaN(amt) || amt <= 0) return;

    onAddEntryToCell(quickTitle.trim(), amt, quickStatus);
    setQuickTitle('');
    setQuickAmount('');
    setShowAddForm(false);
  };

  const totalAmount = cellEntries.reduce((sum, e) => sum + e.amountBDT, 0);

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-2xs">
      <div className="w-full max-w-[500px] bg-white h-full shadow-2xl flex flex-col border-l border-slate-200 animate-in slide-in-from-right duration-200">
        {/* Drawer Header */}
        <div className="p-4 bg-[#DBE5FF] border-b border-slate-200 flex items-center justify-between">
          <div>
            <h3 className="text-[15px] font-bold text-[#1877F2]">
              {category.name.replace(/\s*\*/g, '')}
            </h3>
            <p className="text-[11.5px] text-[#4D4D4D] font-medium mt-0.5">
              Period: <strong>{column.label}</strong> • Total: <strong>{formatBDT(totalAmount)}</strong>
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full hover:bg-white/50 flex items-center justify-center text-[#4D4D4D] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Drawer Body: Line Items */}
        <div className="p-4 overflow-y-auto flex-1 space-y-3.5 text-[12.5px]">
          <div className="flex items-center justify-between">
            <span className="font-bold text-[#333333]">
              Recorded Line-Item Entries ({cellEntries.length})
            </span>
            <button
              type="button"
              onClick={() => setShowAddForm(!showAddForm)}
              className="text-[11.5px] font-bold text-[#1877F2] flex items-center gap-1 hover:underline cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{showAddForm ? 'Cancel' : 'Add Entry'}</span>
            </button>
          </div>

          {/* Quick Add Inline Form */}
          {showAddForm && (
            <form onSubmit={handleAddSubmit} className="p-3 bg-[#F9FAFB] rounded-[6px] border border-slate-200 space-y-2.5">
              <input
                type="text"
                value={quickTitle}
                onChange={(e) => setQuickTitle(e.target.value)}
                placeholder="Description / Reason"
                className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded text-[12px] text-[#333333] focus:outline-none focus:border-[#1877F2]"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  step="any"
                  min="1"
                  value={quickAmount}
                  onChange={(e) => setQuickAmount(e.target.value)}
                  placeholder="Amount (BDT)"
                  className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded text-[12px] font-mono focus:outline-none focus:border-[#1877F2]"
                />
                <select
                  value={quickStatus}
                  onChange={(e) => setQuickStatus(e.target.value as ExpensePaymentStatus)}
                  className="w-full px-2 py-1.5 bg-white border border-slate-200 rounded text-[12px] cursor-pointer"
                >
                  <option value="PAID">Paid</option>
                  <option value="PENDING">Pending</option>
                </select>
              </div>
              <button
                type="submit"
                className="w-full py-1.5 bg-[#1877F2] hover:bg-[#166fe5] text-white font-semibold rounded text-[12px] cursor-pointer"
              >
                Save Line Item
              </button>
            </form>
          )}

          {/* Line items list */}
          {cellEntries.length === 0 ? (
            <p className="text-[#808080] italic py-8 text-center text-[12px]">
              No recorded entries for this category in this date period.
            </p>
          ) : (
            <div className="space-y-2">
              {cellEntries.map((item) => {
                const isPaid = item.status === 'PAID';
                return (
                  <div
                    key={item.id}
                    className="p-3 rounded-[6px] bg-[#F9FAFB] border border-[#E2E8F0] space-y-2 hover:border-[#1877F2]/40 transition-colors"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="font-semibold text-[#333333]">
                          {item.title}
                        </div>
                        <div className="text-[11px] text-[#808080] mt-0.5">
                          {item.expenseDate}
                        </div>
                      </div>

                      <span className="font-mono font-bold text-[#1877F2] text-[13px] shrink-0">
                        {formatBDT(item.amountBDT)}
                      </span>
                    </div>

                    {/* Actions Row */}
                    <div className="flex items-center justify-between pt-1 border-t border-[#E2E8F0]/80">
                      {/* Status Toggle Button */}
                      <button
                        type="button"
                        onClick={() => onToggleStatus(item.id)}
                        className={`px-2.5 py-0.5 rounded-[12px] text-[11px] font-bold cursor-pointer transition-colors ${
                          isPaid
                            ? 'bg-[#E8FFEA] text-[#25D366] hover:bg-[#d5ffd9]'
                            : 'bg-[#DBE5FF] text-[#0059FF] hover:bg-[#c9daff]'
                        }`}
                        title="Click to toggle Paid / Pending"
                      >
                        {isPaid ? '✓ Paid' : '⏳ Pending (Click to Pay)'}
                      </button>

                      {/* Delete Action */}
                      <button
                        type="button"
                        onClick={() => onDeleteEntry(item.id)}
                        className="text-[#808080] hover:text-[#FF3300] p-1 rounded cursor-pointer transition-colors"
                        title="Delete entry"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Drawer Footer */}
        <div className="p-4 bg-[#F9FAFB] border-t border-slate-200 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 rounded-full bg-[#4D4D4D] text-white text-[12px] font-medium hover:bg-black cursor-pointer"
          >
            Close Drill-Down
          </button>
        </div>
      </div>
    </div>
  );
};
