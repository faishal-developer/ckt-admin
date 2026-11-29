'use client';

import React, { useState } from 'react';
import { X, Plus, AlertCircle, Loader2 } from 'lucide-react';
import { CreateFlashSaleHeader } from './CreateFlashSaleHeader';
import { FlashSaleGeneralInfoCard } from './FlashSaleGeneralInfoCard';
import { FlashSaleItemCard } from './FlashSaleItemCard';
import {
  FlashSaleFormData,
  FlashSaleFormErrors,
  FlashSaleItemForm,
  FlashSaleRecord,
} from './types';

interface CreateFlashSaleModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: (created: FlashSaleRecord) => void;
}

const createDefaultItem = (index: number): FlashSaleItemForm => ({
  id: `item-${Date.now()}-${index}`,
  targetType: 'PRODUCT',
  targetLabel: '',
  startDate: '',
  endDate: '',
  currentPrice: 0,
  currentStock: 0,
  flashPrice: '',
  flashStock: '',
  perCustomerLimit: '',
});

const INITIAL_FORM: FlashSaleFormData = {
  name: '',
  discountType: 'PERCENTAGE',
  bannerText: '',
  bannerColor: '#1877F2',
  bannerImageUrl: '',
  isActive: true,
  startDate: new Date().toISOString(),
  endDate: new Date(Date.now() + 7 * 86400000).toISOString(),
  items: [createDefaultItem(1)],
};

