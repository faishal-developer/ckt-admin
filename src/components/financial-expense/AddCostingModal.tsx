'use client';

import React, { useState } from 'react';
import { Plus, X } from 'lucide-react';
import {
  ExpenseCategory,
  ExpenseEntry,
  ExpensePaymentStatus,
} from './types';

interface AddCostingModalProps {
  isOpen: boolean;
  onClose: () => void;
  categories: ExpenseCategory[];
  onAddEntry: (entry: Omit<ExpenseEntry, 'id' | 'createdAt'>) => void;
  onCreateCustomCategory: (name: string) => ExpenseCategory;
}

export const AddCostingModal: React.FC<AddCostingModalProps> = ({
  isOpen,
  onClose,
  categories,
  onAddEntry,
  onCreateCustomCategory,
}) => {
  const [selectedCatId, setSelectedCatId] = useState<string>(
    categories.find((c) => !c.isRevenue && !c.isDisabled)?.id || ''
  );
  const [isCreatingCustom, setIsCreatingCustom] = useState(false);
  const [customCatName, setCustomCatName] = useState('');
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState('2026-03-20');
  const [status, setStatus] = useState<ExpensePaymentStatus>('PAID');
  const [isRecurring, setIsRecurring] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numAmount = parseFloat(amount);
    if (!title.trim()) {
      setError('Please provide an expense title or note.');
      return;
    }
    if (isNaN(numAmount) || numAmount <= 0) {
      setError('Please enter a valid amount greater than 0 BDT.');
      return;
    }

    let finalCatId = selectedCatId;
    let finalCatName = '';

    if (isCreatingCustom) {
      if (!customCatName.trim()) {
        setError('Please enter a name for the custom category.');
        return;
      }
      const newCat = onCreateCustomCategory(customCatName.trim());
      finalCatId = newCat.id;
      finalCatName = newCat.name;
    } else {
      const existing = categories.find((c) => c.id === selectedCatId);
      finalCatName = existing ? existing.name : 'Operational Cost';
    }

    onAddEntry({
      categoryId: finalCatId,
      categoryName: finalCatName,
      title: title.trim(),
      amountBDT: numAmount,
      expenseDate: date,
      status,
      isRecurring,
    });

    // Reset form
    setTitle('');
    setAmount('');
    setError('');
    setIsCreatingCustom(false);
    setCustomCatName('');
    onClose();
  };

  const expenseCategories = categories.filter(
    (c) => !c.isRevenue && !c.isSummary && !c.isDisabled
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4">
      <div className="bg-white rounded-[10px] w-full max-w-[540px] shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Modal Header */}
        <div className="p-4 bg-[#F9FAFB] border-b border-[#E2E8F0] flex items-center justify-between">
          <div>
            <h3 className="text-[16px] font-bold text-[#333333]">
              + Record Operational Costing
            </h3>
            <p className="text-[12px] text-[#777777] mt-0.5">
              Add custom operational expenses, space rent, utilities, or supplier payments.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full hover:bg-gray-200 flex items-center justify-center text-[#777777] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Modal Form */}
        <form onSubmit={handleSubmit} className="p-5 overflow-y-auto space-y-4 text-[12.5px]">
          {error && (
            <div className="p-2.5 bg-[#FFEAE8] text-[#FF3300] rounded-[4px] text-[12px] font-medium border border-[#FF3300]/30">
              {error}
            </div>
          )}

          {/* Costing Category Selection */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="font-semibold text-[#4D4D4D]">Expense Category *</label>
              <button
                type="button"
                onClick={() => setIsCreatingCustom(!isCreatingCustom)}
                className="text-[11.5px] font-bold text-[#1877F2] hover:underline cursor-pointer"
              >
                {isCreatingCustom ? 'Select Existing Category' : '+ Create Custom Category'}
              </button>
            </div>

            {isCreatingCustom ? (
              <input
                type="text"
                value={customCatName}
                onChange={(e) => setCustomCatName(e.target.value)}
                placeholder="e.g. Generator Fuel, Legal & Audit, Warehouse A/C"
                className="w-full px-3 py-2 bg-white border border-slate-200 rounded-[4px] text-[#333333] focus:outline-none focus:border-[#1877F2]"
              />
            ) : (
              <select
                value={selectedCatId}
                onChange={(e) => setSelectedCatId(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-slate-200 rounded-[4px] text-[#333333] focus:outline-none focus:border-[#1877F2] cursor-pointer"
              >
                {expenseCategories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name.replace(/\s*\*/g, '')}
                  </option>
                ))}
              </select>
            )}
          </div>

          {/* Title / Description */}
          <div className="space-y-1">
            <label className="font-semibold text-[#4D4D4D]">Expense Title / Note *</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Bashundhara Central Hub Space Rent (March)"
              className="w-full px-3 py-2 bg-white border border-slate-200 rounded-[4px] text-[#333333] focus:outline-none focus:border-[#1877F2]"
            />
          </div>

          {/* Amount (BDT) & Date */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="font-semibold text-[#4D4D4D]">Amount (BDT) *</label>
              <input
                type="number"
                step="any"
                min="1"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="12035"
                className="w-full px-3 py-2 bg-white border border-slate-200 rounded-[4px] text-[#333333] font-mono focus:outline-none focus:border-[#1877F2]"
              />
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-[#4D4D4D]">Expense Date *</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-slate-200 rounded-[4px] text-[#333333] focus:outline-none focus:border-[#1877F2]"
              />
            </div>
          </div>

          {/* Payment Status (Paid vs Pending) */}
          <div className="space-y-1.5">
            <label className="font-semibold text-[#4D4D4D]">Payment Status</label>
            <div className="grid grid-cols-2 gap-3">
              <label className="flex items-center gap-2 p-2.5 rounded-[5px] border border-slate-200 bg-[#F9FAFB] cursor-pointer hover:bg-gray-100">
                <input
                  type="radio"
                  name="status"
                  value="PAID"
                  checked={status === 'PAID'}
                  onChange={() => setStatus('PAID')}
                  className="text-[#1877F2] focus:ring-[#1877F2]"
                />
                <span className="font-bold text-[#25D366]">Paid</span>
                <span className="text-[10.5px] text-[#808080]">(Disbursed)</span>
              </label>

              <label className="flex items-center gap-2 p-2.5 rounded-[5px] border border-slate-200 bg-[#F9FAFB] cursor-pointer hover:bg-gray-100">
                <input
                  type="radio"
                  name="status"
                  value="PENDING"
                  checked={status === 'PENDING'}
                  onChange={() => setStatus('PENDING')}
                  className="text-[#1877F2] focus:ring-[#1877F2]"
                />
                <span className="font-bold text-[#0059FF]">Pending</span>
                <span className="text-[10.5px] text-[#808080]">(Due/Scheduled)</span>
              </label>
            </div>
          </div>

          {/* Recurring Checkbox */}
          <div className="flex items-center gap-2 p-3 bg-[#F9FAFB] rounded-[5px] border border-[#E2E8F0]">
            <input
              type="checkbox"
              id="recurring"
              checked={isRecurring}
              onChange={(e) => setIsRecurring(e.target.checked)}
              className="rounded text-[#1877F2] focus:ring-[#1877F2] cursor-pointer"
            />
            <label htmlFor="recurring" className="cursor-pointer text-[12px] text-[#333333]">
              <strong>Monthly Recurring Expense:</strong> Automatically schedules a reminder entry on the 1st of each month.
            </label>
          </div>

          {/* Actions */}
          <div className="pt-2 flex items-center justify-end gap-2 border-t border-[#E2E8F0]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-full border border-slate-200 bg-white text-[#4D4D4D] font-medium hover:bg-gray-100 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-full bg-[#1877F2] hover:bg-[#166fe5] text-white font-semibold flex items-center gap-1.5 shadow-xs cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Save Costing</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
