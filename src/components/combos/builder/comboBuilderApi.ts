// admin/src/components/combos/builder/comboBuilderApi.ts
import { ComboBuilderItem, ComboStatus, ComboDiscountType, ComboSummaryRecord } from "./types";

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
  const res = await fetch("/api/admin/combos?limit=50");
  const json = await res.json();
  if (json.success && json.data?.items) {
    return json.data.items;
  }
  return [];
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
  const res = await fetch(`/api/admin/combos/${comboId}`);
  const json = await res.json();
  if (!json.success || !json.data) return null;

  const c = json.data;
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
  const endpoint = comboId
    ? `/api/admin/combos/${comboId}`
    : "/api/admin/combos";
  const method = comboId ? "PATCH" : "POST";

  const res = await fetch(endpoint, {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const json = await res.json();
  return {
    success: Boolean(json.success),
    message: json.message || (json.success ? "Saved successfully" : "Error"),
    id: json.data?.id,
  };
}
