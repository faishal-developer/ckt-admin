"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ComboFormView } from "./ComboFormView";
import { ComboFormState, ComboPackage } from "./types";
import { INITIAL_COMBO_CATEGORIES, INITIAL_COMBOS } from "./mockCombos";
import { computeComboPricing } from "./comboEngine";

export const ComboNewPageContent: React.FC = () => {
  const router = useRouter();
  const [categories] = useState(INITIAL_COMBO_CATEGORIES);

  const handleSubmit = (formData: ComboFormState) => {
    const financials = computeComboPricing(
      formData.items,
      formData.bundleDiscountType,
      formData.bundleDiscountValue,
      formData.manualStockCap
    );

    const newCombo: ComboPackage = {
      id: `combo-${Date.now()}`,
      cId: `#C${Math.floor(1000 + Math.random() * 9000)}`,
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
      metrics: {
        views: 0,
        likes: 0,
        wishlist: 0,
        cartAdds: 0,
        bookmarks: 0,
        comments: 0,
        ratingScore: 5.0,
        reviewCount: 0,
        orders: 0,
        shares: 0,
        inquiries: 0,
      },
      coverImageUrl: formData.coverImageUrl,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    // In local prototype mode, we add to mock or persist
    INITIAL_COMBOS.unshift(newCombo);
    router.push("/products/combos");
  };

  return (
    <div className="w-full px-2 sm:px-4 py-4">
      <ComboFormView
        categories={categories}
        onSubmit={handleSubmit}
        isEditMode={false}
      />
    </div>
  );
};
