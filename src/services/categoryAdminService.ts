import {
  CategoryItem,
  CategoryTreeNode,
  CategoryLevel,
  CategoryFormData,
  CategoryAncestor,
  ReorderItem,
  CategoryDeleteResponse,
} from '../components/categories/types';
import { INITIAL_MOCK_CATEGORIES } from '../components/categories/mockCategories';
import {
  slugify,
  getAncestors,
  getAllDescendantIds,
  bulkUpdateDescendantPaths,
  filterTreeBySearch,
} from './categoryTreeUtils';
import {
  syncCategoriesFromDisk,
  persistCategoriesToDisk,
  buildCategoryHierarchyTree,
} from './categoryStorePersistence';

const categoriesStore: CategoryItem[] = [...INITIAL_MOCK_CATEGORIES];
const getStore = () => syncCategoriesFromDisk(categoriesStore);

export class CategoryAdminService {
  static getAllCategories(filter?: {
    level?: CategoryLevel;
    parentId?: string | null;
    search?: string;
    isActive?: boolean;
    page?: number;
    limit?: number;
  }): { categories: CategoryItem[]; total: number } {
    let result = getStore().filter((c) => !c.deletedAt);

    if (filter?.level !== undefined) {
      result = result.filter((c) => c.level === filter.level);
    }
    if (filter?.parentId !== undefined) {
      result = result.filter((c) => c.parentId === filter.parentId);
    }
    if (filter?.isActive !== undefined) {
      result = result.filter((c) => c.isActive === filter.isActive);
    }
    if (filter?.search) {
      const q = filter.search.toLowerCase().trim();
      result = result.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.code.toLowerCase().includes(q) ||
          c.slug.toLowerCase().includes(q)
      );
    }

    result = result
      .sort((a, b) => a.sortOrder - b.sortOrder || a.name.localeCompare(b.name))
      .map((c) => ({
        ...c,
        ancestors: this.getAncestors(c.id),
      }));

    const total = result.length;
    if (filter?.page && filter?.limit) {
      const start = (filter.page - 1) * filter.limit;
      result = result.slice(start, start + filter.limit);
    }

