'use client';

import React, { useState, useEffect } from 'react';
import { X, Plus, AlertCircle, Loader2 } from 'lucide-react';
import { CreateFlashSaleHeader } from './CreateFlashSaleHeader';
import { FlashSaleGeneralInfoCard } from './FlashSaleGeneralInfoCard';
import { FlashSaleItemCard } from './FlashSaleItemCard';
import { FlashSaleAdminService } from '@/services/flashSaleAdminService';
import {
  FlashSaleCampaign,
  FlashSaleFormData,
  FlashSaleFormErrors,
  FlashSaleItemForm,
  FlashSaleRecord,
} from './types';

interface CreateFlashSaleModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: (created: FlashSaleRecord) => void;
  editingCampaign?: FlashSaleCampaign | null;
  onUpdate?: (campaignId: string, updated: FlashSaleFormData) => void;
}

const parseCampaignDateTime = (dateStr: string, timeStr: string, fallbackIso: string): string => {
  try {
    const dateParts = dateStr.split('/').map((p) => parseInt(p, 10));
    if (dateParts.length !== 3 || dateParts.some((n) => Number.isNaN(n))) {
      return fallbackIso;
    }
    const [day, month, year] = dateParts;
    let hours = 0;
    let minutes = 0;
    let seconds = 0;

    const timeMatch = timeStr.match(/(\d{1,2}):(\d{2})(?::(\d{2}))?\s*(AM|PM)?/i);
    if (timeMatch) {
      hours = parseInt(timeMatch[1], 10);
      minutes = parseInt(timeMatch[2], 10);
      seconds = timeMatch[3] ? parseInt(timeMatch[3], 10) : 0;
      const meridiem = timeMatch[4]?.toUpperCase();
      if (meridiem === 'PM' && hours < 12) hours += 12;
      if (meridiem === 'AM' && hours === 12) hours = 0;
    }

    const parsed = new Date(year, month - 1, day, hours, minutes, seconds);
    return Number.isNaN(parsed.getTime()) ? fallbackIso : parsed.toISOString();
  } catch {
    return fallbackIso;
  }
};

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

const buildFormFromCampaign = (campaign?: FlashSaleCampaign | null): FlashSaleFormData => {
  if (!campaign) {
    return {
      ...INITIAL_FORM,
      startDate: new Date().toISOString(),
      endDate: new Date(Date.now() + 7 * 86400000).toISOString(),
      items: [createDefaultItem(1)],
    };
  }
  const fullName = [campaign.name, campaign.nameLine2]
    .filter(Boolean)
    .join(' ')
    .trim();
  const startIso = parseCampaignDateTime(
    campaign.startDate,
    campaign.startTime,
    new Date().toISOString()
  );
  const endIso = parseCampaignDateTime(
    campaign.endDate,
    campaign.endTime,
    new Date(Date.now() + 7 * 86400000).toISOString()
  );
  return {
    name: fullName,
    discountType:
      campaign.discountVariant === 'pct-blue' || campaign.discountLabel.includes('%')
        ? 'PERCENTAGE'
        : 'FIXED_AMOUNT',
    bannerText: campaign.nameLine2 || '',
    bannerColor: campaign.discountVariant === 'flat-purple' ? '#9A3BF9' : '#1877F2',
    bannerImageUrl: '',
    isActive: campaign.status === 'Running' || campaign.status === 'Scheduled',
    startDate: startIso,
    endDate: endIso,
    items: [
      {
        ...createDefaultItem(1),
        targetType: campaign.discountScope === 'On Category' ? 'CATEGORY' : 'PRODUCT',
        targetLabel: fullName,
        flashPrice: campaign.discountValueNumber || '',
        flashStock: campaign.totalStock || '',
      },
    ],
  };
};

