"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ComboFormView } from "./ComboFormView";
import { ComboFormState } from "./types";
import { INITIAL_COMBO_CATEGORIES, INITIAL_COMBOS } from "./mockCombos";
import { computeComboPricing } from "./comboEngine";

interface ComboEditPageContentProps {
  comboId: string;
}

export const ComboEditPageContent: React.FC<ComboEditPageContentProps> = ({
  comboId,
}) => {
  const router = useRouter();
  const [categories] = useState(INITIAL_COMBO_CATEGORIES);

  // Look up combo by id or cId
  const initialCombo =
    INITIAL_COMBOS.find((c) => c.id === comboId || c.cId.replace("#", "") === comboId) ||
    INITIAL_COMBOS[0];

  const handleSubmit = (formData: ComboFormState) => {
    const financials = computeComboPricing(
      formData.items,
      formData.bundleDiscountType,
      formData.bundleDiscountValue,
      formData.manualStockCap
    );

    const existingIdx = INITIAL_COMBOS.findIndex((c) => c.id === initialCombo.id);
    if (existingIdx >= 0) {
      INITIAL_COMBOS[existingIdx] = {
        ...INITIAL_COMBOS[existingIdx],
        title: formData.title,
        subtitle: formData.subtitle,
        sku: formData.sku,
        category: formData.categoryName,
        categoryId: formData.categoryId,
        status: formData.status,
        items: formData.items,
        regularTotal: financials.regularTotal,
        bundleDiscountType: financials.bundleDiscountType,
        bundleDiscountValue: financials.bundleDiscountValue,
        bundleDiscountAmount: financials.bundleDiscountAmount,
        finalPrice: financials.finalPrice,
        availableStock: financials.availableStock,
        manualStockCap: formData.manualStockCap,
        effectiveStock: financials.effectiveStock,
        coverImageUrl: formData.coverImageUrl,
        updatedAt: new Date().toISOString(),
      };
    }

    router.push("/products/combos");
  };

  return (
    <div className="w-full px-2 sm:px-4 py-4">
      <ComboFormView
        initialCombo={initialCombo}
        categories={categories}
        onSubmit={handleSubmit}
        isEditMode={true}
      />
    </div>
  );
};
