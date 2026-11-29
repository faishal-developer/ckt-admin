// admin/src/services/brandAdminService.ts

import fs from 'node:fs';
import path from 'node:path';
import {
  BrandItem,
  BrandFormData,
  BrandStatusFilter,
  BrandSortOption,
  BrandListResponse,
} from '../components/brands/types';
import { INITIAL_MOCK_BRANDS } from '../components/brands/mockBrands';

const BRANDS_STORE_FILE = path.join(process.cwd(), '.data', 'brands.json');
let brandsStore: BrandItem[] = [...INITIAL_MOCK_BRANDS];

function syncBrandsFromDisk(): BrandItem[] {
  try {
    if (!fs.existsSync(BRANDS_STORE_FILE)) return brandsStore;
    const raw = fs.readFileSync(BRANDS_STORE_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      brandsStore = parsed;
    }
  } catch {
    // Safe fallback to in-memory seed
  }
  return brandsStore;
}

function persistBrandsToDisk(): void {
  try {
    fs.mkdirSync(path.dirname(BRANDS_STORE_FILE), { recursive: true });
    fs.writeFileSync(BRANDS_STORE_FILE, JSON.stringify(brandsStore, null, 2), 'utf-8');
  } catch {
    // Ignore if filesystem is read-only
  }
}

const slugify = (text: string): string => {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
};

