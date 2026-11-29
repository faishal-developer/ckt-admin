// admin/src/services/tagAdminService.ts

import {
  TagItem,
  TagFormData,
  TagStatusFilter,
  TagSortOption,
  TagListResponse,
} from '../components/tags/types';
import { INITIAL_MOCK_TAGS } from '../components/tags/mockTags';

let tagsStore: TagItem[] = [...INITIAL_MOCK_TAGS];

// Mock catalog products with tag references for Search and Similar Products
export interface ProductWithTags {
  id: string;
  title: string;
  sku: string;
  categoryId: string;
  categoryName: string;
  brandId?: string;
  regularPrice: number;
  sellingPrice: number;
  stock: number;
  thumbnail: string;
  tagIds: string[];
}

const mockCatalogProducts: ProductWithTags[] = [
  {
    id: 'prod-uno-r3',
    title: 'Arduino UNO R3 DIP Development Board with USB Cable',
    sku: 'CPBD-UNO-R3-DIP',
    categoryId: 'cat-001',
    categoryName: 'Microcontrollers',
    regularPrice: 3000,
    sellingPrice: 2500,
    stock: 150,
    thumbnail: 'https://images.unsplash.com/photo-1553406830-ef2513450d76?w=200&auto=format&fit=crop&q=60',
    tagIds: ['tag-001', 'tag-003'],
  },
  {
    id: 'prod-esp32-wifi',
    title: 'ESP32 NodeMCU WiFi + Bluetooth Dual Core CP2102 Board',
    sku: 'CPBD-ESP32-NODE',
    categoryId: 'cat-002',
    categoryName: 'IoT & Wireless',
    regularPrice: 750,
    sellingPrice: 620,
    stock: 220,
    thumbnail: 'https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=200&auto=format&fit=crop&q=60',
    tagIds: ['tag-001', 'tag-002', 'tag-003'],
  },
  {
    id: 'prod-dht22-sensor',
    title: 'DHT22 Digital Temperature and Humidity Sensor Module',
    sku: 'CPBD-DHT22-MOD',
    categoryId: 'cat-002',
    categoryName: 'Sensors',
    regularPrice: 420,
    sellingPrice: 350,
    stock: 180,
    thumbnail: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=200&auto=format&fit=crop&q=60',
    tagIds: ['tag-001', 'tag-003'],
  },
  {
    id: 'prod-robot-car-kit',
    title: '4WD Smart Robot Car Chassis Kit with TT Gear Motors & Wheels',
    sku: 'CPBD-4WD-CHASSIS',
    categoryId: 'cat-002',
    categoryName: 'Robotics',
    regularPrice: 1650,
    sellingPrice: 1390,
    stock: 85,
    thumbnail: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=200&auto=format&fit=crop&q=60',
    tagIds: ['tag-001', 'tag-004'],
  },
  {
    id: 'prod-18650-bms-3s',
    title: '3S 20A Li-ion Lithium Battery 18650 Charger PCB BMS Protection Board',
    sku: 'CPBD-BMS-3S-20A',
    categoryId: 'cat-002',
    categoryName: 'Power & Battery',
    regularPrice: 280,
    sellingPrice: 220,
    stock: 310,
    thumbnail: 'https://images.unsplash.com/photo-1619641782821-729ea57b0580?w=200&auto=format&fit=crop&q=60',
    tagIds: ['tag-005'],
  },
  {
    id: 'prod-oled-096-i2c',
    title: '0.96 inch I2C IIC 128x64 OLED Display Module Blue',
    sku: 'CPBD-OLED-096-BL',
    categoryId: 'cat-002',
    categoryName: 'Displays',
    regularPrice: 380,
    sellingPrice: 310,
    stock: 140,
    thumbnail: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=200&auto=format&fit=crop&q=60',
    tagIds: ['tag-001', 'tag-002', 'tag-006'],
  },
];

const slugify = (text: string): string => {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
};

