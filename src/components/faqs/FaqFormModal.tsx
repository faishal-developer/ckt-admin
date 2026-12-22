// admin/src/components/faqs/FaqFormModal.tsx
'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { X, Search, Store, HelpCircle } from 'lucide-react';
import {
  FaqItem,
  FaqFormData,
  FaqStatus,
  FaqSource,
  ProductSummary,
} from './types';

interface FaqFormModalProps {
  isOpen: boolean;
  faq?: FaqItem | null; // If provided, Edit/Reply Mode; if null, Create Mode
  products: ProductSummary[];
  onClose: () => void;
  onSubmit: (data: FaqFormData) => Promise<void>;
  isSubmitting?: boolean;
}

export const FaqFormModal: React.FC<FaqFormModalProps> = ({
  isOpen,
  faq,
  products,
  onClose,
  onSubmit,
  isSubmitting = false,
}) => {
  const isEditMode = Boolean(faq);

  const [productId, setProductId] = useState<string>('');
  const [productSearch, setProductSearch] = useState<string>('');
  const [askerName, setAskerName] = useState<string>('Admin');
  const [source, setSource] = useState<FaqSource>('ADMIN');
  const [question, setQuestion] = useState<string>('');
  const [answer, setAnswer] = useState<string>('');
  const [status, setStatus] = useState<FaqStatus>('ANSWERED');
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (faq) {
      setProductId(faq.productId || '');
      setAskerName(faq.askerName || 'Admin');
      setSource(faq.source || 'ADMIN');
      setQuestion(faq.question || '');
      setAnswer(faq.answer || '');
      setStatus(faq.status || 'ANSWERED');
    } else {
      setProductId('');
      setProductSearch('');
      setAskerName('Admin');
      setSource('ADMIN');
      setQuestion('');
      setAnswer('');
      setStatus('ANSWERED');
    }
    setErrors({});
  }, [faq, isOpen]);

  // Auto-switch status to ANSWERED if user types an answer and status is PENDING
  const handleAnswerChange = (val: string) => {
    setAnswer(val);
    if (val.trim() && status === 'PENDING') {
      setStatus('ANSWERED');
    } else if (!val.trim() && status === 'ANSWERED' && !isEditMode) {
      setStatus('PENDING');
    }
  };

  const selectedProduct = products.find((p) => p.id === productId);

  const filteredProducts = products.filter((p) => {
    if (!productSearch.trim()) return true;
    const q = productSearch.toLowerCase();
    return (
      p.name.toLowerCase().includes(q) ||
      p.code.toLowerCase().includes(q) ||
      p.sku.toLowerCase().includes(q)
    );
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!question.trim()) {
      newErrors.question = 'Question text is required.';
    }

    if (!askerName.trim()) {
      newErrors.askerName = 'Asker / Inquirer name is required.';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    await onSubmit({
      productId: productId ? productId : null,
      askerName: askerName.trim(),
      source,
      question: question.trim(),
      answer: answer.trim() || undefined,
      status,
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/50 backdrop-blur-xs overflow-y-auto">
      <div className="w-full max-w-2xl bg-white rounded-lg shadow-2xl border border-gray-200 overflow-hidden my-6 animate-in fade-in zoom-in-95">
        {/* Header Bar */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#F9FAFB] border-b border-gray-200">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-[#1877F2]/10 text-[#1877F2] flex items-center justify-center">
              <HelpCircle className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#4D4D4D]">
                {isEditMode ? 'Reply / Edit Question & Answer' : '+ Add Question & Answer (Direct / Social)'}
              </h3>
              <p className="text-[11px] text-gray-500">
                {isEditMode
                  ? 'Update question details, publish reply, or adjust visibility status'
                  : 'Manually record questions asked via Social Media, Phone, or General Store FAQ'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-7 h-7 rounded-full text-gray-400 hover:text-gray-700 hover:bg-gray-200 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Section 1: Product Selector */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-[#4D4D4D] flex items-center justify-between">
              <span>Target Product (Optional)</span>
              <span className="text-[11px] font-normal text-gray-400">
                Leave unselected for General Store FAQ
              </span>
            </label>

            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <input
                  type="text"
                  placeholder="Filter product by name, #code, or SKU..."
                  value={productSearch}
                  onChange={(e) => setProductSearch(e.target.value)}
                  className="w-full h-8.5 pl-8 pr-3 text-xs rounded border border-slate-200 focus:outline-none focus:ring-1 focus:ring-[#1877F2]"
                />
                <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" />
              </div>

              <select
                value={productId}
                onChange={(e) => setProductId(e.target.value)}
                className="h-8.5 px-3 text-xs rounded border border-slate-200 bg-white font-medium focus:outline-none focus:ring-1 focus:ring-[#1877F2] max-w-[240px] truncate cursor-pointer"
              >
                <option value="">General Store FAQ (No Product)</option>
                {filteredProducts.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} ({p.code})
                  </option>
                ))}
              </select>
            </div>

            {/* Selected Product Preview Card */}
            {selectedProduct ? (
              <div className="flex items-center gap-3 p-2 rounded bg-blue-50/50 border border-blue-200 text-xs">
                <div className="w-10 h-10 rounded bg-white border border-gray-200 relative overflow-hidden shrink-0 flex items-center justify-center">
                  {selectedProduct.thumbnail ? (
                    <Image
                      src={selectedProduct.thumbnail}
                      alt={selectedProduct.name}
                      fill
                      sizes="40px"
                      className="object-cover"
                    />
                  ) : (
                    <span className="text-[9px] text-gray-400">No Img</span>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-bold text-[#4D4D4D] truncate">{selectedProduct.name}</p>
                  <p className="text-[11px] text-gray-500">
                    {selectedProduct.code} | SKU: {selectedProduct.sku} | Price: {selectedProduct.price} ৳
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setProductId('')}
                  className="text-xs text-blue-600 hover:underline font-semibold cursor-pointer shrink-0"
                >
                  Detach
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2 p-2 rounded bg-gray-50 border border-gray-200 text-xs text-gray-600">
                <Store className="w-4 h-4 text-[#1877F2]" />
                <span>General Store Question (Applies to all store policies &amp; services)</span>
              </div>
            )}
          </div>

          {/* Section 2: Inquirer Info (Name & Source) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs font-bold text-[#4D4D4D]">
                Asker / Inquirer Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={askerName}
                onChange={(e) => setAskerName(e.target.value)}
                placeholder="e.g. Abdul Kudus, Social Media Customer"
                className={`w-full h-9 px-3 text-xs rounded border bg-white focus:outline-none focus:ring-1 focus:ring-[#1877F2] ${
                  errors.askerName ? 'border-red-500' : 'border-slate-200'
                }`}
              />
              {errors.askerName && (
                <p className="text-[11px] text-red-500">{errors.askerName}</p>
              )}
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-[#4D4D4D]">
                Inquiry Source
              </label>
              <select
                value={source}
                onChange={(e) => setSource(e.target.value as FaqSource)}
                className="w-full h-9 px-3 text-xs rounded border border-slate-200 bg-white font-medium focus:outline-none focus:ring-1 focus:ring-[#1877F2] cursor-pointer"
              >
                <option value="ADMIN">Admin Direct Entry</option>
                <option value="WEBSITE">Website Form / Storefront</option>
                <option value="FACEBOOK">Facebook Page / Messenger</option>
                <option value="WHATSAPP">WhatsApp Hotline</option>
                <option value="INSTAGRAM">Instagram Direct</option>
              </select>
            </div>
          </div>

          {/* Section 3: Question Textarea */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-[#4D4D4D]">
              Customer Question <span className="text-red-500">*</span>
            </label>
            <textarea
              rows={3}
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Type the customer's question here..."
              className={`w-full p-2.5 text-xs rounded border bg-white focus:outline-none focus:ring-1 focus:ring-[#1877F2] ${
                errors.question ? 'border-red-500' : 'border-slate-200'
              }`}
            />
            {errors.question && (
              <p className="text-[11px] text-red-500">{errors.question}</p>
            )}
          </div>

          {/* Section 4: Admin Reply */}
          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-[#4D4D4D]">
                Admin Answer / Reply
              </label>
              <span className="text-[11px] text-gray-400">
                {answer.trim() ? '✓ Reply provided (auto-publishes on Approved/Answered)' : 'Optional if still pending research'}
              </span>
            </div>
            <textarea
              rows={4}
              value={answer}
              onChange={(e) => handleAnswerChange(e.target.value)}
              placeholder="Write the official technical answer or support reply here..."
              className="w-full p-2.5 text-xs rounded border border-slate-200 bg-white focus:outline-none focus:ring-1 focus:ring-[#1877F2]"
            />
          </div>

          {/* Section 5: Status Dropdown */}
          <div className="space-y-1">
            <label className="text-xs font-bold text-[#4D4D4D]">
              Moderation Status
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as FaqStatus)}
              className="w-full h-9 px-3 text-xs rounded border border-slate-200 bg-white font-semibold text-[#4D4D4D] focus:outline-none focus:ring-1 focus:ring-[#1877F2] cursor-pointer"
            >
              <option value="ANSWERED">Answered (Published to Storefront)</option>
              <option value="APPROVED">Approved (Visible on Storefront)</option>
              <option value="PENDING">Pending (Awaiting Answer / Review)</option>
              <option value="ON_HOLD">On Hold (Internal Inquiry)</option>
              <option value="CANCEL">Cancel / Rejected</option>
            </select>
          </div>

          {/* Action Footer */}
          <div className="flex items-center justify-end gap-3 pt-3 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="px-5 py-2 text-xs font-semibold rounded-md border border-slate-200 text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-6 py-2 text-xs font-bold rounded-md bg-[#1877F2] hover:bg-[#1565D8] text-white shadow-sm transition-colors cursor-pointer disabled:opacity-50"
            >
              {isSubmitting
                ? 'Saving...'
                : isEditMode
                ? 'Save Changes'
                : 'Publish Question & Answer'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
