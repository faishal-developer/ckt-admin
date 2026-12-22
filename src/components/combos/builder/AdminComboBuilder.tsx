"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import { Plus, AlertCircle, CheckCircle } from "lucide-react";
import {
  ComboBuilderItem,
  ComboDiscountType,
  ComboStatus,
  ComboSummaryRecord,
} from "./types";
import { computeBuilderState } from "./builderEngine";
import {
  INITIAL_PRESET_COMBOS,
  INITIAL_COMBOS_RECORDS,
  CATEGORIES_LIST,
} from "./mockCatalogWithVariants";
import { ComboHeaderPill } from "./ComboHeaderPill";
import { ComboTopConfigCard } from "./ComboTopConfigCard";
import { ComboSimpleProductRow } from "./ComboSimpleProductRow";
import { ComboVariableProductRow } from "./ComboVariableProductRow";
import { ComboPricingSummaryFooter } from "./ComboPricingSummaryFooter";
import { ProductSearchModal } from "./ProductSearchModal";
import { ProductQuickPreviewModal } from "./ProductQuickPreviewModal";
import {
  fetchExistingCombosApi,
  fetchComboDetailApi,
  saveComboApi,
} from "./comboBuilderApi";

interface AdminComboBuilderProps {
  initialComboId?: string;
}