export class TagAdminService {
  static getTags(options: {
    page?: number;
    limit?: number;
    search?: string;
    status?: TagStatusFilter;
    categoryId?: string;
    sortBy?: TagSortOption;
    frontView?: boolean;
  } = {}): TagListResponse {
    const page = Math.max(1, options.page || 1);
    const limit = Math.min(100, Math.max(1, options.limit || 10));
    let result = [...tagsStore];

    // Search filter: matches name, tagCode, id, displayId, or keyword
    if (options.search?.trim()) {
      const q = options.search.toLowerCase().trim();
      result = result.filter(
        (t) =>
          t.name.toLowerCase().includes(q) ||
          t.displayId.toLowerCase().includes(q) ||
          String(t.tagCode).includes(q) ||
          (t.keyword && t.keyword.toLowerCase().includes(q))
      );
    }

    // Status filter: 'all' | 'active' | 'inactive'
    if (options.status && options.status !== 'all') {
      const targetActive = options.status === 'active';
      result = result.filter((t) => t.isActive === targetActive);
    }

    // Category filter: tags used by products in selected category
    if (options.categoryId?.trim()) {
      result = result.filter((t) => t.categoryIds?.includes(options.categoryId!));
    }

    // FrontView filter
    if (options.frontView !== undefined) {
      result = result.filter((t) => t.frontView === options.frontView);
    }

    // Sorting
    const sort = options.sortBy || 'newest';
    result.sort((a, b) => {
      switch (sort) {
        case 'newest':
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        case 'oldest':
          return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        case 'name_asc':
          return a.name.localeCompare(b.name);
        case 'name_desc':
          return b.name.localeCompare(a.name);
        case 'products_desc':
          return b.totalProducts - a.totalProducts;
        default:
          return 0;
      }
    });

    const total = result.length;
    const totalPages = Math.ceil(total / limit) || 1;
    const startIndex = (page - 1) * limit;
    const paginatedData = result.slice(startIndex, startIndex + limit);

    return {
      data: paginatedData,
      meta: {
        total,
        page,
        limit,
        totalPages,
      },
    };
  }

  static getNextTagCode(): { nextTagCode: number; nextId: string } {
    const maxCode = tagsStore.reduce((max, t) => Math.max(max, t.tagCode || 0), 0);
    const nextCode = maxCode + 1;
    const padded = String(nextCode).padStart(3, '0');
    return {
      nextTagCode: nextCode,
      nextId: `#TAG-${padded}`,
    };
  }

  static getTagById(id: string): TagItem | null {
    return tagsStore.find((t) => t.id === id) || null;
  }

