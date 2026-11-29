'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import {
  Plus,
  Search,
  Layers,
  Loader2,
} from 'lucide-react';
import { CategoryItem, CategoryTreeNode } from './types';
import { INITIAL_MOCK_CATEGORIES } from './mockCategories';
import { CategoryTreeNodeRow } from './CategoryTreeNodeRow';
import { CategoryDeleteModal } from './CategoryDeleteModal';

export const CategoryListContent: React.FC = () => {
  const [categories, setCategories] = useState<CategoryItem[]>(INITIAL_MOCK_CATEGORIES);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedNodes, setExpandedNodes] = useState<Record<string, boolean>>({
    'cat-001': true,
    'cat-002': true,
    'cat-003': true,
    'sub-001': true,
    'sub-003': true,
  });
  const [deleteCandidate, setDeleteCandidate] = useState<CategoryItem | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let mounted = true;
    async function loadTree() {
      try {
        const res = await fetch('/api/admin/categories');
        if (res.ok) {
          const data = await res.json();
          if (mounted && data.categories && data.categories.length > 0) {
            setCategories(data.categories);
          }
        }
      } catch (err) {
        console.warn('Using initial categories on client:', err);
      } finally {
        if (mounted) setIsLoading(false);
      }
    }
    loadTree();
    return () => {
      mounted = false;
    };
  }, []);

  // Build hierarchical 3-tier tree
  const treeNodes: CategoryTreeNode[] = useMemo(() => {
    const rootItems = categories.filter((c) => c.level === 0);

    return rootItems.map((root) => {
      const subItems = categories.filter((c) => c.level === 1 && c.parentId === root.id);

      const subNodes: CategoryTreeNode[] = subItems.map((sub) => {
        const subSubItems = categories.filter((c) => c.level === 2 && c.parentId === sub.id);

        const subSubNodes: CategoryTreeNode[] = subSubItems.map((subsub) => ({
          ...subsub,
          children: [],
          directProductCount: subsub.productCount,
          totalProductCount: subsub.productCount,
          levelPath: `${root.name} > ${sub.name} > ${subsub.name}`,
        }));

        const subTotalCount =
          sub.productCount + subSubNodes.reduce((acc, curr) => acc + curr.totalProductCount, 0);

        return {
          ...sub,
          children: subSubNodes,
          directProductCount: sub.productCount,
          totalProductCount: subTotalCount,
          levelPath: `${root.name} > ${sub.name}`,
        };
      });

      const rootTotalCount =
        root.productCount + subNodes.reduce((acc, curr) => acc + curr.totalProductCount, 0);

      return {
        ...root,
        children: subNodes,
        directProductCount: root.productCount,
        totalProductCount: rootTotalCount,
        levelPath: root.name,
      };
    });
  }, [categories]);

  const toggleExpand = (id: string) => {
    setExpandedNodes((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleDeleteConfirm = async () => {
    if (!deleteCandidate) return;
    setIsDeleting(true);
    try {
      const res = await fetch(`/api/admin/categories/${deleteCandidate.id}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        setCategories((prev) => prev.filter((c) => c.id !== deleteCandidate.id));
      } else {
        const data = await res.json().catch(() => ({}));
        alert(data.message || 'Cannot delete category with dependent children.');
      }
    } catch {
      alert('Failed to delete category.');
    } finally {
      setIsDeleting(false);
      setDeleteCandidate(null);
    }
  };

  const filteredTreeNodes = useMemo(() => {
    if (!searchQuery.trim()) return treeNodes;
    const q = searchQuery.toLowerCase().trim();

    return treeNodes
      .map((root) => {
        const rootMatches =
          root.name.toLowerCase().includes(q) ||
          root.code.toLowerCase().includes(q) ||
          root.slug.toLowerCase().includes(q);

        const filteredSubs = root.children
          .map((sub) => {
            const subMatches =
              sub.name.toLowerCase().includes(q) ||
              sub.code.toLowerCase().includes(q) ||
              sub.slug.toLowerCase().includes(q);

            const filteredSubSubs = sub.children.filter(
              (ss) =>
                ss.name.toLowerCase().includes(q) ||
                ss.code.toLowerCase().includes(q) ||
                ss.slug.toLowerCase().includes(q)
            );

            if (subMatches || filteredSubSubs.length > 0) {
              return { ...sub, children: filteredSubSubs };
            }
            return null;
          })
          .filter(Boolean) as CategoryTreeNode[];

        if (rootMatches || filteredSubs.length > 0) {
          return { ...root, children: filteredSubs };
        }
        return null;
      })
      .filter(Boolean) as CategoryTreeNode[];
  }, [treeNodes, searchQuery]);

  return (
    <div className="w-full max-w-[1200px] mx-auto p-4 sm:p-6 space-y-6">
      {/* Top Header & Navigation */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white border border-[#E2E8F0] rounded-[5px] p-5 shadow-sm">
        <div>
          <div className="flex items-center gap-2">
            <Layers className="w-6 h-6 text-[#1877F2]" />
            <h1 className="text-xl sm:text-2xl font-bold text-[#4D4D4D]">
              Category Hierarchy & Management
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-[#9CA3AF] mt-1">
            Organize catalog in 3-Tier Hierarchy: Root Category &gt; Sub Category &gt; Sub-Sub Category.
          </p>
        </div>

        <Link
          href="/products/categories/new"
          className="inline-flex items-center gap-2 h-[42px] px-5 rounded-[5px] bg-[#1877F2] hover:bg-[#166fe5] text-white font-medium text-sm transition-colors shadow-sm"
        >
          <Plus className="w-4 h-4" />
          <span>+ Add New Category</span>
        </Link>
      </div>

      {/* Search & Statistics Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:w-[320px]">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search category, code, slug..."
            className="w-full h-[40px] pl-10 pr-3 rounded-[5px] bg-white border border-[#9CA3AF] text-xs sm:text-sm text-[#4D4D4D] focus:outline-none focus:ring-1 focus:ring-[#1877F2]"
          />
        </div>

        <div className="flex items-center gap-3 text-xs text-[#6B7280]">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#1877F2]" /> Root Categories:{' '}
            <strong className="text-gray-900">{categories.filter((c) => c.level === 0).length}</strong>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Sub Categories:{' '}
            <strong className="text-gray-900">{categories.filter((c) => c.level === 1).length}</strong>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500" /> Sub-Sub Categories:{' '}
            <strong className="text-gray-900">{categories.filter((c) => c.level === 2).length}</strong>
          </span>
        </div>
      </div>

      {/* Main Tree Card Container */}
      <div className="bg-white border border-[#E2E8F0] rounded-[5px] shadow-sm overflow-hidden">
        {isLoading ? (
          <div className="py-20 flex flex-col items-center justify-center gap-3">
            <Loader2 className="w-8 h-8 animate-spin text-[#1877F2]" />
            <p className="text-sm text-gray-500">Loading category tree...</p>
          </div>
        ) : filteredTreeNodes.length === 0 ? (
          <div className="py-16 text-center text-gray-500 text-sm">
            No categories found matching your query.
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {filteredTreeNodes.map((root) => (
              <CategoryTreeNodeRow
                key={root.id}
                root={root}
                isExpanded={expandedNodes[root.id] ?? true}
                expandedNodes={expandedNodes}
                onToggleExpand={toggleExpand}
                onRequestDelete={(item) => setDeleteCandidate(item)}
              />
            ))}
          </div>
        )}
      </div>

      {/* Delete Confirmation Modal */}
      <CategoryDeleteModal
        candidate={deleteCandidate}
        isDeleting={isDeleting}
        onClose={() => setDeleteCandidate(null)}
        onConfirm={handleDeleteConfirm}
      />
    </div>
  );
};
