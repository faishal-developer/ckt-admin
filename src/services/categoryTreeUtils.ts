import {
  CategoryItem,
  CategoryTreeNode,
  CategoryAncestor,
  CategoryLevel,
} from '../components/categories/types';

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function getAncestors(
  store: CategoryItem[],
  categoryId: string
): CategoryAncestor[] {
  const ancestors: CategoryAncestor[] = [];
  let current = store.find((c) => c.id === categoryId);
  while (current && current.parentId) {
    const parent = store.find((c) => c.id === current!.parentId);
    if (parent) {
      ancestors.unshift({ id: parent.id, name: parent.name, slug: parent.slug });
      current = parent;
    } else {
      break;
    }
  }
  return ancestors;
}

export function getAllDescendantIds(
  store: CategoryItem[],
  parentId: string
): string[] {
  const childIds = store
    .filter((c) => c.parentId === parentId && !c.deletedAt)
    .map((c) => c.id);
  const nestedIds: string[] = [];
  for (const childId of childIds) {
    nestedIds.push(...getAllDescendantIds(store, childId));
  }
  return [...childIds, ...nestedIds];
}

export function bulkUpdateDescendantPaths(
  store: CategoryItem[],
  oldPrefix: string,
  newPrefix: string
): void {
  const descendants = store.filter(
    (c) => c.path.startsWith(`${oldPrefix}/`) && !c.deletedAt
  );
  for (const d of descendants) {
    d.path = d.path.replace(oldPrefix, newPrefix);
    const segments = d.path.split('/');
    d.level = Math.min(2, segments.length - 1) as CategoryLevel;
  }
}

export function filterTreeBySearch(
  nodes: CategoryTreeNode[],
  query: string
): CategoryTreeNode[] {
  return nodes
    .map((node) => {
      const matchesSelf =
        node.name.toLowerCase().includes(query) ||
        node.slug.toLowerCase().includes(query) ||
        node.code.toLowerCase().includes(query);

      const filteredChildren = filterTreeBySearch(node.children, query);

      if (matchesSelf || filteredChildren.length > 0) {
        return {
          ...node,
          children: filteredChildren,
        };
      }
      return null;
    })
    .filter(Boolean) as CategoryTreeNode[];
}
