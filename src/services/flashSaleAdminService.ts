import {
  FlashSaleRecord,
  FlashSaleItemRecord,
  FlashSaleFormData,
  StackedProductPricing,
} from '../components/flash-sale/types';
import { syncFlashSalesFromDisk, persistFlashSalesToDisk } from './flashSalePersistence';

const INITIAL_FLASH_SALES: FlashSaleRecord[] = [
  {
    id: 'fs-001',
    code: 'FS-2026-01',
    name: 'Weekend Maker Robotics Blitz',
    discountType: 'PERCENTAGE',
    bannerText: 'Up to 40% Off Robotics Dev Kits',
    bannerColor: '#1877F2',
    bannerImageUrl: '/images/flash-sale/robotics.jpg',
    isActive: true,
    startDate: '2026-01-01T00:00:00Z',
    endDate: '2026-12-31T23:59:59Z',
    items: [
      {
        id: 'fsi-001',
        flashSaleId: 'fs-001',
        targetType: 'PRODUCT',
        productId: 'prod-2026',
        categoryId: null,
        targetLabel: 'Arduino UNO R3 DIP Development Board',
        targetSku: 'cpbd-uno-r3-dip',
        targetThumbnail: '/images/products/uno.png',
        startDate: '2026-01-01T00:00:00Z',
        endDate: '2026-12-31T23:59:59Z',
        flashPrice: 420, // Current selling is 520 (MRP was 650)
        flashStock: 50,
        soldCount: 18,
        perCustomerLimit: 2,
      },
      {
        id: 'fsi-002',
        flashSaleId: 'fs-001',
        targetType: 'PRODUCT',
        productId: 'prod-2027',
        categoryId: null,
        targetLabel: 'ESP32-WROOM-32D Dual-Core Wi-Fi Module',
        targetSku: 'cpbdesp32wroom32d',
        targetThumbnail: '/images/products/esp32.png',
        startDate: '2026-01-01T00:00:00Z',
        endDate: '2026-12-31T23:59:59Z',
        flashPrice: 380, // Current selling is 480 (MRP was 600)
        flashStock: 40,
        soldCount: 12,
        perCustomerLimit: 3,
      },
    ],
    createdAt: '2026-01-01T10:00:00Z',
    updatedAt: '2026-02-10T12:00:00Z',
  },
  {
    id: 'fs-002',
    code: 'FS-2026-02',
    name: 'Midnight Sensor Clearance',
    discountType: 'FIXED_AMOUNT',
    bannerText: 'Flat 100 Tk Off All Environmental Sensors',
    bannerColor: '#FF3300',
    bannerImageUrl: null,
    isActive: true,
    startDate: '2026-02-01T00:00:00Z',
    endDate: '2026-06-30T23:59:59Z',
    items: [
      {
        id: 'fsi-003',
        flashSaleId: 'fs-002',
        targetType: 'CATEGORY',
        productId: null,
        categoryId: 'cat-002',
        targetLabel: 'Sensors & Modules Category',
        targetSku: null,
        targetThumbnail: null,
        startDate: '2026-02-01T00:00:00Z',
        endDate: '2026-06-30T23:59:59Z',
        flashPrice: 100, // 100 Tk flat reduction
        flashStock: 100,
        soldCount: 34,
        perCustomerLimit: 5,
      },
    ],
    createdAt: '2026-02-01T10:00:00Z',
    updatedAt: '2026-02-15T15:00:00Z',
  },
];

const flashSalesStore: FlashSaleRecord[] = [...INITIAL_FLASH_SALES];
const getStore = () => syncFlashSalesFromDisk(flashSalesStore);

export class FlashSaleAdminService {
  static getAllFlashSales(search?: string): FlashSaleRecord[] {
    let result = [...getStore()];
    if (search?.trim()) {
      const q = search.toLowerCase().trim();
      result = result.filter(
        (f) =>
          f.name.toLowerCase().includes(q) ||
          f.code.toLowerCase().includes(q) ||
          (f.bannerText && f.bannerText.toLowerCase().includes(q))
      );
    }
    return result;
  }

  static getFlashSaleById(id: string): FlashSaleRecord | null {
    return getStore().find((f) => f.id === id) || null;
  }

