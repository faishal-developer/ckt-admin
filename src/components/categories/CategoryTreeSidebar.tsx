'use client';

import React, { useState, useEffect, useMemo } from 'react';
import {
  Search,
  ChevronsUpDown,
  ChevronsDownUp,
  FolderTree,
  Loader2,
} from 'lucide-react';
import { CategoryTreeNode, CategoryItem } from './types';
import { CategoryTreeItem } from './CategoryTreeItem';

interface CategoryTreeSidebarProps {
  tree: CategoryTreeNode[];
  isLoading: boolean;
  selectedCategory: CategoryItem | null;
  onSelectCategory: (category: CategoryItem) => void;
  onAddSubcategory: (parentCategory: CategoryItem) => void;
  onDeleteCategory: (category: CategoryItem) => void;
  onReorderSuccess: () => void;
}

const STORAGE_KEY = 'ckt_category_expanded_nodes';

export const CategoryTreeSidebar: React.FC<CategoryTreeSidebarProps> = ({
  tree,
  isLoading,
  selectedCategory,
  onSelectCategory,
  onAddSubcategory,
  onDeleteCategory,
  onReorderSuccess,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive'>('all');
  const [draggedNode, setDraggedNode] = useState<CategoryTreeNode | null>(null);

  // Expanded nodes state with sessionStorage persistence
  const [expandedNodes, setExpandedNodes] = useState<Record<string, boolean>>(() => {
    if (typeof window !== 'undefined') {
      try {
        const saved = sessionStorage.getItem(STORAGE_KEY);
        if (saved) return JSON.parse(saved);
      } catch {
        // ignore storage errors
      }
    }
    return { 'cat-001': true, 'cat-002': true, 'cat-003': true };
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      try {
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(expandedNodes));
      } catch {
        // ignore storage errors
      }
    }
  }, [expandedNodes]);

  const toggleExpand = (id: string) => {
    setExpandedNodes((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleExpandAll = () => {
    const next: Record<string, boolean> = {};
    const recurse = (nodes: CategoryTreeNode[]) => {
      for (const n of nodes) {
        next[n.id] = true;
        if (n.children?.length) recurse(n.children);
      }
    };
    recurse(tree);
    setExpandedNodes(next);
  };

  const handleCollapseAll = () => {
    setExpandedNodes({});
  };

  // Filter tree by status and search query
  const filteredTree = useMemo(() => {
    const filterNode = (node: CategoryTreeNode): CategoryTreeNode | null => {
      // 1. Status Filter
      if (statusFilter === 'active' && !node.isActive) return null;
      if (statusFilter === 'inactive' && node.isActive) return null;

      // 2. Search Query Filter
      const q = searchQuery.toLowerCase().trim();
      const matchesSelf =
        !q ||
        node.name.toLowerCase().includes(q) ||
        node.slug.toLowerCase().includes(q) ||
        node.code.toLowerCase().includes(q);

      const filteredChildren = node.children
        .map(filterNode)
        .filter(Boolean) as CategoryTreeNode[];

      if (matchesSelf || filteredChildren.length > 0) {
        return {
          ...node,
          children: filteredChildren,
        };
      }
      return null;
    };

    return tree.map(filterNode).filter(Boolean) as CategoryTreeNode[];
  }, [tree, statusFilter, searchQuery]);

  const handleSearchChange = (val: string) => {
    setSearchQuery(val);
    if (val.trim()) {
      const q = val.toLowerCase().trim();
      const nextExpanded: Record<string, boolean> = { ...expandedNodes };
      const checkAndExpand = (node: CategoryTreeNode): boolean => {
        let childMatched = false;
        for (const child of node.children) {
          if (checkAndExpand(child)) childMatched = true;
        }
        const selfMatched =
          node.name.toLowerCase().includes(q) ||
          node.slug.toLowerCase().includes(q) ||
          node.code.toLowerCase().includes(q);

        if (childMatched || selfMatched) {
          nextExpanded[node.id] = true;
          return true;
        }
        return false;
      };
      tree.forEach(checkAndExpand);
      setExpandedNodes(nextExpanded);
    }
  };

  // Calculate total count
  const totalCount = useMemo(() => {
    let count = 0;
    const countNodes = (nodes: CategoryTreeNode[]) => {
      count += nodes.length;
      for (const n of nodes) {
        if (n.children?.length) countNodes(n.children);
      }
    };
    countNodes(tree);
    return count;
  }, [tree]);

  // Drag and drop reordering
  const handleDragStart = (_e: React.DragEvent, node: CategoryTreeNode) => {
    setDraggedNode(node);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = async (e: React.DragEvent, targetNode: CategoryTreeNode) => {
    e.preventDefault();
    if (!draggedNode || draggedNode.id === targetNode.id) return;

    // Only allow sibling reordering (same parentId)
    if (draggedNode.parentId !== targetNode.parentId) return;

    const parentId = draggedNode.parentId;
    let siblings: CategoryTreeNode[] = [];

    if (!parentId) {
      siblings = [...tree];
    } else {
      const findSiblings = (nodes: CategoryTreeNode[]): CategoryTreeNode[] | null => {
        for (const n of nodes) {
          if (n.id === parentId) return n.children;
          const found = findSiblings(n.children);
          if (found) return found;
        }
        return null;
      };
      siblings = findSiblings(tree) || [];
    }

    const draggedIndex = siblings.findIndex((s) => s.id === draggedNode.id);
    const targetIndex = siblings.findIndex((s) => s.id === targetNode.id);

    if (draggedIndex === -1 || targetIndex === -1) return;

    const reordered = [...siblings];
    const [moved] = reordered.splice(draggedIndex, 1);
    reordered.splice(targetIndex, 0, moved);

    const reorderPayload = reordered.map((item, idx) => ({
      id: item.id,
      parentId: item.parentId,
      sortOrder: idx + 1,
    }));

    try {
      const res = await fetch('/api/admin/categories/reorder', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: reorderPayload }),
      });
      if (res.ok) {
        onReorderSuccess();
      }
    } catch (err) {
      console.warn('Failed to persist reordering:', err);
    } finally {
      setDraggedNode(null);
    }
  };

  return (
    <aside className="w-full lg:w-[375px] shrink-0 bg-white min-h-[858px] rounded-[4px] shadow-[0_1px_4px_rgba(0,0,0,0.25)] border border-gray-200 flex flex-col p-4 space-y-4">
      {/* 1. Header & Quick Controls */}
      <div className="flex items-center justify-between pb-2 border-b border-gray-100">
        <div className="flex items-center gap-2">
          <FolderTree className="w-5 h-5 text-[#1877F2]" />
          <h2 className="text-base font-bold text-[#4D4D4D]">Categories</h2>
          <span className="text-xs font-bold text-[#1877F2] bg-[#DBE5FF] px-2 py-0.5 rounded-full">
            {totalCount}
          </span>
        </div>

        <div className="flex items-center gap-1 text-gray-500">
          <button
            type="button"
            onClick={handleExpandAll}
            className="p-1 rounded hover:bg-gray-100 transition-colors"
            title="Expand All"
          >
            <ChevronsUpDown className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleCollapseAll}
            className="p-1 rounded hover:bg-gray-100 transition-colors"
            title="Collapse All"
          >
            <ChevronsDownUp className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 2. Instant Search Input */}
      <div className="relative">
        <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => handleSearchChange(e.target.value)}
          placeholder="Search categories..."
          className="w-full h-[38px] pl-9 pr-3 rounded-[4px] bg-[#F9FAFB] border border-gray-300 text-xs text-[#4D4D4D] focus:outline-none focus:bg-white focus:border-[#1877F2]"
        />
      </div>

      {/* 3. Filter Pills / Tabs (All, Active, Inactive) */}
      <div className="flex items-center gap-1.5 p-1 bg-[#F1F4F7] rounded-[4px]">
        {(['all', 'active', 'inactive'] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setStatusFilter(tab)}
            className={`flex-1 py-1 text-xs font-semibold rounded-[3px] transition-colors capitalize ${
              statusFilter === tab
                ? 'bg-white text-[#1877F2] shadow-xs'
                : 'text-gray-500 hover:text-gray-900'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* 4. Category Tree Container */}
      <div className="flex-1 overflow-y-auto pr-1">
        {isLoading ? (
          <div className="py-20 flex flex-col items-center justify-center gap-2 text-gray-400">
            <Loader2 className="w-6 h-6 animate-spin text-[#1877F2]" />
            <span className="text-xs">Loading tree...</span>
          </div>
        ) : filteredTree.length === 0 ? (
          <div className="py-16 text-center text-gray-400 text-xs">
            No matching categories found.
          </div>
        ) : (
          <div className="space-y-0.5">
            {filteredTree.map((root) => (
              <CategoryTreeItem
                key={root.id}
                node={root}
                depth={0}
                isSelected={selectedCategory?.id === root.id}
                isExpanded={expandedNodes[root.id] ?? true}
                expandedNodes={expandedNodes}
                onToggleExpand={toggleExpand}
                onSelect={onSelectCategory}
                onAddSubcategory={onAddSubcategory}
                onDelete={onDeleteCategory}
                onDragStart={handleDragStart}
                onDragOver={handleDragOver}
                onDrop={handleDrop}
              />
            ))}
          </div>
        )}
      </div>
    </aside>
  );
};