export const AdminComboBuilder: React.FC<AdminComboBuilderProps> = ({
  initialComboId,
}) => {
  const [title, setTitle] = useState("Arduino UNO R3 (DIP) Robotics Starter Kit");
  const [selectedComboId, setSelectedComboId] = useState(initialComboId || "");
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [discountType, setDiscountType] = useState<ComboDiscountType>("FLAT");
  const [discountAmount, setDiscountAmount] = useState<number | string>(100);
  const [items, setItems] = useState<ComboBuilderItem[]>(INITIAL_PRESET_COMBOS);
  const [existingCombos, setExistingCombos] = useState<ComboSummaryRecord[]>(
    INITIAL_COMBOS_RECORDS
  );

  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [previewProductId, setPreviewProductId] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [alertNotice, setAlertNotice] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const loadExistingCombos = useCallback(async () => {
    const list = await fetchExistingCombosApi();
    if (list.length > 0) setExistingCombos(list);
  }, []);

  const loadComboDetail = useCallback(async (comboId: string) => {
    const detail = await fetchComboDetailApi(comboId);
    if (detail) {
      setTitle(detail.title);
      setDiscountType(detail.discountType);
      setDiscountAmount(detail.discountValue);
      if (detail.items.length > 0) setItems(detail.items);
      setAlertNotice({
        type: "success",
        message: `Loaded combo "${detail.title}" for editing.`,
      });
    }
  }, []);

  useEffect(() => {
    let isMounted = true;
    async function init() {
      await loadExistingCombos();
      if (isMounted && initialComboId) {
        await loadComboDetail(initialComboId);
      }
    }
    init();
    return () => {
      isMounted = false;
    };
  }, [loadExistingCombos, loadComboDetail, initialComboId]);

  const { items: computedItems, financials } = useMemo(() => {
    const rawVal =
      typeof discountAmount === "string"
        ? parseFloat(discountAmount) || 0
        : discountAmount;
    return computeBuilderState(items, discountType, rawVal);
  }, [items, discountType, discountAmount]);

  const handleToggleActive = (itemId: string) => {
    setItems((prev) =>
      prev.map((it) => (it.id === itemId ? { ...it, isActive: !it.isActive } : it))
    );
  };

  const handleUpdateQty = (itemId: string, delta: number) => {
    setItems((prev) =>
      prev.map((it) => {
        if (it.id === itemId) {
          const nextQty = Math.max(1, Math.min(it.stock, it.quantity + delta));
          return { ...it, quantity: nextQty };
        }
        return it;
      })
    );
  };

  const handleRemoveItem = (itemId: string) => {
    setItems((prev) => prev.filter((it) => it.id !== itemId));
  };

  const handleToggleExpand = (itemId: string) => {
    setItems((prev) =>
      prev.map((it) =>
        it.id === itemId ? { ...it, isExpanded: !it.isExpanded } : it
      )
    );
  };

  const handleToggleVariantActive = (itemId: string, variantId: string) => {
    setItems((prev) =>
      prev.map((it) => {
        if (it.id === itemId && it.variants) {
          return {
            ...it,
            variants: it.variants.map((v) =>
              v.id === variantId ? { ...v, isActive: !v.isActive } : v
            ),
          };
        }
        return it;
      })
    );
  };

  const handleUpdateVariantQty = (
    itemId: string,
    variantId: string,
    delta: number
  ) => {
    setItems((prev) =>
      prev.map((it) => {
        if (it.id === itemId && it.variants) {
          return {
            ...it,
            variants: it.variants.map((v) => {
              if (v.id === variantId) {
                const nextQty = Math.max(1, Math.min(v.stock, v.quantity + delta));
                return { ...v, quantity: nextQty };
              }
              return v;
            }),
          };
        }
        return it;
      })
    );
  };

  const handleSelectCombo = (comboId: string) => {
    setSelectedComboId(comboId);
    if (!comboId) {
      handleResetToNew();
      return;
    }
    loadComboDetail(comboId);
  };

  const handleResetToNew = () => {
    setSelectedComboId("");
    setTitle("");
    setDiscountType("FLAT");
    setDiscountAmount(0);
    setAlertNotice(null);
  };

  const handleSubmit = async (targetStatus: ComboStatus) => {
    if (!title.trim() || title.trim().length < 3) {
      setAlertNotice({
        type: "error",
        message: "Combo title must be at least 3 characters.",
      });
      return;
    }

    if (financials.activeItemCount === 0) {
      setAlertNotice({
        type: "error",
        message: "At least 1 active (toggled ON) product or variant is required.",
      });
      return;
    }

    const numDiscount =
      typeof discountAmount === "string"
        ? parseFloat(discountAmount) || 0
        : discountAmount;

    if (numDiscount < 0) {
      setAlertNotice({
        type: "error",
        message: "Discount amount cannot be negative.",
      });
      return;
    }

    if (discountType === "PERCENTAGE" && numDiscount > 100) {
      setAlertNotice({
        type: "error",
        message: "Percentage discount cannot exceed 100%.",
      });
      return;
    }

    if (discountType === "FLAT" && numDiscount > financials.originalTotal) {
      setAlertNotice({
        type: "error",
        message: `Flat discount (৳${numDiscount}) cannot exceed Original Total (৳${financials.originalTotal}).`,
      });
      return;
    }

    setIsSaving(true);
    setAlertNotice(null);

    const payload = {
      title: title.trim(),
      status: targetStatus,
      discountType,
      discountValue: numDiscount,
      items: items.map((it, idx) => ({
        productId: it.productId,
        variantId: it.selectedVariantId,
        quantity: it.quantity,
        isActive: it.isActive,
        sortOrder: idx,
      })),
    };

    const res = await saveComboApi(selectedComboId || undefined, payload);
    setIsSaving(false);

    if (res.success) {
      setAlertNotice({
        type: "success",
        message: res.message,
      });
      if (!selectedComboId && res.id) {
        setSelectedComboId(res.id);
      }
      loadExistingCombos();
    } else {
      setAlertNotice({
        type: "error",
        message: res.message,
      });
    }
  };

  const existingItemIds = items.map((it) => it.productId);

  return (
    <div className="w-full max-w-[1000px] mx-auto bg-white border border-slate-300 rounded-[5px] p-4 sm:p-6 space-y-6 shadow-sm">
      <ComboHeaderPill
        isEditMode={Boolean(selectedComboId)}
        activeComboTitle={title}
        onResetToNew={handleResetToNew}
      />

      {alertNotice && (
        <div
          className={`p-3 rounded-[5px] text-xs font-semibold flex items-center gap-2 ${
            alertNotice.type === "error"
              ? "bg-red-50 border border-red-200 text-red-700"
              : "bg-emerald-50 border border-emerald-200 text-emerald-800"
          }`}
        >
          {alertNotice.type === "error" ? (
            <AlertCircle className="w-4 h-4 text-red-500 shrink-0" />
          ) : (
            <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
          )}
          <span>{alertNotice.message}</span>
        </div>
      )}

      <ComboTopConfigCard
        title={title}
        onTitleChange={setTitle}
        existingCombos={existingCombos}
        selectedComboId={selectedComboId}
        onSelectCombo={handleSelectCombo}
        categories={CATEGORIES_LIST}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        discountType={discountType}
        onDiscountTypeChange={setDiscountType}
        discountAmount={discountAmount}
        onDiscountAmountChange={setDiscountAmount}
      />

      <div className="flex justify-center">
        <button
          type="button"
          onClick={() => setIsSearchModalOpen(true)}
          className="w-full max-w-[500px] h-[40px] rounded-[5px] bg-[#1877F2] hover:bg-[#166FE5] text-white font-semibold text-sm flex items-center justify-center gap-2 border border-slate-300 cursor-pointer shadow-xs transition-colors"
        >
          <Plus className="w-4 h-4" />
          <span>Add Product</span>
        </button>
      </div>

      <div className="space-y-3.5">
        {computedItems.length === 0 ? (
          <div className="py-12 border-2 border-dashed border-slate-200 rounded-[5px] text-center text-xs text-[#9CA3AF]">
            No products added to this combo yet. Click &quot;Add Product&quot; to build your bundle package.
          </div>
        ) : (
          computedItems.map((item, idx) =>
            item.isVariable ? (
              <ComboVariableProductRow
                key={item.id}
                item={item}
                index={idx + 1}
                onToggleExpand={handleToggleExpand}
                onToggleVariantActive={handleToggleVariantActive}
                onUpdateVariantQty={handleUpdateVariantQty}
                onRemove={handleRemoveItem}
                onQuickView={setPreviewProductId}
              />
            ) : (
              <ComboSimpleProductRow
                key={item.id}
                item={item}
                index={idx + 1}
                onToggleActive={handleToggleActive}
                onUpdateQty={handleUpdateQty}
                onRemove={handleRemoveItem}
                onQuickView={setPreviewProductId}
              />
            )
          )
        )}
      </div>

      <ComboPricingSummaryFooter
        financials={financials}
        isSaving={isSaving}
        onSaveAsDraft={() => handleSubmit("DRAFT")}
        onSaveAndPublish={() => handleSubmit("PUBLISHED")}
      />

      {isSearchModalOpen && (
        <ProductSearchModal
          isOpen={isSearchModalOpen}
          onClose={() => setIsSearchModalOpen(false)}
          onAddItems={(newItems: ComboBuilderItem[]) => setItems((prev) => [...prev, ...newItems])}
          initialCategory={selectedCategory}
          categories={CATEGORIES_LIST}
          existingItemIds={existingItemIds}
        />
      )}

      {previewProductId && (
        <ProductQuickPreviewModal
          key={previewProductId}
          productId={previewProductId}
          isOpen={Boolean(previewProductId)}
          onClose={() => setPreviewProductId(null)}
        />
      )}
    </div>
  );
};