  static createFlashSale(data: FlashSaleFormData): FlashSaleRecord {
    const store = getStore();
    const name = (data.name || '').trim();
    if (!name) {
      throw new Error('Flash sale name is required.');
    }

    if (!data.items || data.items.length === 0) {
      throw new Error('At least one product or category item is required in a flash sale.');
    }

    // Validate Banner Color hex
    if (data.bannerColor && !/^#([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/.test(data.bannerColor)) {
      throw new Error('Banner color must be a valid hex code (e.g. #1877F2).');
    }

    // Validate campaign start/end date
    const campaignStartDate = data.startDate ? new Date(data.startDate).toISOString() : new Date().toISOString();
    let campaignEndDate: string | null = null;
    if (data.endDate) {
      const startMs = new Date(campaignStartDate).getTime();
      const endMs = new Date(data.endDate).getTime();
      if (endMs < startMs) {
        throw new Error('Campaign end date cannot be earlier than start date.');
      }
      campaignEndDate = new Date(data.endDate).toISOString();
    }

    const flashSaleId = `fs-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
    const nextCode = `FS-2026-${String(flashSalesStore.length + 1).padStart(2, '0')}`;

    // Validate items
    const recordItems: FlashSaleItemRecord[] = data.items.map((item, idx) => {
      const flashPrice = Number(item.flashPrice);
      if (isNaN(flashPrice) || flashPrice <= 0) {
        throw new Error(`Item #${idx + 1}: Valid flash price greater than 0 is required.`);
      }

      if (item.targetType === 'PRODUCT') {
        if (!item.productId) {
          throw new Error(`Item #${idx + 1}: Product selection is required.`);
        }
        if (item.currentPrice > 0 && flashPrice >= item.currentPrice) {
          throw new Error(
            `Item #${idx + 1} (${item.targetLabel}): Flash price (৳${flashPrice}) must be strictly less than the current regular selling price (৳${item.currentPrice}) to provide a stacked flash discount.`
          );
        }
      } else if (item.targetType === 'CATEGORY' && !item.categoryId) {
        throw new Error(`Item #${idx + 1}: Category selection is required.`);
      }

      const itemStart = item.startDate ? new Date(item.startDate).toISOString() : campaignStartDate;
      let itemEnd: string | null = null;
      if (item.endDate) {
        const iStart = new Date(itemStart).getTime();
        const iEnd = new Date(item.endDate).getTime();
        if (iEnd < iStart) {
          throw new Error(`Item #${idx + 1}: End date cannot be earlier than start date.`);
        }
        itemEnd = new Date(item.endDate).toISOString();
      } else {
        itemEnd = campaignEndDate;
      }

      const flashStock = item.flashStock !== '' && item.flashStock !== undefined ? Number(item.flashStock) : null;
      if (flashStock !== null && item.currentStock > 0 && flashStock > item.currentStock) {
        throw new Error(
          `Item #${idx + 1}: Flash stock quota (${flashStock}) cannot exceed available product inventory (${item.currentStock}).`
        );
      }

      const perCustLimit = item.perCustomerLimit !== '' && item.perCustomerLimit !== undefined ? Number(item.perCustomerLimit) : null;