  static createTag(data: TagFormData): TagItem {
    const cleanName = data.name?.trim() || '';
    if (!cleanName) {
      throw new Error('Tag Name is required');
    }

    const duplicate = tagsStore.find((t) => t.name.toLowerCase() === cleanName.toLowerCase());
    if (duplicate) {
      throw new Error(`A tag with name "${cleanName}" already exists`);
    }

    const { nextTagCode, nextId } = this.getNextTagCode();
    const slug = `${slugify(cleanName)}-${Date.now().toString(36)}`;

    const newTag: TagItem = {
      id: `tag-${Date.now().toString(36)}`,
      tagCode: nextTagCode,
      displayId: nextId,
      name: cleanName,
      slug,
      metaTitle: data.metaTitle?.trim() || undefined,
      metaDescription: data.metaDescription?.trim() || undefined,
      keyword: data.keyword?.trim() || undefined,
      categoryIds: [],
      isActive: data.isActive !== undefined ? data.isActive : true,
      frontView: data.frontView !== undefined ? data.frontView : true,
      totalProducts: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    tagsStore.unshift(newTag);
    return newTag;
  }

  static updateTag(id: string, data: Partial<TagFormData>): TagItem | null {
    const index = tagsStore.findIndex((t) => t.id === id);
    if (index === -1) return null;

    const existing = tagsStore[index];
    if (data.name && data.name.trim().toLowerCase() !== existing.name.toLowerCase()) {
      const dup = tagsStore.find(
        (t) => t.id !== id && t.name.toLowerCase() === data.name!.trim().toLowerCase()
      );
      if (dup) {
        throw new Error(`A tag with name "${data.name.trim()}" already exists`);
      }
    }

    const cleanName = data.name !== undefined ? data.name.trim() : existing.name;
    const updatedTag: TagItem = {
      ...existing,
      name: cleanName,
      metaTitle: data.metaTitle !== undefined ? data.metaTitle.trim() : existing.metaTitle,
      metaDescription: data.metaDescription !== undefined ? data.metaDescription.trim() : existing.metaDescription,
      keyword: data.keyword !== undefined ? data.keyword.trim() : existing.keyword,
      isActive: data.isActive !== undefined ? data.isActive : existing.isActive,
      frontView: data.frontView !== undefined ? data.frontView : existing.frontView,
      updatedAt: new Date().toISOString(),
    };

    tagsStore[index] = updatedTag;
    return updatedTag;
  }

  static toggleTagStatus(id: string, field: 'isActive' | 'frontView' = 'isActive'): TagItem | null {
    const item = tagsStore.find((t) => t.id === id);
    if (!item) return null;

    if (field === 'isActive') {
      item.isActive = !item.isActive;
    } else {
      item.frontView = !item.frontView;
    }
    item.updatedAt = new Date().toISOString();
    return item;
  }

  static deleteTag(id: string): boolean {
    const initialLen = tagsStore.length;
    tagsStore = tagsStore.filter((t) => t.id !== id);
    // Cascade cleanup in mock products
    mockCatalogProducts.forEach((p) => {
      p.tagIds = p.tagIds.filter((tId) => tId !== id);
    });
    return tagsStore.length < initialLen;
  }

  // Similar Products discovery engine based on shared active tags
  static getSimilarProducts(productId: string, limit = 8): Array<ProductWithTags & { sharedTagsCount: number; matchReason: string }> {
    const targetProduct = mockCatalogProducts.find((p) => p.id === productId);
    const targetTagIds = new Set(targetProduct ? targetProduct.tagIds : []);

    // Filter active tags only
    const activeTagIds = new Set(tagsStore.filter((t) => t.isActive).map((t) => t.id));
    const validTargetTagIds = new Set([...targetTagIds].filter((tId) => activeTagIds.has(tId)));

    // Score other products
    const candidates = mockCatalogProducts
      .filter((p) => p.id !== productId)
      .map((p) => {
        const shared = p.tagIds.filter((tId) => validTargetTagIds.has(tId));
        return {
          ...p,
          sharedTagsCount: shared.length,
          matchReason: shared.length > 0
            ? `${shared.length} Shared Tag${shared.length > 1 ? 's' : ''}`
            : targetProduct && targetProduct.categoryId === p.categoryId
            ? 'Same Category'
            : 'Catalog Recommendation',
        };
      });

    // Rank: highest shared active tags first, fallback to same category
    candidates.sort((a, b) => {
      if (b.sharedTagsCount !== a.sharedTagsCount) {
        return b.sharedTagsCount - a.sharedTagsCount;
      }
      const aSameCat = targetProduct && a.categoryId === targetProduct.categoryId ? 1 : 0;
      const bSameCat = targetProduct && b.categoryId === targetProduct.categoryId ? 1 : 0;
      return bSameCat - aSameCat;
    });

    return candidates.slice(0, Math.min(24, Math.max(1, limit)));
  }

  // Search catalog with tag matching support
  static searchProductsWithTags(query: string, tagId?: string, limit = 20): ProductWithTags[] {
    let result = [...mockCatalogProducts];

    if (tagId) {
      result = result.filter((p) => p.tagIds.includes(tagId));
    }

    if (query?.trim()) {
      const q = query.toLowerCase().trim();
      result = result.filter((p) => {
        const directMatch = p.title.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q);
        if (directMatch) return true;

        // Match attached active tags
        const matchingTags = tagsStore.filter(
          (t) => t.isActive && (t.name.toLowerCase().includes(q) || (t.keyword && t.keyword.toLowerCase().includes(q)))
        );
        const matchingTagIds = new Set(matchingTags.map((t) => t.id));
        return p.tagIds.some((tId) => matchingTagIds.has(tId));
      });
    }

    return result.slice(0, limit);
  }

  static resetToDefault(): void {
    tagsStore = [...INITIAL_MOCK_TAGS];
  }
}
