// admin/src/services/attributeAdminService.ts

import {
  AttributeItem,
  AttributeFormData,
  AttributeStatusFilter,
  AttributeSortOption,
  AttributeListResponse,
  AttributeValueItem,
} from '../components/attributes/types';
import { INITIAL_MOCK_ATTRIBUTES } from '../components/attributes/mockAttributes';

let attributesStore: AttributeItem[] = [...INITIAL_MOCK_ATTRIBUTES];

const slugify = (text: string): string => {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
};

export class AttributeAdminService {
  static getAttributes(options: {
    page?: number;
    limit?: number;
    search?: string;
    status?: AttributeStatusFilter;
    categoryId?: string;
    sortBy?: AttributeSortOption;
    frontView?: boolean;
    includeGlobal?: boolean;
  } = {}): AttributeListResponse {
    const page = Math.max(1, options.page || 1);
    const limit = Math.min(100, Math.max(1, options.limit || 10));
    let result = [...attributesStore];

    // Search filter: matches attributeSetName, attributeName, displayId, or any value
    if (options.search?.trim()) {
      const q = options.search.toLowerCase().trim();
      result = result.filter(
        (a) =>
          a.attributeSetName.toLowerCase().includes(q) ||
          a.attributeName.toLowerCase().includes(q) ||
          a.displayId.toLowerCase().includes(q) ||
          String(a.attributeCode).includes(q) ||
          a.values.some((v) => v.value.toLowerCase().includes(q))
      );
    }

    // Status filter: 'all' | 'active' | 'inactive'
    if (options.status && options.status !== 'all') {
      const targetActive = options.status === 'active';
      result = result.filter((a) => a.isActive === targetActive);
    }

    // Category filter
    if (options.categoryId?.trim()) {
      const catId = options.categoryId.trim();
      result = result.filter((a) => {
        if (a.categoryId === catId) return true;
        if (options.includeGlobal && (!a.categoryId || a.categoryId === '')) return true;
        return false;
      });
    }

    // FrontView filter
    if (options.frontView !== undefined) {
      result = result.filter((a) => a.frontView === options.frontView);
    }

    // Sorting
    const sort = options.sortBy || 'newest';
    result.sort((a, b) => {
      switch (sort) {
        case 'newest':
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        case 'oldest':
          return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        case 'set_asc':
          return a.attributeSetName.localeCompare(b.attributeSetName);
        case 'name_asc':
          return a.attributeName.localeCompare(b.attributeName);
        case 'values_desc':
          return b.values.length - a.values.length;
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

  static getDistinctAttributeNames(): string[] {
    const defaultSuggestions = ['Size', 'Color', 'Capacity', 'Material', 'Voltage', 'Weight', 'Dimension'];
    const namesSet = new Set<string>(defaultSuggestions);
    attributesStore.forEach((a) => {
      if (a.attributeName?.trim()) {
        namesSet.add(a.attributeName.trim());
      }
    });
    return Array.from(namesSet);
  }

  static getNextAttributeCode(): { nextAttributeCode: number; nextId: string } {
    const maxCode = attributesStore.reduce((max, b) => Math.max(max, b.attributeCode || 0), 0);
    const nextCode = maxCode + 1;
    const padded = String(nextCode).padStart(3, '0');
    return {
      nextAttributeCode: nextCode,
      nextId: `#ATTR-${padded}`,
    };
  }

  static getAttributeById(id: string): AttributeItem | null {
    return attributesStore.find((a) => a.id === id) || null;
  }

  static createAttribute(data: AttributeFormData): AttributeItem {
    const { nextAttributeCode, nextId } = this.getNextAttributeCode();
    const cleanSetName = data.attributeSetName?.trim() || 'Untitled Set';
    const cleanName = data.attributeName?.trim() || 'Option';
    const slug = `${slugify(cleanSetName)}-${slugify(cleanName)}-${Date.now().toString(36)}`;

    // Build values with proper sortOrder
    const cleanValues: AttributeValueItem[] = (data.values || [])
      .map((val) => val.trim())
      .filter((val) => val.length > 0)
      .map((val, idx) => ({
        id: `val-${Date.now().toString(36)}-${idx + 1}`,
        value: val,
        sortOrder: idx + 1,
      }));

    const newAttribute: AttributeItem = {
      id: `attr-${Date.now().toString(36)}`,
      attributeCode: nextAttributeCode,
      displayId: nextId,
      attributeSetName: cleanSetName,
      attributeName: cleanName,
      slug,
      categoryId: data.categoryId || null,
      category: data.categoryId ? { id: data.categoryId, name: 'Assigned Category' } : null,
      values: cleanValues.length > 0 ? cleanValues : [{ id: `val-${Date.now()}-1`, value: 'Default', sortOrder: 1 }],
      isActive: data.isActive !== undefined ? data.isActive : true,
      frontView: data.frontView !== undefined ? data.frontView : true,
      totalProducts: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    attributesStore.unshift(newAttribute);
    return newAttribute;
  }

  static updateAttribute(id: string, data: Partial<AttributeFormData>): AttributeItem | null {
    const index = attributesStore.findIndex((a) => a.id === id);
    if (index === -1) return null;

    const existing = attributesStore[index];
    const cleanSetName = data.attributeSetName !== undefined ? data.attributeSetName.trim() : existing.attributeSetName;
    const cleanName = data.attributeName !== undefined ? data.attributeName.trim() : existing.attributeName;

    let updatedValues = existing.values;
    if (data.values) {
      updatedValues = data.values
        .map((v) => v.trim())
        .filter((v) => v.length > 0)
        .map((val, idx) => {
          const matchExisting = existing.values.find((ev) => ev.value.toLowerCase() === val.toLowerCase());
          return {
            id: matchExisting ? matchExisting.id : `val-${Date.now().toString(36)}-${idx + 1}`,
            value: val,
            sortOrder: idx + 1,
          };
        });
    }

    const updatedItem: AttributeItem = {
      ...existing,
      attributeSetName: cleanSetName,
      attributeName: cleanName,
      categoryId: data.categoryId !== undefined ? data.categoryId : existing.categoryId,
      values: updatedValues,
      isActive: data.isActive !== undefined ? data.isActive : existing.isActive,
      frontView: data.frontView !== undefined ? data.frontView : existing.frontView,
      updatedAt: new Date().toISOString(),
    };

    attributesStore[index] = updatedItem;
    return updatedItem;
  }

  static toggleAttributeStatus(id: string, field: 'isActive' | 'frontView' = 'isActive'): AttributeItem | null {
    const item = attributesStore.find((a) => a.id === id);
    if (!item) return null;

    if (field === 'isActive') {
      item.isActive = !item.isActive;
    } else {
      item.frontView = !item.frontView;
    }
    item.updatedAt = new Date().toISOString();
    return item;
  }

  static deleteAttribute(id: string): boolean {
    const initialLen = attributesStore.length;
    attributesStore = attributesStore.filter((a) => a.id !== id);
    return attributesStore.length < initialLen;
  }

  static exportAttributesCsv(options: {
    search?: string;
    status?: AttributeStatusFilter;
    categoryId?: string;
    sortBy?: AttributeSortOption;
  } = {}): string {
    const { data } = this.getAttributes({ ...options, limit: 1000 });
    const headers = ['SN', 'DisplayID', 'AttributeSet', 'AttributeName', 'Category', 'Values', 'Status', 'FrontView', 'TotalProducts', 'CreatedAt'];
    const rows = data.map((a, idx) => [
      idx + 1,
      `"${a.displayId}"`,
      `"${a.attributeSetName.replace(/"/g, '""')}"`,
      `"${a.attributeName.replace(/"/g, '""')}"`,
      `"${(a.category?.name || 'All Categories').replace(/"/g, '""')}"`,
      `"${a.values.map((v) => v.value).join(', ').replace(/"/g, '""')}"`,
      a.isActive ? 'Active' : 'In-Active',
      a.frontView ? 'Enabled' : 'Disabled',
      a.totalProducts,
      `"${a.createdAt}"`,
    ]);

    return [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
  }

  static resetToDefault(): void {
    attributesStore = [...INITIAL_MOCK_ATTRIBUTES];
  }
}
