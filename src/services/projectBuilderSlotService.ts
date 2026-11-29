import { MOCK_CATALOG_PRODUCTS } from "@/components/project-builder/mockProjectBuilder";
import {
  CatalogProductOption,
  ProjectComponentProduct,
  ProjectProductStatusFilter,
  SlotProductsResponse,
  SlotTemplateOption,
} from "@/components/project-builder/types";
import { pbStore, persistPbCoreToDisk, syncPbCoreFromDisk } from "./projectBuilderStore";

export function getSlotTemplates(): SlotTemplateOption[] {
  syncPbCoreFromDisk();
  const seen = new Map<string, SlotTemplateOption>();
  for (const s of pbStore.slots) {
    const key = s.name.toLowerCase();
    if (!seen.has(key)) {
      seen.set(key, { name: s.name, iconUrl: s.iconUrl, helperText: s.helperText });
    }
  }
  return Array.from(seen.values()).sort((a, b) => a.name.localeCompare(b.name));
}

export function getSlotProducts(params: {
  slotId: string;
  search?: string;
  status?: ProjectProductStatusFilter;
  page?: number;
  limit?: number;
}): SlotProductsResponse {
  syncPbCoreFromDisk();
  const { slotId, search = "", status = "all", page = 1, limit = 10 } = params;
  const allForSlot = pbStore.slotProducts
    .filter((sp) => sp.componentSlotId === slotId)
    .sort((a, b) => a.serialNumber - b.serialNumber);

  const counts = {
    all: allForSlot.length,
    active: allForSlot.filter((x) => x.isActive).length,
    inactive: allForSlot.filter((x) => !x.isActive).length,
  };

  let filtered = allForSlot;
  if (status === "active") filtered = filtered.filter((x) => x.isActive);
  if (status === "inactive") filtered = filtered.filter((x) => !x.isActive);

  if (search.trim()) {
    const q = search.trim().toLowerCase();
    filtered = filtered.filter(
      (x) =>
        x.product.name.toLowerCase().includes(q) ||
        x.product.code.toLowerCase().includes(q) ||
        x.product.sku.toLowerCase().includes(q)
    );
  }

  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / limit));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const start = (safePage - 1) * limit;

  return {
    items: filtered.slice(start, start + limit),
    pagination: { page: safePage, limit, total, totalPages },
    counts,
  };
}

export function getCatalogProducts(search = ""): CatalogProductOption[] {
  if (!search.trim()) return MOCK_CATALOG_PRODUCTS;
  const q = search.trim().toLowerCase();
  return MOCK_CATALOG_PRODUCTS.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.sku.toLowerCase().includes(q) ||
      p.code.toLowerCase().includes(q) ||
      p.categoryPath.toLowerCase().includes(q)
  );
}

export function assignProductsToSlot(slotId: string, productIds: string[]): ProjectComponentProduct[] {
  syncPbCoreFromDisk();
  const existingForSlot = pbStore.slotProducts.filter((sp) => sp.componentSlotId === slotId);
  const existingIds = new Set(existingForSlot.map((sp) => sp.productId));
  let maxSn = existingForSlot.reduce((max, item) => Math.max(max, item.serialNumber), 0);

  const added: ProjectComponentProduct[] = [];
  for (const productId of productIds) {
    if (existingIds.has(productId)) continue;
    const product = MOCK_CATALOG_PRODUCTS.find((p) => p.id === productId);
    if (!product) continue;
    maxSn += 1;
    const record: ProjectComponentProduct = {
      id: `sp-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      componentSlotId: slotId,
      productId,
      serialNumber: maxSn,
      isActive: true,
      compatibilityTags: product.compatibilityTags ?? [],
      product,
    };
    pbStore.slotProducts.push(record);
    added.push(record);
  }
  persistPbCoreToDisk();
  return added;
}

export function updateSlotProduct(
  id: string,
  updates: { isActive?: boolean; serialNumber?: number }
): ProjectComponentProduct | null {
  syncPbCoreFromDisk();
  const record = pbStore.slotProducts.find((sp) => sp.id === id);
  if (!record) return null;
  if (typeof updates.isActive === "boolean") record.isActive = updates.isActive;
  if (typeof updates.serialNumber === "number" && updates.serialNumber >= 1) {
    record.serialNumber = Math.floor(updates.serialNumber);
  }
  persistPbCoreToDisk();
  return record;
}

export function reorderSlotProducts(
  slotId: string,
  items: Array<{ id: string; serialNumber: number }>
): ProjectComponentProduct[] {
  syncPbCoreFromDisk();
  const map = new Map(items.map((i) => [i.id, i.serialNumber]));
  pbStore.slotProducts.forEach((sp) => {
    if (sp.componentSlotId === slotId && map.has(sp.id)) {
      sp.serialNumber = map.get(sp.id)!;
    }
  });
  persistPbCoreToDisk();
  return pbStore.slotProducts
    .filter((sp) => sp.componentSlotId === slotId)
    .sort((a, b) => a.serialNumber - b.serialNumber);
}

export function removeSlotProduct(id: string): boolean {
  syncPbCoreFromDisk();
  const before = pbStore.slotProducts.length;
  pbStore.slotProducts = pbStore.slotProducts.filter((sp) => sp.id !== id);
  const removed = pbStore.slotProducts.length < before;
  if (removed) persistPbCoreToDisk();
  return removed;
}

export function bulkRemoveSlotProducts(slotId: string, ids: string[]): number {
  syncPbCoreFromDisk();
  const idSet = new Set(ids);
  const before = pbStore.slotProducts.length;
  pbStore.slotProducts = pbStore.slotProducts.filter(
    (sp) => !(sp.componentSlotId === slotId && idSet.has(sp.id))
  );
  const count = before - pbStore.slotProducts.length;
  if (count > 0) persistPbCoreToDisk();
  return count;
}

export function exportSlotProductsCsv(slotId: string): string {
  syncPbCoreFromDisk();
  const items = pbStore.slotProducts
    .filter((sp) => sp.componentSlotId === slotId)
    .sort((a, b) => a.serialNumber - b.serialNumber);
  const headers = ["SN", "P-ID", "Name", "SKU", "Category", "Regular Price", "Sale Price", "Stock", "Status"];
  const escape = (v: string | number) => `"${String(v).replace(/"/g, '""')}"`;
  const rows = items.map((sp) =>
    [
      sp.serialNumber,
      sp.product.code,
      sp.product.name,
      sp.product.sku,
      sp.product.categoryPath,
      sp.product.regularPrice,
      sp.product.salePrice,
      sp.product.stockQty,
      sp.isActive ? "Active" : "Inactive",
    ]
      .map(escape)
      .join(",")
  );
  return [headers.join(","), ...rows].join("\n");
}