export class BrandAdminService {
  static getBrands(options: {
    page?: number;
    limit?: number;
    search?: string;
    status?: BrandStatusFilter;
    categoryId?: string;
    sortBy?: BrandSortOption;
    frontView?: boolean;
  } = {}): BrandListResponse {
    const page = Math.max(1, options.page || 1);
    const limit = Math.min(100, Math.max(1, options.limit || 10));
    let result = [...syncBrandsFromDisk()];

    // Search filter: matches name, brandCode, id, or keyword
    if (options.search?.trim()) {
      const q = options.search.toLowerCase().trim();
      result = result.filter(
        (b) =>
          b.name.toLowerCase().includes(q) ||
          b.displayId.toLowerCase().includes(q) ||
          String(b.brandCode).includes(q) ||
          (b.keyword && b.keyword.toLowerCase().includes(q))
      );
    }

    // Status tab filter: 'all' | 'active' | 'inactive'
    if (options.status && options.status !== 'all') {
      const targetActive = options.status === 'active';
      result = result.filter((b) => b.isActive === targetActive);
    }

    // Category filter
    if (options.categoryId?.trim()) {
      result = result.filter((b) => b.categoryIds?.includes(options.categoryId!));
    }

    // FrontView filter
    if (options.frontView !== undefined) {
      result = result.filter((b) => b.frontView === options.frontView);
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

  static getNextBrandCode(): { nextBrandCode: number; nextId: string } {
    const store = syncBrandsFromDisk();
    const maxCode = store.reduce((max, b) => Math.max(max, b.brandCode || 0), 0);
    const nextBrandCode = maxCode + 1;
    const nextId = `#BRD-${String(nextBrandCode).padStart(3, '0')}`;
    return { nextBrandCode, nextId };
  }

  static getBrandById(id: string): BrandItem | null {
    return syncBrandsFromDisk().find((b) => b.id === id || b.slug === id) || null;
  }

  static createBrand(data: Partial<BrandFormData>): BrandItem {
    syncBrandsFromDisk();
    if (!data.name || !data.name.trim()) {
      throw new Error('Brand Name is required.');
    }

    const trimmedName = data.name.trim();
    const existing = brandsStore.find(
      (b) => b.name.toLowerCase() === trimmedName.toLowerCase()
    );
    if (existing) {
      throw new Error(`A brand named "${trimmedName}" already exists.`);
    }

    const { nextBrandCode, nextId } = this.getNextBrandCode();
    const baseSlug = slugify(trimmedName);
    let finalSlug = baseSlug;
    let counter = 1;
    while (brandsStore.some((b) => b.slug === finalSlug)) {
      finalSlug = `${baseSlug}-${counter}`;
      counter++;
    }

    const now = new Date().toISOString();
    const newBrand: BrandItem = {
      id: `brd-${Date.now()}`,
      brandCode: nextBrandCode,
      displayId: nextId,
      name: trimmedName,
      slug: finalSlug,
      metaTitle: data.metaTitle?.trim() || null,
      metaDescription: data.metaDescription?.trim() || null,
      keyword: data.keyword?.trim() || null,
      logoUrl: data.logoUrl || null,
      bannerUrl: data.bannerUrl || null,
      coverImageUrl: data.coverImageUrl || null,
      isActive: data.isActive !== undefined ? data.isActive : true,
      frontView: data.frontView !== undefined ? data.frontView : true,
      totalProducts: 0,
      createdAt: now,
      updatedAt: now,
    };

    brandsStore = [newBrand, ...brandsStore];
    persistBrandsToDisk();
    return newBrand;
  }

  static updateBrand(id: string, data: Partial<BrandFormData>): BrandItem {
    syncBrandsFromDisk();
    const idx = brandsStore.findIndex((b) => b.id === id);
    if (idx === -1) {
      throw new Error(`Brand with ID "${id}" not found.`);
    }

    const existing = brandsStore[idx];
    if (data.name && data.name.trim()) {
      const trimmed = data.name.trim();
      const duplicate = brandsStore.find(
        (b) => b.id !== id && b.name.toLowerCase() === trimmed.toLowerCase()
      );
      if (duplicate) {
        throw new Error(`A brand named "${trimmed}" already exists.`);
      }
    }

    const updated: BrandItem = {
      ...existing,
      name: data.name !== undefined ? data.name.trim() : existing.name,
      metaTitle: data.metaTitle !== undefined ? (data.metaTitle?.trim() || null) : existing.metaTitle,
      metaDescription: data.metaDescription !== undefined ? (data.metaDescription?.trim() || null) : existing.metaDescription,
      keyword: data.keyword !== undefined ? (data.keyword?.trim() || null) : existing.keyword,
      logoUrl: data.logoUrl !== undefined ? (data.logoUrl || null) : existing.logoUrl,
      bannerUrl: data.bannerUrl !== undefined ? (data.bannerUrl || null) : existing.bannerUrl,
      coverImageUrl: data.coverImageUrl !== undefined ? (data.coverImageUrl || null) : existing.coverImageUrl,
      isActive: data.isActive !== undefined ? data.isActive : existing.isActive,
      frontView: data.frontView !== undefined ? data.frontView : existing.frontView,
      updatedAt: new Date().toISOString(),
    };

    brandsStore[idx] = updated;
    persistBrandsToDisk();
    return updated;
  }

  static toggleStatus(id: string, field: 'isActive' | 'frontView'): BrandItem {
    syncBrandsFromDisk();
    const idx = brandsStore.findIndex((b) => b.id === id);
    if (idx === -1) {
      throw new Error(`Brand with ID "${id}" not found.`);
    }

    const current = brandsStore[idx];
    const updated: BrandItem = {
      ...current,
      [field]: !current[field],
      updatedAt: new Date().toISOString(),
    };

    brandsStore[idx] = updated;
    persistBrandsToDisk();
    return updated;
  }

  static deleteBrand(id: string): { success: boolean; message: string } {
    syncBrandsFromDisk();
    const brand = this.getBrandById(id);
    if (!brand) {
      throw new Error(`Brand with ID "${id}" not found.`);
    }

    brandsStore = brandsStore.filter((b) => b.id !== id);
    persistBrandsToDisk();
    return { success: true, message: `Brand "${brand.name}" deleted successfully.` };
  }

  static getExportCsv(options: {
    search?: string;
    status?: BrandStatusFilter;
    categoryId?: string;
    sortBy?: BrandSortOption;
  } = {}): string {
    const all = this.getBrands({ ...options, page: 1, limit: 1000 }).data;
    const header = ['SN', 'Display ID', 'Brand Name', 'Slug', 'Total Products', 'Status', 'Front View', 'Created At'];
    const rows = all.map((b, idx) => [
      String(idx + 1),
      b.displayId,
      `"${b.name.replace(/"/g, '""')}"`,
      b.slug,
      String(b.totalProducts),
      b.isActive ? 'Active' : 'Inactive',
      b.frontView ? 'Visible' : 'Hidden',
      b.createdAt,
    ]);

    return [header.join(','), ...rows.map((r) => r.join(','))].join('\n');
  }
}
