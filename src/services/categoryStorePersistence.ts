import { CategoryItem, CategoryTreeNode } from "@/components/categories/types";
import { getAncestors } from "./categoryTreeUtils";

export function syncCategoriesFromDisk(store: CategoryItem[]): CategoryItem[] {
  return store;
}

export function persistCategoriesToDisk(_store: CategoryItem[]): void {
  void _store;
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
