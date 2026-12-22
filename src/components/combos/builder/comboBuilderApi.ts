// admin/src/components/combos/builder/comboBuilderApi.ts
import { ComboBuilderItem, ComboStatus, ComboDiscountType, ComboSummaryRecord } from "./types";
import { comboAdminService } from "@/services/comboAdminService";

export interface ComboSavePayload {
  title: string;
  status: ComboStatus;
  discountType: ComboDiscountType;
  discountValue: number;
  items: Array<{
    productId: string;
    variantId?: string;
    quantity: number;
    isActive: boolean;
    sortOrder: number;
  }>;
}

export async function fetchExistingCombosApi(): Promise<ComboSummaryRecord[]> {
  return comboAdminService.listCombos({ limit: 50 }).items;
}

interface ServerApiItem {
  id?: string;
  productId: string;
  productCode?: string;
  productTitle?: string;
  sku?: string;
  category?: string;
  thumbnailUrl?: string;
  unitPriceSnapshot?: number;
  discountedUnitPriceSnapshot?: number;
  quantity?: number;
  stock?: number;
  isActive?: boolean;
  variantId?: string;
}

export async function fetchComboDetailApi(comboId: string): Promise<{
  title: string;
  discountType: ComboDiscountType;
  discountValue: number;
  items: ComboBuilderItem[];
} | null> {
  const c = comboAdminService.getComboById(comboId);
  if (!c) return null;

  const items: ComboBuilderItem[] = Array.isArray(c.items)
    ? (c.items as ServerApiItem[]).map((it) => ({
        id: it.id || `item-${it.productId}`,
        productId: it.productId,
        code: it.productCode || `#P-${it.productId}`,
        title: it.productTitle || "Product",
        sku: it.sku || "",
        category: it.category || "General",
        thumbnailUrl:
          it.thumbnailUrl ||
          "https://images.unsplash.com/photo-1553406830-ef2513450d76?w=200",
        originalPrice: it.unitPriceSnapshot ?? 100,
        effectiveUnitPrice:
          it.discountedUnitPriceSnapshot ?? it.unitPriceSnapshot ?? 100,
        quantity: it.quantity || 1,
        stock: it.stock || 50,
        isActive: it.isActive !== false,
        isVariable: Boolean(it.variantId),
        selectedVariantId: it.variantId,
      }))
    : [];

  return {
    title: c.title || "",
    discountType: c.discountType || "FLAT",
    discountValue: c.discountValue ?? 0,
    items,
  };
}

export async function saveComboApi(
  comboId: string | undefined,
  payload: ComboSavePayload
): Promise<{ success: boolean; message: string; id?: string }> {
  try {
    const saved = comboId
      ? comboAdminService.updateCombo(comboId, payload)
      : comboAdminService.createCombo(payload);
    if (!saved) {
      return { success: false, message: "Combo not found." };
    }
    return {
      success: true,
      message: "Saved successfully",
      id: saved.id,
    };
  } catch (err) {
    return {
      success: false,
      message: err instanceof Error ? err.message : "Error",
    };
  }
}