export const CreateFlashSaleModal: React.FC<CreateFlashSaleModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
  editingCampaign,
  onUpdate,
}) => {
  const isEditMode = Boolean(editingCampaign);
  const [formData, setFormData] = useState<FlashSaleFormData>(() =>
    buildFormFromCampaign(editingCampaign)
  );
  const [errors, setErrors] = useState<FlashSaleFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [generalError, setGeneralError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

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

      if (!isEditMode && !it.productId && !it.categoryId) {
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
      const payload: FlashSaleFormData = {
        ...formData,
        name: formData.name.trim(),
        bannerText: formData.bannerText.trim(),
        bannerColor: formData.bannerColor || '#1877F2',
        bannerImageUrl: formData.bannerImageUrl || '',
        items: formData.items.map((it) => ({
          ...it,
          targetLabel: it.targetLabel || 'Item',
          startDate: it.startDate || formData.startDate,
          endDate: it.endDate || formData.endDate,
        })),
      };

      if (isEditMode && editingCampaign && onUpdate) {
        onUpdate(editingCampaign.id, payload);
      } else {
        const created = FlashSaleAdminService.createFlashSale(payload);
        if (onSuccess) {
          onSuccess(created);
        }
      }
      onClose();
    } catch (err) {
      setGeneralError(err instanceof Error ? err.message : 'Submission failed');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-1.5 sm:p-2 animate-in fade-in duration-200"
      onClick={(e) => {
        if (e.target === e.currentTarget && !isSubmitting) onClose();
      }}
    >
      <div className="w-full max-w-[920px] max-h-[98vh] flex flex-col bg-[#F9FAFB] border border-slate-200 rounded-[8px] shadow-2xl overflow-hidden">
        {/* Pinned Top Header Bar */}
        <div className="shrink-0 relative px-4 py-2 bg-[#F9FAFB] border-b border-slate-200">
          <button
            type="button"
            onClick={onClose}
            className="absolute top-1/2 -translate-y-1/2 right-3 text-gray-400 hover:text-gray-700 p-1 rounded-full hover:bg-gray-200 transition-colors cursor-pointer z-10"
            aria-label="Close Modal"
          >
            <X className="w-4 h-4" />
          </button>

          <CreateFlashSaleHeader
            isActive={formData.isActive}
            onToggleActive={(active) => handleFieldChange('isActive', active)}
            mode={isEditMode ? 'edit' : 'create'}
          />
        </div>

        <form onSubmit={handleSubmit} className="flex-1 min-h-0 flex flex-col">
          {/* Scrollable Form Body */}
          <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-5 py-4 space-y-5">
            {/* General Error Banner */}
            {generalError && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-[5px] flex items-center gap-2 text-sm text-red-600">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{generalError}</span>
              </div>
            )}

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
            <div className="pt-1 pb-2 text-center">
              <button
                type="button"
                onClick={handleAddItem}
                className="w-full sm:w-[299px] h-[48px] rounded-full bg-white border border-[#1877F2] text-[#1877F2] font-bold text-sm flex items-center justify-center gap-2 hover:bg-blue-50 transition-colors mx-auto cursor-pointer shadow-xs"
              >
                <Plus className="w-4 h-4 text-[#1877F2]" />
                <span>Add New Product&apos;s</span>
              </button>
            </div>
          </div>

          {/* Pinned Action Footer Buttons */}
          <div className="shrink-0 bg-white border-t border-slate-200 px-4 py-2 flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full sm:w-[170px] h-[36px] rounded-full bg-[#1877F2] text-white font-bold text-sm hover:bg-[#166fe5] shadow-sm transition-colors flex items-center justify-center gap-1.5 disabled:opacity-60 cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>{isEditMode ? 'Saving...' : 'Creating...'}</span>
                </>
              ) : (
                <span>{isEditMode ? 'Save Changes' : 'Create'}</span>
              )}
            </button>

            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="w-full sm:w-[120px] h-[36px] rounded-full bg-[#E2E8F0] text-[#4D4D4D] font-bold text-sm hover:bg-slate-300 transition-colors flex items-center justify-center cursor-pointer"
            >
              <span>Cancel</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
