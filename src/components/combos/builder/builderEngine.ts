// admin/src/components/combos/builder/builderEngine.ts
import { ComboBuilderFinancials, ComboBuilderItem, ComboDiscountType } from "./types";

/**
 * Calculates the original subtotal from all active items and active variants.
 */
export function calculateOriginalTotal(items: ComboBuilderItem[]): number {
  if (!items || items.length === 0) return 0;

  return items.reduce((acc, item) => {
    if (item.isVariable && item.variants && item.variants.length > 0) {
      const variantsSum = item.variants.reduce((varAcc, variant) => {
        if (!variant.isActive) return varAcc;
        const price = Math.max(0, variant.originalPrice || 0);
        const qty = Math.max(1, variant.quantity || 1);
        return varAcc + price * qty;
      }, 0);
      return acc + variantsSum;
    }

    if (!item.isActive) return acc;
    const price = Math.max(0, item.originalPrice || 0);
    const qty = Math.max(1, item.quantity || 1);
    return acc + price * qty;
  }, 0);
}

/**
 * Calculates effective discount based on discount type and raw amount input.
 */
export function calculateEffectiveDiscount(
  originalTotal: number,
  discountType: ComboDiscountType,
  amountInput: number
): number {
  if (originalTotal <= 0) return 0;
  const safeVal = Math.max(0, amountInput || 0);

  if (discountType === "PERCENTAGE") {
    const clampedPercent = Math.min(100, safeVal);
    const calculated = (originalTotal * clampedPercent) / 100;
    return Number(calculated.toFixed(2));
  }

  // FLAT discount capped at originalTotal
  return Number(Math.min(originalTotal, safeVal).toFixed(2));
}

/**
 * Calculates Grand Total = max(0, originalTotal - effectiveDiscount)
 */
export function calculateGrandTotal(
  originalTotal: number,
  effectiveDiscount: number
): number {
  return Math.max(0, Number((originalTotal - effectiveDiscount).toFixed(2)));
}

/**
 * Proportional Unit Discount Formula:
 * effectiveUnitPrice = unitPrice - (unitPrice / originalTotal) * effectiveDiscount
 */
export function calculateProportionalUnitPrice(
  unitPrice: number,
  originalTotal: number,
  effectiveDiscount: number
): number {
  if (originalTotal <= 0 || unitPrice <= 0 || effectiveDiscount <= 0) {
    return unitPrice;
  }
  const ratio = unitPrice / originalTotal;
  const shareOfDiscount = ratio * effectiveDiscount;
  const result = Math.max(0, unitPrice - shareOfDiscount);
  return Math.round(result);
}

/**
 * Computes full financials and updates proportional unit prices on all items and variants.
 */
export function computeBuilderState(
  items: ComboBuilderItem[],
  discountType: ComboDiscountType,
  discountAmountInput: number
): { items: ComboBuilderItem[]; financials: ComboBuilderFinancials } {
  const originalTotal = calculateOriginalTotal(items);
  const effectiveDiscount = calculateEffectiveDiscount(
    originalTotal,
    discountType,
    discountAmountInput
  );
  const grandTotal = calculateGrandTotal(originalTotal, effectiveDiscount);
  const discountedSubtotal = Math.max(0, originalTotal - effectiveDiscount);

  let activeItemCount = 0;

  const updatedItems = items.map((item) => {
    if (item.isVariable && item.variants && item.variants.length > 0) {
      const updatedVariants = item.variants.map((v) => {
        if (v.isActive) activeItemCount += 1;
        const effectivePrice = v.isActive
          ? calculateProportionalUnitPrice(v.originalPrice, originalTotal, effectiveDiscount)
          : v.originalPrice;
        return {
          ...v,
          effectiveUnitPrice: effectivePrice,
        };
      });

      return {
        ...item,
        variants: updatedVariants,
      };
    }

    if (item.isActive) activeItemCount += 1;
    const effectivePrice = item.isActive
      ? calculateProportionalUnitPrice(item.originalPrice, originalTotal, effectiveDiscount)
      : item.originalPrice;

    return {
      ...item,
      effectiveUnitPrice: effectivePrice,
    };
  });

  return {
    items: updatedItems,
    financials: {
      originalTotal,
      discountType,
      discountAmountInput,
      effectiveDiscount,
      discountedSubtotal,
      grandTotal,
      activeItemCount,
    },
  };
}
