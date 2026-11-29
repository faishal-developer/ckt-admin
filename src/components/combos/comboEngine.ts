// admin/src/components/combos/comboEngine.ts
import { BundleDiscountType, ComboPackageItem } from "./types";

/**
 * Bundle Pricing Formula (CRITICAL BUSINESS RULE):
 * Individual products in the catalog may have standalone discount prices.
 * When combined into a Combo/Bundle package, standalone product-level discounts MUST NOT apply.
 * Every product is valued strictly at its `regularPrice`.
 *
 * Combo Regular Total = Sum(Product_i.regularPrice * quantity_i)
 * Final Combo Price = max(0, Combo Regular Total - Bundle Discount Amount)
 *
 * Example:
 * Product 1: regularPrice = 100 (standalone discount 80 ignored).
 * Product 2: regularPrice = 100.
 * Regular Total = 100 + 100 = 200 ৳.
 * Bundle Discount = 30 ৳.
 * Final Combo Price = 200 - 30 = 170 ৳.
 */

export function calculateComboRegularTotal(items: ComboPackageItem[]): number {
  if (!items || items.length === 0) return 0;
  return items.reduce((acc, item) => {
    const unitPrice = Math.max(0, item.regularPrice || 0);
    const qty = Math.max(1, item.quantity || 1);
    return acc + unitPrice * qty;
  }, 0);
}

export function calculateBundleDiscountAmount(
  regularTotal: number,
  discountType: BundleDiscountType,
  discountValue: number
): number {
  if (regularTotal <= 0) return 0;
  const safeVal = Math.max(0, discountValue || 0);

  if (discountType === "percentage") {
    // Percentage discount cannot exceed 100%
    const boundedPct = Math.min(100, safeVal);
    const calculated = (regularTotal * boundedPct) / 100;
    return Math.round(calculated);
  }

  // Fixed discount cannot exceed regularTotal
  return Math.min(regularTotal, Math.round(safeVal));
}

export function calculateFinalComboPrice(
  regularTotal: number,
  discountAmount: number
): number {
  return Math.max(0, regularTotal - discountAmount);
}

/**
 * Combo Stock Calculation Formula:
 * Available Combo Stock = min_{i=1..n} floor(Product_i.stock / quantity_i)
 *
 * If a manual stock cap is provided:
 * Effective Combo Stock = min(manualStockCap, Available Combo Stock)
 */
export function calculateAvailableComboStock(items: ComboPackageItem[]): number {
  if (!items || items.length === 0) return 0;
  const availablePerItem = items.map((item) => {
    const qty = Math.max(1, item.quantity || 1);
    const stock = Math.max(0, item.stock || 0);
    return Math.floor(stock / qty);
  });
  return Math.max(0, Math.min(...availablePerItem));
}

export function calculateEffectiveComboStock(
  availableStock: number,
  manualStockCap?: number | null
): number {
  if (manualStockCap !== undefined && manualStockCap !== null && manualStockCap >= 0) {
    return Math.min(availableStock, manualStockCap);
  }
  return availableStock;
}

export interface ComputedComboFinancials {
  regularTotal: number;
  bundleDiscountType: BundleDiscountType;
  bundleDiscountValue: number;
  bundleDiscountAmount: number;
  finalPrice: number;
  availableStock: number;
  effectiveStock: number;
}

export function computeComboPricing(
  items: ComboPackageItem[],
  discountType: BundleDiscountType,
  discountValue: number,
  manualStockCap?: number | null
): ComputedComboFinancials {
  const regularTotal = calculateComboRegularTotal(items);
  const bundleDiscountAmount = calculateBundleDiscountAmount(regularTotal, discountType, discountValue);
  const finalPrice = calculateFinalComboPrice(regularTotal, bundleDiscountAmount);
  const availableStock = calculateAvailableComboStock(items);
  const effectiveStock = calculateEffectiveComboStock(availableStock, manualStockCap);

  return {
    regularTotal,
    bundleDiscountType: discountType,
    bundleDiscountValue: discountValue,
    bundleDiscountAmount,
    finalPrice,
    availableStock,
    effectiveStock,
  };
}
