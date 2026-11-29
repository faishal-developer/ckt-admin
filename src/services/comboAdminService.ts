// admin/src/services/comboAdminService.ts
import { MOCK_BUILDER_CATALOG } from "@/components/combos/builder/mockCatalogWithVariants";
import {
  calculateEffectiveDiscount,
  calculateGrandTotal,
  calculateProportionalUnitPrice,
} from "@/components/combos/builder/builderEngine";
import {
  ComboDiscountType,
  ComboStatus,
} from "@/components/combos/builder/types";
import { persistCombosToDisk, syncCombosFromDisk } from "./comboPersistence";

export interface ServerComboItemPayload {
  productId: string;
  variantId?: string;
  quantity: number;
  isActive: boolean;
  sortOrder?: number;
}

export interface ServerComboCreatePayload {
  title: string;
  status: ComboStatus;
  discountType: ComboDiscountType;
  discountValue: number;
  items: ServerComboItemPayload[];
}

export interface ServerComboItemRecord {
  id: string;
  comboId: string;
  productId: string;
  variantId?: string;
  productCode: string;
  productTitle: string;
  sku: string;
  category: string;
  thumbnailUrl: string;
  quantity: number;
  isActive: boolean;
  sortOrder: number;
  unitPriceSnapshot: number;
  discountedUnitPriceSnapshot: number;
  stock: number;
}

export interface ServerComboRecord {
  id: string;
  title: string;
  slug: string;
  status: ComboStatus;
  discountType: ComboDiscountType;
  discountValue: number;
  originalTotal: number;
  discountAmount: number;
  grandTotal: number;
  activeItemCount: number;
  items: ServerComboItemRecord[];
  createdAt: string;
  updatedAt: string;
  deletedAt?: string | null;
}

// In-memory data store for Next.js App Router API
let COMBOS_STORE: ServerComboRecord[] = [
  {
    id: "combo-starter-kit",
    title: "Arduino UNO R3 Robotics Starter Pack",
    slug: "arduino-uno-r3-robotics-starter-pack",
    status: "PUBLISHED",
    discountType: "FLAT",
    discountValue: 300,
    originalTotal: 1160,
    discountAmount: 300,
    grandTotal: 860,
    activeItemCount: 3,
    items: [
      {
        id: "ci-1",
        comboId: "combo-starter-kit",
        productId: "prod-2026",
        productCode: "#P2026",
        productTitle: "Arduino UNO R3 (DIP) Made in China",
        sku: "cpbdarduinounor3italy",
        category: "Arduino, ESP & Pi",
        thumbnailUrl: "https://images.unsplash.com/photo-1553406830-ef2513450d76?w=200&auto=format&fit=crop&q=60",
        quantity: 1,
        isActive: true,
        sortOrder: 0,
        unitPriceSnapshot: 300,
        discountedUnitPriceSnapshot: 222,
        stock: 25,
      },
      {
        id: "ci-2",
        comboId: "combo-starter-kit",
        productId: "prod-2027",
        variantId: "var-2027-a",
        productCode: "#P2027-A",
        productTitle: "NodeMCU Type-C (30 Pin Black Edition)",
        sku: "cpbd-esp32-typec-30p",
        category: "Arduino, ESP & Pi",
        thumbnailUrl: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=200&auto=format&fit=crop&q=60",
        quantity: 1,
        isActive: true,
        sortOrder: 1,
        unitPriceSnapshot: 580,
        discountedUnitPriceSnapshot: 430,
        stock: 20,
      },
      {
        id: "ci-3",
        comboId: "combo-starter-kit",
        productId: "prod-2029",
        productCode: "#P2029",
        productTitle: "16x2 I2C Blue Backlight Character LCD Display",
        sku: "cpbdlcd1602i2c",
        category: "Sensors & Displays",
        thumbnailUrl: "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=200&auto=format&fit=crop&q=60",
        quantity: 1,
        isActive: true,
        sortOrder: 2,
        unitPriceSnapshot: 280,
        discountedUnitPriceSnapshot: 208,
        stock: 50,
      },
    ],
    createdAt: "2026-11-20T10:00:00Z",
    updatedAt: "2026-11-20T10:00:00Z",
    deletedAt: null,
  },
];