      return {
        id: `fsi-${Date.now().toString(36)}-${idx}`,
        flashSaleId,
        targetType: item.targetType,
        productId: item.productId || null,
        categoryId: item.categoryId || null,
        targetLabel: item.targetLabel || (item.targetType === 'PRODUCT' ? 'Selected Product' : 'Selected Category'),
        targetSku: item.targetSku || null,
        targetThumbnail: item.targetThumbnail || null,
        startDate: itemStart,
        endDate: itemEnd,
        flashPrice,
        flashStock,
        soldCount: 0,
        perCustomerLimit: perCustLimit,
      };
    });

    const newRecord: FlashSaleRecord = {
      id: flashSaleId,
      code: nextCode,
      name,
      discountType: data.discountType || 'PERCENTAGE',
      bannerText: data.bannerText?.trim() || null,
      bannerColor: data.bannerColor?.trim() || '#1877F2',
      bannerImageUrl: data.bannerImageUrl || null,
      isActive: data.isActive !== undefined ? data.isActive : true,
      startDate: campaignStartDate,
      endDate: campaignEndDate,
      items: recordItems,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    store.unshift(newRecord);
    persistFlashSalesToDisk(store);
    return newRecord;
  }

  static updateFlashSale(id: string, updates: Partial<FlashSaleFormData>): FlashSaleRecord {
    const store = getStore();
    const idx = store.findIndex((f) => f.id === id);
    if (idx === -1) {
      throw new Error(`Flash sale with ID ${id} not found.`);
    }

    const current = store[idx];
    const updated: FlashSaleRecord = {
      ...current,
      name: updates.name ? updates.name.trim() : current.name,
      discountType: updates.discountType || current.discountType,
      bannerText: updates.bannerText !== undefined ? updates.bannerText : current.bannerText,
      bannerColor: updates.bannerColor !== undefined ? updates.bannerColor : current.bannerColor,
      bannerImageUrl: updates.bannerImageUrl !== undefined ? updates.bannerImageUrl : current.bannerImageUrl,
      isActive: updates.isActive !== undefined ? updates.isActive : current.isActive,
      startDate: updates.startDate ? new Date(updates.startDate).toISOString() : current.startDate,
      endDate: updates.endDate ? new Date(updates.endDate).toISOString() : current.endDate,
      updatedAt: new Date().toISOString(),
    };

    store[idx] = updated;
    persistFlashSalesToDisk(store);
    return updated;
  }

  static deleteFlashSale(id: string): { success: boolean; message: string } {
    const store = getStore();
    const found = this.getFlashSaleById(id);
    if (!found) {
      throw new Error(`Flash sale with ID ${id} not found.`);
    }
    const idx = store.findIndex((f) => f.id === id);
    if (idx !== -1) store.splice(idx, 1);
    persistFlashSalesToDisk(store);
    return { success: true, message: `Flash sale campaign "${found.name}" deleted.` };
  }

  static calculateStackedPricing(params: {
    productId: string;
    originalPrice: number; // Base MRP
    currentPrice: number; // Price after regular discount
    categoryId?: string;
  }): StackedProductPricing {
    const { productId, originalPrice, currentPrice, categoryId } = params;
    const now = Date.now();

    // Find active flash sale item targeting this product or category
    let matchedSale: FlashSaleRecord | null = null;
    let matchedItem: FlashSaleItemRecord | null = null;

    for (const sale of getStore()) {
      if (!sale.isActive) continue;

      const saleStart = new Date(sale.startDate).getTime();
      const saleEnd = sale.endDate ? new Date(sale.endDate).getTime() : Infinity;
      if (now < saleStart || now > saleEnd) continue;

      for (const item of sale.items) {
        const itemStart = item.startDate ? new Date(item.startDate).getTime() : saleStart;
        const itemEnd = item.endDate ? new Date(item.endDate).getTime() : saleEnd;
        if (now < itemStart || now > itemEnd) continue;

        // Check stock availability
        if (item.flashStock !== null && item.soldCount >= item.flashStock) continue;

        if (item.targetType === 'PRODUCT' && item.productId === productId) {
          matchedSale = sale;
          matchedItem = item;
          break;
        }

        if (item.targetType === 'CATEGORY' && categoryId && item.categoryId === categoryId) {
          matchedSale = sale;
          matchedItem = item;
          break;
        }
      }
      if (matchedSale) break;
    }

    const regularDiscountAmount = Math.max(0, originalPrice - currentPrice);
    const regularDiscountPercent =
      originalPrice > 0 ? Math.round((regularDiscountAmount / originalPrice) * 1000) / 10 : 0;

    if (!matchedSale || !matchedItem) {
      return {
        originalPrice,
        regularDiscountAmount,
        regularDiscountPercent,
        priceAfterRegularDiscount: currentPrice,
        hasActiveFlashSale: false,
        flashSale: null,
        finalPrice: currentPrice,
        totalDiscountAmount: regularDiscountAmount,
        totalDiscountPercent: regularDiscountPercent,
      };
    }

    // Determine flash price
    let flashPrice = matchedItem.flashPrice;
    if (matchedItem.targetType === 'CATEGORY') {
      if (matchedSale.discountType === 'PERCENTAGE') {
        const reduction = (currentPrice * matchedItem.flashPrice) / 100;
        flashPrice = Math.max(0, currentPrice - reduction);
      } else {
        flashPrice = Math.max(0, currentPrice - matchedItem.flashPrice);
      }
    }

    const flashDiscountAmount = Math.max(0, currentPrice - flashPrice);
    const flashDiscountPercent =
      currentPrice > 0 ? Math.round((flashDiscountAmount / currentPrice) * 1000) / 10 : 0;

    const finalPrice = Math.round(flashPrice * 100) / 100;
    const totalDiscountAmount = Math.round((regularDiscountAmount + flashDiscountAmount) * 100) / 100;
    const totalDiscountPercent =
      originalPrice > 0 ? Math.round((totalDiscountAmount / originalPrice) * 1000) / 10 : 0;

    const remainingStock =
      matchedItem.flashStock !== null ? Math.max(0, matchedItem.flashStock - matchedItem.soldCount) : null;

    return {
      originalPrice,
      regularDiscountAmount,
      regularDiscountPercent,
      priceAfterRegularDiscount: currentPrice,
      hasActiveFlashSale: true,
      flashSale: {
        id: matchedSale.id,
        name: matchedSale.name,
        bannerText: matchedSale.bannerText || undefined,
        bannerColor: matchedSale.bannerColor || undefined,
        endDate: matchedSale.endDate,
        flashDiscountAmount,
        flashDiscountPercent,
        remainingFlashStock: remainingStock,
        perCustomerLimit: matchedItem.perCustomerLimit,
      },
      finalPrice,
      totalDiscountAmount,
      totalDiscountPercent,
    };
  }
}
