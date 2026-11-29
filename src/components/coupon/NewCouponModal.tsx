'use client';

import React, { useState } from 'react';
import { Loader2, X } from 'lucide-react';
import { CouponFormData, CouponFormErrors, CouponRecord } from './types';
import { NewCouponHeader } from './NewCouponHeader';
import { CouponGeneralInfoSection } from './CouponGeneralInfoSection';
import { CouponUseCaseSection } from './CouponUseCaseSection';
import { CouponProductControlSection } from './CouponProductControlSection';

interface NewCouponModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCouponCreated?: (newCoupon: CouponRecord) => void;
}

const DEFAULT_FORM_DATA: CouponFormData = {
  code: '',
  displayName: '',
  offerType: 'PERCENTAGE',
  discountValue: 20,
  startDate: '',
  endDate: '',
  thumbnailUrl: '',
  isActive: true,
  minSpend: '',
  maxSpend: '',
  totalCoupons: '',
  perCustomerLimit: '',
  includedProductIds: [],
  includedCategoryIds: [],
  excludedProductIds: [],
  excludedCategoryIds: [],
};

export const NewCouponModal: React.FC<NewCouponModalProps> = ({
  isOpen,
  onClose,
  onCouponCreated,
}) => {
  const [formData, setFormData] = useState<CouponFormData>(DEFAULT_FORM_DATA);
  const [errors, setErrors] = useState<CouponFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [globalError, setGlobalError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleFieldChange = <K extends keyof CouponFormData>(
    field: K,
    value: CouponFormData[K]
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof CouponFormErrors]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field as keyof CouponFormErrors];
        return next;
      });
    }
  };

  const validate = (): boolean => {
    const errs: CouponFormErrors = {};

    if (!formData.code.trim()) {
      errs.code = 'Coupon code is required.';
    }

    if (!formData.displayName.trim()) {
      errs.displayName = 'Display name is required.';
    }

    const discountVal = Number(formData.discountValue);
    if (formData.discountValue === '' || isNaN(discountVal) || discountVal <= 0) {
      errs.discountValue = 'Valid discount value greater than 0 is required.';
    } else if (formData.offerType === 'PERCENTAGE' && discountVal > 100) {
      errs.discountValue = 'Percentage discount cannot exceed 100%.';
    }

    if (formData.startDate && formData.endDate) {
      const start = new Date(formData.startDate).getTime();
      const end = new Date(formData.endDate).getTime();
      if (end < start) {
        errs.endDate = 'End date cannot be earlier than start date.';
      }
    }

    if (
      formData.minSpend !== '' &&
      formData.maxSpend !== '' &&
      Number(formData.maxSpend) < Number(formData.minSpend)
    ) {
      errs.maxSpend = 'Maximum spend must be greater than or equal to minimum spend.';
    }

    // Overlap checks
    const prodOverlap = formData.includedProductIds.filter((id) =>
      formData.excludedProductIds.includes(id)
    );
    if (prodOverlap.length > 0) {
      errs.productControl = 'A product cannot be both included and excluded.';
    }

    const catOverlap = formData.includedCategoryIds.filter((id) =>
      formData.excludedCategoryIds.includes(id)
    );
    if (catOverlap.length > 0) {
      errs.productControl = 'A category cannot be both included and excluded.';
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setGlobalError(null);

    if (!validate()) return;

    setIsSubmitting(true);
    try {
      const res = await fetch('/api/admin/coupons', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Failed to create coupon');
      }

      setFormData(DEFAULT_FORM_DATA);
      setErrors({});
      if (onCouponCreated && data.coupon) {
        onCouponCreated(data.coupon);
      }
      onClose();
    } catch (err: unknown) {
      setGlobalError(err instanceof Error ? err.message : 'Error creating coupon');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    setFormData(DEFAULT_FORM_DATA);
    setErrors({});
    setGlobalError(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-3 sm:p-6 overflow-y-auto backdrop-blur-xs"
      onClick={handleCancel}
    >
      <div
        className="relative w-full max-w-[908px] bg-[#F9FAFB] border-2 border-[#E2E8F0] rounded-[4px] p-5 sm:p-10 my-8 shadow-2xl max-h-[92vh] overflow-y-auto space-y-7"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Icon Top Right */}
        <button
          type="button"
          onClick={handleCancel}
          className="absolute top-4 right-4 p-2 rounded-full text-gray-500 hover:text-gray-800 hover:bg-gray-200 transition-colors z-10"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Global Error Alert */}
        {globalError && (
          <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded text-sm font-medium text-center">
            {globalError}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* 1. Top Header Bar */}
          <NewCouponHeader
            isActive={formData.isActive}
            onToggleActive={(active) => handleFieldChange('isActive', active)}
          />

          {/* 2. General Info Section */}
          <CouponGeneralInfoSection
            formData={formData}
            errors={errors}
            onChange={handleFieldChange}
          />

          {/* 3. Use Case Section */}
          <CouponUseCaseSection
            formData={formData}
            errors={errors}
            onChange={handleFieldChange}
          />

          {/* 4. Product Control Section */}
          <CouponProductControlSection
            formData={formData}
            errors={errors}
            onChange={handleFieldChange}
          />

          {/* 5. Footer Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            {/* Create CTA Button: 227x57px */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full sm:w-[227px] h-[57px] rounded-[10px] bg-[#1877F2] hover:bg-[#166FE5] text-white font-bold text-xl flex items-center justify-center transition-all shadow-md active:scale-98 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
            >
              {isSubmitting ? (
                <span className="flex items-center gap-2">
                  <Loader2 className="w-6 h-6 animate-spin text-white" />
                  <span>Saving...</span>
                </span>
              ) : (
                'Create'
              )}
            </button>

            {/* Cancel Button: 153x57px */}
            <button
              type="button"
              disabled={isSubmitting}
              onClick={handleCancel}
              className="w-full sm:w-[153px] h-[57px] rounded-[10px] bg-[#E2E8F0] hover:bg-gray-300 text-[#4D4D4D] font-bold text-xl flex items-center justify-center transition-all cursor-pointer disabled:opacity-60"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