function hydrateComboStock(combo: ServerComboRecord): ServerComboRecord {
  const refreshedItems = combo.items.map((it) => {
    const catalogProd = MOCK_BUILDER_CATALOG.find((p) => p.id === it.productId);
    const catalogVar = catalogProd?.variants?.find((v) => v.id === it.variantId);
    const liveStock = catalogVar ? catalogVar.stock : (catalogProd ? catalogProd.stock : it.stock);
    return { ...it, stock: liveStock };
  });
  return { ...combo, items: refreshedItems };
}

export const comboAdminService = {
  // 1. List Combos with search & pagination
  listCombos: (query: { search?: string; status?: string; page?: number; limit?: number }) => {
    syncCombosFromDisk(COMBOS_STORE);
    let list = COMBOS_STORE.filter((c) => !c.deletedAt);

    if (query.status && query.status !== "ALL") {
      list = list.filter((c) => c.status === query.status);
    }

    if (query.search?.trim()) {
      const q = query.search.toLowerCase().trim();
      list = list.filter(
        (c) =>
          c.title.toLowerCase().includes(q) ||
          c.slug.toLowerCase().includes(q) ||
          c.items.some((it) => it.productTitle.toLowerCase().includes(q))
      );
    }

    const page = Math.max(1, query.page || 1);
    const limit = Math.max(1, query.limit || 10);
    const totalRecords = list.length;
    const totalPages = Math.ceil(totalRecords / limit);
    const start = (page - 1) * limit;
    const paginatedItems = list.slice(start, start + limit);

    return {
      items: paginatedItems.map((c) => ({
        id: c.id,
        title: c.title,
        slug: c.slug,
        status: c.status,
        discountType: c.discountType,
        discountValue: c.discountValue,
        originalTotal: c.originalTotal,
        grandTotal: c.grandTotal,
        activeItemCount: c.activeItemCount,
        updatedAt: c.updatedAt,
      })),
      pagination: {
        page,
        limit,
        totalRecords,
        totalPages,
      },
    };
  },

  // 2. Get Combo by ID with full item details joined with catalog
  getComboById: (id: string) => {
    syncCombosFromDisk(COMBOS_STORE);
    const found = COMBOS_STORE.find((c) => c.id === id && !c.deletedAt);
    if (!found) return null;
    return hydrateComboStock(found);
  },

  // 2b. List active published combos with full item snapshots for storefront
  listPublicCombos: (limit = 100): ServerComboRecord[] => {
    syncCombosFromDisk(COMBOS_STORE);
    return COMBOS_STORE.filter((c) => !c.deletedAt && c.status === "PUBLISHED")
      .slice(0, Math.max(1, limit))
      .map((combo) => {
        const refreshed = hydrateComboStock(combo);
        return {
          ...refreshed,
          items: refreshed.items.filter((it) => it.isActive !== false),
        };
      });
  },

  // 3. Create Combo with strict server calculation
  createCombo: (payload: ServerComboCreatePayload) => {
    syncCombosFromDisk(COMBOS_STORE);
    const comboId = `combo-${Date.now()}`;
    const slug = payload.title.toLowerCase().replace(/[^a-z0-9]+/g, "-");

    // Hydrate & validate each item against catalog
    let originalTotal = 0;
    let activeItemCount = 0;

    const hydratedItems: ServerComboItemRecord[] = payload.items.map((it, idx) => {
      const catalogProd = MOCK_BUILDER_CATALOG.find((p) => p.id === it.productId);
      if (!catalogProd) {
        throw new Error(`Product with ID ${it.productId} does not exist in catalog.`);
      }

      let unitPrice = catalogProd.basePrice;
      let title = catalogProd.title;
      let sku = catalogProd.sku;
      let code = catalogProd.code;
      let thumb = catalogProd.thumbnailUrl;
      let stock = catalogProd.stock;

      if (it.variantId && catalogProd.variants) {
        const variant = catalogProd.variants.find((v) => v.id === it.variantId);
        if (!variant) {
          throw new Error(`Variant ${it.variantId} not found on product ${it.productId}`);
        }
        unitPrice = variant.price;
        title = `${catalogProd.title} (${variant.title})`;
        sku = variant.sku;
        code = variant.code;
        thumb = variant.thumbnailUrl;
        stock = variant.stock;
      }

      const qty = Math.max(1, it.quantity || 1);
      if (it.isActive) {
        originalTotal += unitPrice * qty;
        activeItemCount += 1;
      }

      return {
        id: `ci-${Date.now()}-${idx}`,
        comboId,
        productId: it.productId,
        variantId: it.variantId,
        productCode: code,
        productTitle: title,
        sku,
        category: catalogProd.category,
        thumbnailUrl: thumb,
        quantity: qty,
        isActive: it.isActive,
        sortOrder: it.sortOrder ?? idx,
        unitPriceSnapshot: unitPrice,
        discountedUnitPriceSnapshot: unitPrice,
        stock,
      };
    });

    // Server-side financial recalculation
    const effectiveDiscount = calculateEffectiveDiscount(
      originalTotal,
      payload.discountType,
      payload.discountValue
    );
    const grandTotal = calculateGrandTotal(originalTotal, effectiveDiscount);

    // Apply proportional unit discount snapshots
    const itemsWithDiscountSnapshots = hydratedItems.map((it) => ({
      ...it,
      discountedUnitPriceSnapshot: it.isActive
        ? calculateProportionalUnitPrice(it.unitPriceSnapshot, originalTotal, effectiveDiscount)
        : it.unitPriceSnapshot,
    }));

    const newRecord: ServerComboRecord = {
      id: comboId,
      title: payload.title.trim(),
      slug,
      status: payload.status,
      discountType: payload.discountType,
      discountValue: payload.discountValue,
      originalTotal,
      discountAmount: effectiveDiscount,
      grandTotal,
      activeItemCount,
      items: itemsWithDiscountSnapshots,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      deletedAt: null,
    };

    COMBOS_STORE.unshift(newRecord);
    persistCombosToDisk(COMBOS_STORE);
    return newRecord;
  },

  // 4. Atomic Patch / Update Combo
  updateCombo: (id: string, payload: Partial<ServerComboCreatePayload>) => {
    syncCombosFromDisk(COMBOS_STORE);
    const existing = COMBOS_STORE.find((c) => c.id === id && !c.deletedAt);
    if (!existing) return null;

    if (payload.title) {
      existing.title = payload.title.trim();
      existing.slug = payload.title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    }
    if (payload.status) existing.status = payload.status;
    if (payload.discountType) existing.discountType = payload.discountType;
    if (payload.discountValue !== undefined) existing.discountValue = payload.discountValue;

    if (payload.items) {
      const nextCreated = comboAdminService.createCombo({
        title: existing.title,
        status: existing.status,
        discountType: existing.discountType,
        discountValue: existing.discountValue,
        items: payload.items,
      });

      // replace existing with recalculated
      existing.originalTotal = nextCreated.originalTotal;
      existing.discountAmount = nextCreated.discountAmount;
      existing.grandTotal = nextCreated.grandTotal;
      existing.activeItemCount = nextCreated.activeItemCount;
      existing.items = nextCreated.items;

      // remove the temp entry created by helper
      COMBOS_STORE = COMBOS_STORE.filter((c) => c.id !== nextCreated.id);
    }

    existing.updatedAt = new Date().toISOString();
    persistCombosToDisk(COMBOS_STORE);
    return existing;
  },

  // 5. Soft-delete Combo
  deleteCombo: (id: string) => {
    syncCombosFromDisk(COMBOS_STORE);
    const existing = COMBOS_STORE.find((c) => c.id === id);
    if (!existing) return false;
    existing.deletedAt = new Date().toISOString();
    existing.status = "ARCHIVED";
    persistCombosToDisk(COMBOS_STORE);
    return true;
  },

  // 6. Product Search
  searchProducts: (q = "", categoryId = "", limit = 20) => {
    let list = [...MOCK_BUILDER_CATALOG];

    if (categoryId && categoryId !== "ALL") {
      list = list.filter((p) => p.category === categoryId);
    }

    if (q.trim()) {
      const lower = q.toLowerCase().trim();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(lower) ||
          p.code.toLowerCase().includes(lower) ||
          p.sku.toLowerCase().includes(lower) ||
          p.category.toLowerCase().includes(lower)
      );
    }

    return list.slice(0, Math.max(1, limit));
  },
};
