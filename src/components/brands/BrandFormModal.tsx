'use client';

import React, { useState, useEffect } from 'react';
import { X, Plus, Loader2 } from 'lucide-react';
import { BrandItem, BrandFormData, BrandFormErrors } from './types';
import { BrandGeneralInfoCard } from './BrandGeneralInfoCard';
import { BrandMediaCard } from './BrandMediaCard';

interface BrandFormModalProps {
  isOpen: boolean;
  brandToEdit: BrandItem | null;
  onClose: () => void;
  onSuccess: (savedBrand: BrandItem) => void;
}

const INITIAL_FORM: BrandFormData = {
  name: '',
  metaTitle: '',
  metaDescription: '',
  keyword: '',
  logoUrl: '',
  bannerUrl: '',
  coverImageUrl: '',
  isActive: true,
  frontView: true,
};

interface BrandFormModalDialogProps {
  brandToEdit: BrandItem | null;
  onClose: () => void;
  onSuccess: (savedBrand: BrandItem) => void;
}

const BrandFormModalDialog: React.FC<BrandFormModalDialogProps> = ({
  brandToEdit,
  onClose,
  onSuccess,
}) => {
  const isEditMode = Boolean(brandToEdit);

  const [formData, setFormData] = useState<BrandFormData>(() =>
    brandToEdit
      ? {
          name: brandToEdit.name,
          metaTitle: brandToEdit.metaTitle || '',
          metaDescription: brandToEdit.metaDescription || '',
          keyword: brandToEdit.keyword || '',
          logoUrl: brandToEdit.logoUrl || '',
          bannerUrl: brandToEdit.bannerUrl || '',
          coverImageUrl: brandToEdit.coverImageUrl || '',
          isActive: brandToEdit.isActive,
          frontView: brandToEdit.frontView,
        }
      : INITIAL_FORM
  );

  const [errors, setErrors] = useState<BrandFormErrors>({});
  const [nextDisplayId, setNextDisplayId] = useState<string>(
    brandToEdit?.displayId || '#BRD-001'
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;
    if (!brandToEdit) {
      fetch('/api/admin/brands/next-id')
        .then((res) => res.json())
        .then((data) => {
          if (isMounted && data.nextId) {
            setNextDisplayId(data.nextId);
          }
        })
        .catch(() => {
          if (isMounted) setNextDisplayId('#BRD-007');
        });
    }
    return () => {
      isMounted = false;
    };
  }, [brandToEdit]);

  const handleFieldChange = <K extends keyof BrandFormData>(
    field: K,
    value: BrandFormData[K]
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field as keyof BrandFormErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validate = (): boolean => {
    const errs: BrandFormErrors = {};
    if (!formData.name.trim()) {
      errs.name = 'Brand Name is required.';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    if (!validate()) return;

    setIsSubmitting(true);
    try {
      const url = isEditMode
        ? `/api/admin/brands/${brandToEdit!.id}`
        : '/api/admin/brands';
      const method = isEditMode ? 'PATCH' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok || (!data.success && !data.brand)) {
        throw new Error(data.message || 'Operation failed');
      }

      onSuccess(data.brand);
      onClose();
    } catch (err) {
      setSubmitError(err instanceof Error ? err.message : 'An error occurred.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-3 sm:p-4 overflow-y-auto animate-in fade-in duration-150">
      <div className="w-full max-w-[908px] bg-[#F9FAFB] border-2 border-[#E2E8F0] rounded-[5px] p-[18px] my-6 space-y-6 relative shadow-2xl">
        {/* Top Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 p-1.5 rounded-full hover:bg-gray-200 transition-colors cursor-pointer"
          aria-label="Close form"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Top Header Area */}
        <div className="relative pt-2 pb-4">
          {/* Top-Left ID Pill */}
          <div className="sm:absolute sm:left-0 sm:top-2 mb-3 sm:mb-0 flex items-center">
            <div className="w-[149.5px] h-[29.5px] rounded-full bg-white border-[0.5px] border-[#9CA3AF] text-[#9CA3AF] text-xs font-medium flex items-center justify-center select-none shadow-2xs">
              Generated ID: {nextDisplayId}
            </div>
          </div>

          {/* Top-Center Title Pill & Subtitle */}
          <div className="flex flex-col items-center justify-center space-y-2">
            <div className="w-full max-w-[366px] h-[50px] rounded-full bg-[#1877F2] text-white font-bold text-lg flex items-center justify-center gap-2 shadow-sm select-none">
              <Plus className="w-5 h-5" />
              <span>{isEditMode ? 'Edit Brand' : '+ Add New Brand'}</span>
            </div>
            <p className="text-xs text-[#9CA3AF] text-center font-normal">
              Manage and Update Brand
            </p>
          </div>

          {/* Header Toggle Row (Right-aligned above General Info) */}
          <div className="flex flex-wrap items-center justify-end gap-5 mt-4 pt-2 border-t border-gray-200">
            {/* Status Toggle */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-[#4D4D4D]">Status:</span>
              <button
                type="button"
                onClick={() => handleFieldChange('isActive', !formData.isActive)}
                className={`w-[99px] h-[39px] rounded-full bg-white border border-[#9CA3AF] p-1 flex items-center transition-all duration-200 relative select-none cursor-pointer ${
                  formData.isActive ? 'justify-end' : 'justify-start'
                }`}
              >
                <div
                  className={`w-[30px] h-[30px] rounded-full shadow-sm flex items-center justify-center transition-transform ${
                    formData.isActive ? 'bg-[#25D366]' : 'bg-[#FF3300]'
                  }`}
                />
                <span
                  className={`absolute text-xs font-bold ${
                    formData.isActive ? 'left-3 text-[#25D366]' : 'right-3 text-[#FF3300]'
                  }`}
                >
                  {formData.isActive ? 'Active' : 'Off'}
                </span>
              </button>
            </div>

            {/* Front View Toggle */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-[#4D4D4D]">Front View:</span>
              <button
                type="button"
                onClick={() => handleFieldChange('frontView', !formData.frontView)}
                className={`w-[99px] h-[39px] rounded-full bg-white border border-[#9CA3AF] p-1 flex items-center transition-all duration-200 relative select-none cursor-pointer ${
                  formData.frontView ? 'justify-end' : 'justify-start'
                }`}
              >
                <div
                  className={`w-[30px] h-[30px] rounded-full shadow-sm flex items-center justify-center transition-transform ${
                    formData.frontView ? 'bg-[#25D366]' : 'bg-[#9CA3AF]'
                  }`}
                />
                <span
                  className={`absolute text-xs font-bold ${
                    formData.frontView ? 'left-3 text-[#25D366]' : 'right-3 text-[#9CA3AF]'
                  }`}
                >
                  {formData.frontView ? 'Show' : 'Hide'}
                </span>
              </button>
            </div>
          </div>
        </div>

        {submitError && (
          <div className="p-3 bg-red-50 border border-red-200 text-red-600 text-xs rounded-[5px]">
            {submitError}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <BrandGeneralInfoCard
            formData={formData}
            errors={errors}
            onChange={handleFieldChange}
          />

          <BrandMediaCard
            formData={formData}
            onChange={handleFieldChange}
          />

          {/* Footer Divider & Action Buttons */}
          <div className="space-y-6 pt-2">
            <div className="w-full h-[2px] bg-[#1877F2]" />
            <div className="flex flex-wrap items-center justify-center gap-4">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-[227px] h-[57px] rounded-[10px] bg-[#1877F2] hover:bg-[#166fe5] text-white font-bold text-lg flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer disabled:opacity-60"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Saving...</span>
                  </>
                ) : (
                  <span>{isEditMode ? 'Update' : 'Create'}</span>
                )}
              </button>

              <button
                type="button"
                onClick={onClose}
                disabled={isSubmitting}
                className="w-full sm:w-[153px] h-[57px] rounded-[10px] bg-[#E2E8F0] hover:bg-slate-300 text-[#868686] font-bold text-lg flex items-center justify-center transition-colors cursor-pointer"
              >
                <span>Cancel</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export const BrandFormModal: React.FC<BrandFormModalProps> = ({
  isOpen,
  brandToEdit,
  onClose,
  onSuccess,
}) => {
  if (!isOpen) return null;

  return (
    <BrandFormModalDialog
      key={brandToEdit?.id ?? 'create-brand'}
      brandToEdit={brandToEdit}
      onClose={onClose}
      onSuccess={onSuccess}
    />
  );
};