    return { categories: result, total };
  }

  static getCategoryById(id: string): CategoryItem | null {
    const item = getStore().find((c) => c.id === id && !c.deletedAt);
    if (!item) return null;
    return {
      ...item,
      ancestors: this.getAncestors(id),
    };
  }

  static getNextCategoryCode(): string {
    const maxNumber = getStore().reduce((max, item) => {
      const match = item.code.match(/#CAT-(\d+)/i);
      if (match && match[1]) {
        const num = parseInt(match[1], 10);
        return num > max ? num : max;
      }
      return max;
    }, 0);

    return `#CAT-${String(maxNumber + 1).padStart(3, '0')}`;
  }

  static getAncestors(categoryId: string): CategoryAncestor[] {
    return getAncestors(getStore(), categoryId);
  }

  static getHierarchyTree(filter?: {
    search?: string;
    isActive?: boolean;
    frontView?: 'visible' | 'hidden';
  }): CategoryTreeNode[] {
    const store = getStore();
    let items = store.filter((c) => !c.deletedAt);

    if (filter?.isActive !== undefined) {
      items = items.filter((c) => c.isActive === filter.isActive);
    }
    if (filter?.frontView !== undefined) {
      items = items.filter((c) => c.frontView === filter.frontView);
    }

    const tree = buildCategoryHierarchyTree(store, items);

    if (filter?.search) {
      const q = filter.search.toLowerCase().trim();
      return filterTreeBySearch(tree, q);
    }

    return tree;
  }

  static createCategory(data: Partial<CategoryFormData> & { name: string }): CategoryItem {
    if (!data.name?.trim()) {
      throw new Error('Category name is required.');
    }

    const trimmedName = data.name.trim();
    const code = data.code || this.getNextCategoryCode();
    const id = `cat-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;

    let parentId = data.parentId || null;
    let level: CategoryLevel = 0;
    let path = id;
    let parentName: string | null = null;
    let rootCategoryId: string | null = null;

    if (parentId && parentId !== 'none' && parentId !== '') {
      const parent = this.getCategoryById(parentId);
      if (!parent) {
        throw new Error('Selected parent category does not exist.');
      }
      if (parent.level >= 2) {
        throw new Error('Maximum hierarchy depth of 3 exceeded.');
      }
      level = (parent.level + 1) as CategoryLevel;
      path = `${parent.path}/${id}`;
      parentName = parent.name;
      rootCategoryId = parent.level === 0 ? parent.id : parent.rootCategoryId || parent.parentId;
    } else {
      parentId = null;
    }

    const slug = slugify(data.slug || trimmedName) || `category-${Date.now().toString(36)}`;
    let finalSlug = slug;
    let counter = 1;
    while (categoriesStore.some((c) => c.slug === finalSlug && !c.deletedAt)) {
      finalSlug = `${slug}-${counter}`;
      counter++;
    }

    const isActive = data.isActive !== undefined ? data.isActive : data.status !== 'inactive';
    const isFeatured = Boolean(data.isFeatured);
    const sortOrder = data.sortOrder !== undefined ? Number(data.sortOrder) : 0;
    const now = new Date().toISOString();

    const newItem: CategoryItem = {
      id,
      code,
      name: trimmedName,
      slug: finalSlug,
      description: data.description?.trim() || '',
      level,
      parentId,
      parentName,
      rootCategoryId,
      path,
      sortOrder,
      status: isActive ? 'active' : 'inactive',
      isActive,
      isFeatured,
      frontView: data.frontView || 'visible',
      metaTitle: data.metaTitle?.trim() || `${trimmedName} - CKT Electronics`,
      metaDescription: data.metaDescription?.trim() || data.description?.trim() || '',
      metaKeywords: data.metaKeywords || [],
      logoUrl: data.imageUrl || data.logoUrl || '',
      imageUrl: data.imageUrl || data.logoUrl || '',
      bannerUrl: data.bannerUrl || '',
      coverImageUrl: data.coverImageUrl || '',
      productCount: 0,
      createdAt: now,
      updatedAt: now,
    };

    getStore().push(newItem);
    persistCategoriesToDisk(categoriesStore);
    return newItem;
  }

  static updateCategory(id: string, updates: Partial<CategoryFormData>): CategoryItem {
    const store = getStore();
    const index = store.findIndex((c) => c.id === id && !c.deletedAt);
    if (index === -1) {
      throw new Error(`Category with ID ${id} not found.`);
    }

    const current = categoriesStore[index];
    let newParentId = updates.parentId !== undefined ? (updates.parentId || null) : current.parentId;
    if (newParentId === 'none' || newParentId === '') newParentId = null;

    if (newParentId && newParentId !== current.parentId) {
      if (newParentId === id) {
        throw new Error('Cannot set a category as its own parent.');
      }
      const descendants = getAllDescendantIds(categoriesStore, id);
      if (descendants.includes(newParentId)) {
        throw new Error('Cycle detected: Cannot set a descendant as the parent.');
      }
      const parent = this.getCategoryById(newParentId);
      if (!parent) throw new Error('Selected parent category does not exist.');
      if (parent.level >= 2) throw new Error('Maximum hierarchy depth of 3 exceeded.');
    }

    let finalSlug = current.slug;
    if (updates.slug && updates.slug !== current.slug) {
      const candidateSlug = slugify(updates.slug);
      let s = candidateSlug;
      let counter = 1;
      while (categoriesStore.some((c) => c.slug === s && c.id !== id && !c.deletedAt)) {
        s = `${candidateSlug}-${counter}`;
        counter++;
      }
      finalSlug = s;
    }

    let newLevel = current.level;
    let newPath = current.path;
    let parentName = current.parentName;
    let rootCategoryId = current.rootCategoryId;

    if (newParentId !== current.parentId) {
      if (newParentId) {
        const parent = this.getCategoryById(newParentId)!;
        newLevel = (parent.level + 1) as CategoryLevel;
        newPath = `${parent.path}/${id}`;
        parentName = parent.name;
        rootCategoryId = parent.level === 0 ? parent.id : parent.rootCategoryId || parent.parentId;
      } else {
        newLevel = 0;
        newPath = id;
        parentName = null;
        rootCategoryId = null;
      }
      bulkUpdateDescendantPaths(categoriesStore, current.path, newPath);
    }

    const isActive = updates.isActive !== undefined ? updates.isActive : updates.status ? updates.status === 'active' : current.isActive;
    const isFeatured = updates.isFeatured !== undefined ? updates.isFeatured : current.isFeatured;
    const sortOrder = updates.sortOrder !== undefined ? Number(updates.sortOrder) : current.sortOrder;

    const updatedItem: CategoryItem = {
      ...current,
      ...updates,
      name: updates.name ? updates.name.trim() : current.name,
      slug: finalSlug,
      description: updates.description !== undefined ? updates.description : current.description,
      level: newLevel,
      parentId: newParentId,
      parentName,
      rootCategoryId,
      path: newPath,
      sortOrder,
      isActive,
      isFeatured,
      status: isActive ? 'active' : 'inactive',
      logoUrl: updates.imageUrl || updates.logoUrl || current.logoUrl,
      imageUrl: updates.imageUrl || updates.logoUrl || current.imageUrl,
      updatedAt: new Date().toISOString(),
    };

    categoriesStore[index] = updatedItem;
    persistCategoriesToDisk(categoriesStore);
    return updatedItem;
  }

  static reorderCategories(items: ReorderItem[]): void {
    const store = getStore();
    for (const item of items) {
      const cat = store.find((c) => c.id === item.id && !c.deletedAt);
      if (cat) {
        cat.sortOrder = item.sortOrder;
        if (item.parentId !== undefined && item.parentId !== cat.parentId) {
          const newParentId = item.parentId || null;
          cat.parentId = newParentId;
          if (newParentId) {
            const parent = this.getCategoryById(newParentId);
            if (parent) {
              cat.level = (parent.level + 1) as CategoryLevel;
              cat.path = `${parent.path}/${cat.id}`;
            }
          } else {
            cat.level = 0;
            cat.path = cat.id;
          }
        }
        cat.updatedAt = new Date().toISOString();
      }
    }
    persistCategoriesToDisk(categoriesStore);
  }

  static deleteCategory(id: string, reassignToCategoryId?: string): CategoryDeleteResponse {
    const item = this.getCategoryById(id);
    if (!item) {
      throw new Error(`Category with ID ${id} not found.`);
    }

    const children = categoriesStore.filter((c) => c.parentId === id && !c.deletedAt);
    const hasDependencies = children.length > 0 || item.productCount > 0;

    if (hasDependencies && !reassignToCategoryId) {
      return {
        success: false,
        requiresReassignment: true,
        subcategoryCount: children.length,
        productCount: item.productCount,
        message: `Category "${item.name}" has ${children.length} subcategories and ${item.productCount} products. Please reassign them before deletion.`,
      };
    }

    if (reassignToCategoryId) {
      if (reassignToCategoryId === id) {
        throw new Error('Cannot reassign items to the category being deleted.');
      }
      const descendants = getAllDescendantIds(categoriesStore, id);
      if (descendants.includes(reassignToCategoryId)) {
        throw new Error('Cannot reassign items to a descendant category.');
      }
      const target = this.getCategoryById(reassignToCategoryId);
      if (!target) throw new Error('Reassignment target category does not exist.');

      for (const child of children) {
        child.parentId = target.id;
        child.parentName = target.name;
        child.level = (target.level + 1) as CategoryLevel;
        child.path = `${target.path}/${child.id}`;
        child.updatedAt = new Date().toISOString();
      }

      target.productCount += item.productCount;
      target.updatedAt = new Date().toISOString();
    }

    const index = categoriesStore.findIndex((c) => c.id === id);
    if (index !== -1) {
      categoriesStore[index].deletedAt = new Date().toISOString();
      categoriesStore[index].status = 'inactive';
      categoriesStore[index].isActive = false;
    }
    persistCategoriesToDisk(categoriesStore);

    return {
      success: true,
      message: `Category "${item.name}" removed successfully.`,
    };
  }

  static getStorefrontNavigation(): CategoryTreeNode[] {
    return this.getHierarchyTree({ isActive: true, frontView: 'visible' });
  }
}
