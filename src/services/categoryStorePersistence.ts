import fs from "node:fs";
import path from "node:path";
import { CategoryItem, CategoryTreeNode } from "@/components/categories/types";
import { getAncestors } from "./categoryTreeUtils";

const CATEGORIES_STORE_FILE = path.join(process.cwd(), ".data", "categories.json");

export function syncCategoriesFromDisk(store: CategoryItem[]): CategoryItem[] {
  try {
    if (!fs.existsSync(CATEGORIES_STORE_FILE)) return store;
    const raw = fs.readFileSync(CATEGORIES_STORE_FILE, "utf-8");
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      store.splice(0, store.length, ...parsed);
    }
  } catch {
    // Safe fallback to in-memory seed
  }
  return store;
}

export function persistCategoriesToDisk(store: CategoryItem[]): void {
  try {
    fs.mkdirSync(path.dirname(CATEGORIES_STORE_FILE), { recursive: true });
    fs.writeFileSync(CATEGORIES_STORE_FILE, JSON.stringify(store, null, 2), "utf-8");
  } catch {
    // Ignore if filesystem is read-only
  }
}

export function buildCategoryHierarchyTree(
  allItems: CategoryItem[],
  filteredItems: CategoryItem[]
): CategoryTreeNode[] {
  const roots = filteredItems.filter((c) => c.level === 0).sort((a, b) => a.sortOrder - b.sortOrder);

  return roots.map((root) => {
    const subs = filteredItems
      .filter((c) => c.level === 1 && c.parentId === root.id)
      .sort((a, b) => a.sortOrder - b.sortOrder);

    const subNodes: CategoryTreeNode[] = subs.map((sub) => {
      const subsubs = filteredItems
        .filter((c) => c.level === 2 && c.parentId === sub.id)
        .sort((a, b) => a.sortOrder - b.sortOrder);

      const subsubNodes: CategoryTreeNode[] = subsubs.map((ss) => ({
        ...ss,
        children: [],
        directProductCount: ss.productCount,
        totalProductCount: ss.productCount,
        levelPath: `${root.name} > ${sub.name} > ${ss.name}`,
        ancestors: getAncestors(allItems, ss.id),
      }));

      const subTotal =
        sub.productCount + subsubNodes.reduce((acc, curr) => acc + curr.totalProductCount, 0);

      return {
        ...sub,
        children: subsubNodes,
        directProductCount: sub.productCount,
        totalProductCount: subTotal,
        levelPath: `${root.name} > ${sub.name}`,
        ancestors: getAncestors(allItems, sub.id),
      };
    });

    const rootTotal =
      root.productCount + subNodes.reduce((acc, curr) => acc + curr.totalProductCount, 0);

    return {
      ...root,
      children: subNodes,
      directProductCount: root.productCount,
      totalProductCount: rootTotal,
      levelPath: root.name,
      ancestors: [],
    };
  });
}