export const CreateFlashSaleModal: React.FC<CreateFlashSaleModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
}) => {
  const [formData, setFormData] = useState<FlashSaleFormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<FlashSaleFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [generalError, setGeneralError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleFieldChange = <K extends keyof FlashSaleFormData>(
    field: K,
    value: FlashSaleFormData[K]
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof FlashSaleFormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleUpdateItem = (index: number, updatedItem: FlashSaleItemForm) => {
    setFormData((prev) => {
      const newItems = [...prev.items];
      newItems[index] = updatedItem;
      return { ...prev, items: newItems };
    });
    if (errors.items && errors.items[updatedItem.id]) {
      setErrors((prev) => {
        const itemErrs = { ...prev.items };
        delete itemErrs[updatedItem.id];
        return { ...prev, items: itemErrs };
      });
    }
  };

  const handleAddItem = () => {
    setFormData((prev) => ({
      ...prev,
      items: [...prev.items, createDefaultItem(prev.items.length + 1)],
    }));
  };

  const handleRemoveItem = (index: number) => {
    setFormData((prev) => {
      if (prev.items.length <= 1) return prev;
      return {
        ...prev,
        items: prev.items.filter((_, i) => i !== index),
      };
    });
  };

  const validateForm = (): boolean => {
    const errs: FlashSaleFormErrors = {};
    let isValid = true;

    if (!formData.name.trim()) {
      errs.name = 'Campaign name is required';
      isValid = false;
    }

    if (!formData.startDate) {
      errs.startDate = 'Start date is required';
      isValid = false;
    }

    if (!formData.endDate) {
      errs.endDate = 'End date is required';
      isValid = false;
    } else if (
      formData.startDate &&
      new Date(formData.endDate).getTime() <= new Date(formData.startDate).getTime()
    ) {
      errs.endDate = 'End date must be strictly after start date';
      isValid = false;
    }

    if (
      formData.bannerColor &&
      !/^#([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/.test(formData.bannerColor)
    ) {
      errs.bannerColor = 'Please enter a valid hex color (e.g. #1877F2)';
      isValid = false;
    }

    const itemErrs: Record<string, { flashPrice?: string; flashStock?: string; target?: string }> = {};

    formData.items.forEach((it) => {
      const curErr: { flashPrice?: string; flashStock?: string; target?: string } = {};

      if (!it.productId && !it.categoryId) {
        curErr.target = 'Please select a target Product or Category';
      }

      if (it.flashPrice === '' || it.flashPrice === undefined || Number(it.flashPrice) <= 0) {
        curErr.flashPrice = 'Valid flash price/discount is required';
      } else if (
        it.targetType === 'PRODUCT' &&
        it.currentPrice > 0 &&
        Number(it.flashPrice) >= it.currentPrice
      ) {
        curErr.flashPrice = `Must be strictly < current price (৳${it.currentPrice})`;
      }

      if (it.flashStock !== '' && it.flashStock !== undefined && Number(it.flashStock) < 0) {
        curErr.flashStock = 'Stock cannot be negative';
      }

      if (Object.keys(curErr).length > 0) {
        itemErrs[it.id] = curErr;
        isValid = false;
      }
    });

    if (Object.keys(itemErrs).length > 0) {
      errs.items = itemErrs;
    }

    setErrors(errs);
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setGeneralError(null);

    if (!validateForm()) {
      setGeneralError('Please resolve the highlighted errors before submitting.');
      return;
    }

    setIsSubmitting(true);
    try {
      const payload = {
        name: formData.name.trim(),
        discountType: formData.discountType,
        bannerText: formData.bannerText.trim() || undefined,
        bannerColor: formData.bannerColor || '#1877F2',
        bannerImageUrl: formData.bannerImageUrl || undefined,
        isActive: formData.isActive,
        startDate: formData.startDate,
        endDate: formData.endDate,
        items: formData.items.map((it) => ({
          targetType: it.targetType,
          productId: it.productId || null,
          categoryId: it.categoryId || null,
          targetLabel: it.targetLabel || 'Item',
          targetSku: it.targetSku || null,
          targetThumbnail: it.targetThumbnail || null,
          startDate: it.startDate || formData.startDate,
          endDate: it.endDate || formData.endDate,
          flashPrice: Number(it.flashPrice),
          flashStock: it.flashStock !== '' ? Number(it.flashStock) : null,
          perCustomerLimit: it.perCustomerLimit !== '' ? Number(it.perCustomerLimit) : null,
        })),
      };

      const res = await fetch('/api/admin/flash-sales', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Failed to create flash sale campaign');
      }

      if (onSuccess && data.flashSale) {
        onSuccess(data.flashSale);
      }
      onClose();
    } catch (err) {
      setGeneralError(err instanceof Error ? err.message : 'Submission failed');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-3 sm:p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="w-full max-w-[908px] bg-[#F9FAFB] border-2 border-[#E2E8F0] rounded-[5px] p-[22px_18px] my-8 space-y-6 shadow-2xl relative">
        {/* Top Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 p-1.5 rounded-full hover:bg-gray-200 transition-colors cursor-pointer"
          aria-label="Close Modal"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Top Header Bar */}
        <CreateFlashSaleHeader
          isActive={formData.isActive}
          onToggleActive={(active) => handleFieldChange('isActive', active)}
        />

        {/* General Error Banner */}
        {generalError && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-[5px] flex items-center gap-2 text-sm text-red-600">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{generalError}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Section 1: General Info Card */}
          <FlashSaleGeneralInfoCard
            formData={formData}
            errors={errors}
            onChange={handleFieldChange}
          />

          {/* Section 2: Banner / Add Product Section Header */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-[#1877F2]">
                Banner * / Add Product
              </h3>
              <span className="text-xs text-gray-500">
                {formData.items.length} Product{formData.items.length > 1 ? 's' : ''} in Campaign
              </span>
            </div>
            <div className="w-full h-[2px] bg-[#1877F2]" />
          </div>

          {/* Section 3: Repeatable Flash Item Cards */}
          <div className="space-y-4">
            {formData.items.map((item, index) => (
              <FlashSaleItemCard
                key={item.id}
                index={index}
                item={item}
                discountType={formData.discountType}
                errors={errors.items?.[item.id]}
                onUpdate={(updated) => handleUpdateItem(index, updated)}
                onRemove={() => handleRemoveItem(index)}
                canRemove={formData.items.length > 1}
              />
            ))}
          </div>

          {/* Section 4: Add New Product's Pill Button */}
          <div className="pt-2 text-center">
            <button
              type="button"
              onClick={handleAddItem}
              className="w-full sm:w-[299px] h-[56px] rounded-full bg-white border border-[#1877F2] text-[#1877F2] font-bold text-base flex items-center justify-center gap-2 hover:bg-blue-50 transition-colors mx-auto cursor-pointer shadow-xs"
            >
              <Plus className="w-5 h-5 text-[#1877F2]" />
              <span>Add New Product&apos;s</span>
            </button>
          </div>

          {/* Bottom Divider */}
          <div className="w-full h-[2px] bg-[#1877F2]" />

          {/* Action Footer Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full sm:w-[227px] h-[57px] rounded-full bg-[#1877F2] text-white font-bold text-lg hover:bg-[#166fe5] shadow-md transition-colors flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Creating...</span>
                </>
              ) : (
                <span>Create</span>
              )}
            </button>

            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="w-full sm:w-[153px] h-[57px] rounded-full bg-[#E2E8F0] text-[#4D4D4D] font-bold text-lg hover:bg-slate-300 transition-colors flex items-center justify-center cursor-pointer"
            >
              <span>Cancel</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
