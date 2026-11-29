'use client';

import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { AttributeItem, AttributeFormData } from './types';
import { INITIAL_MOCK_CATEGORIES } from '../categories/mockCategories';
import { CategoryItem } from '../categories/types';
import { AttributeGeneralInfoCard } from './AttributeGeneralInfoCard';
import { AttributeValueCard } from './AttributeValueCard';

interface AttributeFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  attributeToEdit?: AttributeItem | null;
}

const DEFAULT_ATTRIBUTE_NAMES = ['Size', 'Color', 'Capacity', 'Material', 'Voltage', 'Weight', 'Dimension'];

export const AttributeFormModal: React.FC<AttributeFormModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
  attributeToEdit,
}) => {
  const isEditMode = Boolean(attributeToEdit);

  // Form State initialized from attributeToEdit
  const [attributeSetName, setAttributeSetName] = useState(attributeToEdit?.attributeSetName || '');
  const [attributeName, setAttributeName] = useState(attributeToEdit?.attributeName || '');
  const [categoryId, setCategoryId] = useState(attributeToEdit?.categoryId || '');
  const [isActive, setIsActive] = useState(attributeToEdit?.isActive !== false);
  const [frontView, setFrontView] = useState(attributeToEdit?.frontView !== false);
  const [values, setValues] = useState<string[]>(
    attributeToEdit?.values && attributeToEdit.values.length > 0
      ? attributeToEdit.values.map((v) => v.value)
      : ['']
  );

  // Suggestions & Categories
  const [nameSuggestions, setNameSuggestions] = useState<string[]>(DEFAULT_ATTRIBUTE_NAMES);
  const [categories, setCategories] = useState<CategoryItem[]>(INITIAL_MOCK_CATEGORIES);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Fetch attribute names and categories
  useEffect(() => {
    if (!isOpen) return;
    let mounted = true;

    async function loadData() {
      try {
        const [namesRes, catsRes] = await Promise.all([
          fetch('/api/admin/attributes/names').then((r) => (r.ok ? r.json() : null)).catch(() => null),
          fetch('/api/admin/categories').then((r) => (r.ok ? r.json() : null)).catch(() => null),
        ]);

        if (mounted) {
          if (namesRes?.data?.length > 0) {
            setNameSuggestions(Array.from(new Set([...DEFAULT_ATTRIBUTE_NAMES, ...namesRes.data])));
          }
          if (catsRes?.categories?.length > 0) {
            setCategories(catsRes.categories);
          }
        }
      } catch {
        // Fallback to defaults
      }
    }

    loadData();
    return () => { mounted = false; };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleAddValue = () => {
    setValues((prev) => [...prev, '']);
  };

  const handleRemoveValue = (index: number) => {
    if (values.length <= 1) {
      setValues(['']);
      return;
    }
    setValues((prev) => prev.filter((_, i) => i !== index));
  };

  const handleValueChange = (index: number, val: string) => {
    setValues((prev) => {
      const next = [...prev];
      next[index] = val;
      return next;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!attributeSetName.trim()) {
      setErrorMessage('Please enter Attribute Set Name');
      return;
    }
    if (!attributeName.trim()) {
      setErrorMessage('Please enter Attribute Name');
      return;
    }

    const cleanValues = values.map((v) => v.trim()).filter((v) => v.length > 0);
    if (cleanValues.length === 0) {
      setErrorMessage('Please provide at least one valid Attribute Value');
      return;
    }

    setIsSubmitting(true);
    try {
      const payload: AttributeFormData = {
        attributeSetName: attributeSetName.trim(),
        attributeName: attributeName.trim(),
        categoryId: categoryId.trim() || null,
        isActive,
        frontView,
        values: cleanValues,
      };

      const url = isEditMode
        ? `/api/admin/attributes/${attributeToEdit!.id}`
        : '/api/admin/attributes';
      const method = isEditMode ? 'PATCH' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.message || 'Failed to save attribute');
      }

      onSuccess();
      onClose();
    } catch (err: unknown) {
      setErrorMessage(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/50 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div className="relative w-full max-w-[908px] bg-[#F9FAFB] border-4 border-[#E2E8F0] rounded-[5px] p-[18px] shadow-2xl my-6">
        {/* Close Button Top Right */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white border border-gray-300 flex items-center justify-center text-gray-500 hover:text-gray-800 hover:bg-gray-100 transition-colors cursor-pointer z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Top Header Area */}
        <div className="flex flex-col items-center mb-6 text-center">
          {/* Top-Center Title Pill (366px × 50px) */}
          <div className="w-[366px] max-w-full h-[50px] rounded-full bg-[#1877F2] flex items-center justify-center text-white text-base sm:text-lg font-bold shadow-xs">
            <span>{isEditMode ? 'Edit Attribute' : '+ Add / Edit Attribute'}</span>
          </div>
          {/* Subtitle */}
          <p className="text-xs sm:text-sm text-[#9CA3AF] mt-2 font-medium">
            Manage and Update Attribute
          </p>
        </div>

        {/* Header Toggle Row (Right-aligned above General Info card) */}
        <div className="flex items-center justify-end gap-6 mb-3 px-1 select-none">
          {/* Status Toggle */}
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-[#4D4D4D]">Status:</span>
            <button
              type="button"
              onClick={() => setIsActive(!isActive)}
              className="w-[99px] h-[39px] rounded-full bg-white border border-[#9CA3AF] p-1 relative transition-colors cursor-pointer focus:outline-none"
            >
              <div
                className={`w-[30px] h-[30px] rounded-full shadow-xs transition-transform duration-200 ${
                  isActive ? 'translate-x-[58px] bg-[#25D366]' : 'translate-x-0 bg-[#FF3300]'
                }`}
              />
            </button>
          </div>

          {/* Front View Toggle */}
          <div className="flex items-center gap-2">
            <span className="text-sm font-semibold text-[#4D4D4D]">Front View:</span>
            <button
              type="button"
              onClick={() => setFrontView(!frontView)}
              className="w-[99px] h-[39px] rounded-full bg-white border border-[#9CA3AF] p-1 relative transition-colors cursor-pointer focus:outline-none"
            >
              <div
                className={`w-[30px] h-[30px] rounded-full shadow-xs transition-transform duration-200 ${
                  frontView ? 'translate-x-[58px] bg-[#25D366]' : 'translate-x-0 bg-[#9CA3AF]'
                }`}
              />
            </button>
          </div>
        </div>

        {errorMessage && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-600 text-xs sm:text-sm rounded-[5px]">
            {errorMessage}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Section 1: General Info Card */}
          <AttributeGeneralInfoCard
            attributeSetName={attributeSetName}
            onAttributeSetNameChange={setAttributeSetName}
            attributeName={attributeName}
            onAttributeNameChange={setAttributeName}
            categoryId={categoryId}
            onCategoryIdChange={setCategoryId}
            categories={categories}
            nameSuggestions={nameSuggestions}
          />

          {/* Section 2: Value Card */}
          <AttributeValueCard
            values={values}
            onAddValue={handleAddValue}
            onRemoveValue={handleRemoveValue}
            onValueChange={handleValueChange}
          />

          {/* Footer Action Buttons (Spaced centered row below Value card) */}
          <div className="pt-4 flex items-center justify-center gap-6 sm:gap-[108px]">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-[227px] h-[57px] rounded-[10px] bg-[#1877F2] text-white text-base sm:text-lg font-bold shadow-sm hover:bg-[#1465cc] active:scale-[0.99] disabled:opacity-50 transition-all cursor-pointer flex items-center justify-center"
            >
              {isSubmitting ? 'Saving...' : isEditMode ? 'Update' : 'Create'}
            </button>

            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="w-[153px] h-[57px] rounded-[10px] bg-[#E2E8F0] hover:bg-slate-200 text-[#4D4D4D] text-base sm:text-lg font-bold transition-all cursor-pointer flex items-center justify-center"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
