"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Save, CheckCircle, AlertCircle } from "lucide-react";
import {
  BundleDiscountType,
  ComboCategory,
  ComboFormState,
  ComboPackage,
  ComboPackageItem,
  ComboStatus,
} from "./types";
import { computeComboPricing } from "./comboEngine";
import {
  CatalogProduct,
  MOCK_CATALOG_PRODUCTS,
  toComboItem,
} from "./mockCatalogProducts";
import { ComboFormItemsTable } from "./ComboFormItemsTable";
import { ComboFormPricingCard } from "./ComboFormPricingCard";

interface ComboFormViewProps {
  initialCombo?: ComboPackage;
  categories: ComboCategory[];
  onSubmit: (formData: ComboFormState) => void;
  onCancel?: () => void;
  isEditMode?: boolean;
}

export const ComboFormView: React.FC<ComboFormViewProps> = ({
  initialCombo,
  categories,
  onSubmit,
  isEditMode = false,
}) => {
  // Form fields
  const [title, setTitle] = useState(initialCombo?.title || "");
  const [subtitle, setSubtitle] = useState(initialCombo?.subtitle || "");
  const [sku, setSku] = useState(initialCombo?.sku || "");
  const [categoryId, setCategoryId] = useState(
    initialCombo?.categoryId || categories[0]?.id || ""
  );
  const [status, setStatus] = useState<ComboStatus>(
    initialCombo?.status || "ACTIVE"
  );
  const [coverImageUrl, setCoverImageUrl] = useState(
    initialCombo?.coverImageUrl || ""
  );

  // Bundle Items
  const [items, setItems] = useState<ComboPackageItem[]>(
    initialCombo?.items || [
      toComboItem(MOCK_CATALOG_PRODUCTS[0], 1),
      toComboItem(MOCK_CATALOG_PRODUCTS[1], 1),
    ]
  );

  // Pricing & Stock
  const [bundleDiscountType, setBundleDiscountType] =
    useState<BundleDiscountType>(initialCombo?.bundleDiscountType || "fixed");
  const [bundleDiscountValue, setBundleDiscountValue] = useState<number>(
    initialCombo?.bundleDiscountValue ?? 30
  );
  const [manualStockCap, setManualStockCap] = useState<string>(
    initialCombo?.manualStockCap !== undefined && initialCombo?.manualStockCap !== null
      ? String(initialCombo.manualStockCap)
      : ""
  );

  const [catalogSearch, setCatalogSearch] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const parsedCap =
    manualStockCap.trim() === "" ? null : Math.max(0, parseInt(manualStockCap, 10) || 0);

  const financials = computeComboPricing(
    items,
    bundleDiscountType,
    bundleDiscountValue,
    parsedCap
  );

  const handleAddItem = (prod: CatalogProduct) => {
    const existingIndex = items.findIndex((it) => it.productId === prod.id);
    if (existingIndex >= 0) {
      setItems((prev) =>
        prev.map((it, idx) =>
          idx === existingIndex ? { ...it, quantity: it.quantity + 1 } : it
        )
      );
    } else {
      setItems((prev) => [...prev, toComboItem(prod, 1)]);
    }
  };

  const handleUpdateQty = (productId: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((it) => {
          if (it.productId === productId) {
            const nextQty = it.quantity + delta;
            return nextQty > 0 ? { ...it, quantity: nextQty } : null;
          }
          return it;
        })
        .filter((it): it is ComboPackageItem => it !== null)
    );
  };

  const handleRemoveItem = (productId: string) => {
    setItems((prev) => prev.filter((it) => it.productId !== productId));
  };

  const handleSave = (targetStatus: ComboStatus) => {
    if (!title.trim()) {
      setErrorMessage("Please enter a Combo Title.");
      return;
    }
    if (!sku.trim()) {
      setErrorMessage("Please enter a unique SKU.");
      return;
    }
    if (items.length === 0) {
      setErrorMessage("At least one product must be added to the bundle.");
      return;
    }

    setErrorMessage(null);
    const cat = categories.find((c) => c.id === categoryId);

    const payload: ComboFormState = {
      title: title.trim(),
      subtitle: subtitle.trim(),
      sku: sku.trim(),
      categoryId,
      categoryName: cat?.name || "General Combos",
      status: targetStatus,
      items,
      bundleDiscountType,
      bundleDiscountValue,
      manualStockCap: parsedCap,
      coverImageUrl: coverImageUrl.trim() || undefined,
    };

    onSubmit(payload);
  };

  return (
    <div className="w-full max-w-[1340px] mx-auto flex flex-col gap-6 pb-12">
      {/* Top Header Bar */}
      <div className="bg-[#F9FAFB] border border-[#E2E8F0] rounded-[6px] p-4 md:px-6 md:py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-2xs">
        <div className="flex items-center gap-3">
          <Link
            href="/products/combos"
            className="w-8 h-8 rounded-full bg-white border border-[#9CA3AF] flex items-center justify-center text-[#4D4D4D] hover:text-[#1877F2] transition-colors shadow-2xs"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <h1 className="text-xl font-bold text-[#1E293B]">
              {isEditMode ? `Edit Combo: ${initialCombo?.cId || ""}` : "Create New Combo Package"}
            </h1>
            <p className="text-xs text-[#64748B]">
              Bundled products are valued strictly at regular price. Standalone discounts do not apply.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => handleSave("DRAFT")}
            className="h-9 px-4 rounded-[5px] border border-[#9CA3AF] bg-white hover:bg-gray-50 text-xs font-semibold text-[#4D4D4D] flex items-center gap-1.5 cursor-pointer shadow-2xs"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Save as Draft</span>
          </button>

          <button
            type="button"
            onClick={() => handleSave(status === "DRAFT" ? "ACTIVE" : status)}
            className="h-9 px-4 rounded-[5px] bg-[#1877F2] hover:bg-[#1664d9] text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer shadow-xs"
          >
            <CheckCircle className="w-3.5 h-3.5" />
            <span>{isEditMode ? "Save Changes" : "Save and Publish"}</span>
          </button>
        </div>
      </div>

      {errorMessage && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-[6px] text-xs font-medium text-red-700 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-red-500 shrink-0" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Main Grid: 2 Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column (2 Cols): Metadata & Bundled Items */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          {/* Card 1: Basic Information */}
          <div className="bg-white border border-[#E2E8F0] rounded-[6px] p-5 shadow-2xs flex flex-col gap-4">
            <h2 className="text-sm font-bold text-[#1E293B] border-b border-[#E2E8F0] pb-2.5">
              1. Package Details
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="text-xs font-bold text-[#4D4D4D] block mb-1">
                  Combo Package Title *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Arduino UNO R3 Starter Kit"
                  className="w-full h-10 px-3.5 rounded-[5px] border border-[#9CA3AF] bg-[#F9FAFB] text-sm text-[#1E293B] focus:outline-none focus:border-[#1877F2] focus:bg-white"
                />
              </div>

              <div className="md:col-span-2">
                <label className="text-xs font-bold text-[#4D4D4D] block mb-1">
                  Subtitle / Included Products Summary
                </label>
                <input
                  type="text"
                  value={subtitle}
                  onChange={(e) => setSubtitle(e.target.value)}
                  placeholder="e.g. Board arduino with USB cable (5 Products)"
                  className="w-full h-10 px-3.5 rounded-[5px] border border-[#9CA3AF] bg-[#F9FAFB] text-sm text-[#1E293B] focus:outline-none focus:border-[#1877F2] focus:bg-white"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-[#4D4D4D] block mb-1">
                  SKU Identifier *
                </label>
                <input
                  type="text"
                  required
                  value={sku}
                  onChange={(e) => setSku(e.target.value)}
                  placeholder="e.g. cpbd-uno-r3-bundle-5p"
                  className="w-full h-10 px-3.5 rounded-[5px] border border-[#9CA3AF] bg-[#F9FAFB] text-sm font-mono text-[#1E293B] focus:outline-none focus:border-[#1877F2] focus:bg-white"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-[#4D4D4D] block mb-1">
                  Category *
                </label>
                <select
                  value={categoryId}
                  onChange={(e) => setCategoryId(e.target.value)}
                  className="w-full h-10 px-3 rounded-[5px] border border-[#9CA3AF] bg-[#F9FAFB] text-xs font-semibold text-[#1E293B] focus:outline-none focus:border-[#1877F2] focus:bg-white"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-[#4D4D4D] block mb-1">
                  Publish Status
                </label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value as ComboStatus)}
                  className="w-full h-10 px-3 rounded-[5px] border border-[#9CA3AF] bg-[#F9FAFB] text-xs font-semibold text-[#1E293B] focus:outline-none focus:border-[#1877F2] focus:bg-white"
                >
                  <option value="ACTIVE">ACTIVE (Published)</option>
                  <option value="IN_ACTIVE">IN_ACTIVE (Unpublished)</option>
                  <option value="DRAFT">DRAFT</option>
                  <option value="DELETED">DELETED</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-[#4D4D4D] block mb-1">
                  Cover Image URL (Optional)
                </label>
                <input
                  type="text"
                  value={coverImageUrl}
                  onChange={(e) => setCoverImageUrl(e.target.value)}
                  placeholder="https://..."
                  className="w-full h-10 px-3.5 rounded-[5px] border border-[#9CA3AF] bg-[#F9FAFB] text-xs text-[#1E293B] focus:outline-none focus:border-[#1877F2] focus:bg-white"
                />
              </div>
            </div>
          </div>

          {/* Card 2: Selected Products in Bundle Table & Picker */}
          <ComboFormItemsTable
            items={items}
            catalogSearch={catalogSearch}
            onSearchChange={setCatalogSearch}
            onAddItem={handleAddItem}
            onUpdateQty={handleUpdateQty}
            onRemoveItem={handleRemoveItem}
          />
        </div>

        {/* Right Column (1 Col): Live Bundle Pricing & Stock Card */}
        <div className="flex flex-col gap-6">
          <ComboFormPricingCard
            financials={financials}
            bundleDiscountType={bundleDiscountType}
            onDiscountTypeChange={setBundleDiscountType}
            bundleDiscountValue={bundleDiscountValue}
            onDiscountValueChange={setBundleDiscountValue}
            manualStockCap={manualStockCap}
            onManualStockCapChange={setManualStockCap}
          />
        </div>
      </div>
    </div>
  );
};
