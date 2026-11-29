'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ChevronDown,
  ChevronRight,
  Folder,
  Box,
  Edit2,
  Trash2,
  Plus,
  Eye,
  EyeOff,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import { CategoryTreeNode, CategoryItem } from './types';

interface CategoryTreeNodeRowProps {
  root: CategoryTreeNode;
  isExpanded: boolean;
  expandedNodes: Record<string, boolean>;
  onToggleExpand: (id: string) => void;
  onRequestDelete: (item: CategoryItem) => void;
}

export const CategoryTreeNodeRow: React.FC<CategoryTreeNodeRowProps> = ({
  root,
  isExpanded,
  expandedNodes,
  onToggleExpand,
  onRequestDelete,
}) => {
  const router = useRouter();

  return (
    <div className="bg-white">
      {/* Root Row (Level 0) */}
      <div className="flex items-center justify-between p-3.5 sm:px-5 hover:bg-[#F9FAFB] transition-colors bg-slate-50/60">
        <div className="flex items-center gap-2 sm:gap-3 flex-1 min-w-0">
          <button
            type="button"
            onClick={() => onToggleExpand(root.id)}
            className="p-1 rounded hover:bg-gray-200 text-gray-600 transition-colors"
          >
            {isExpanded ? (
              <ChevronDown className="w-4 h-4" />
            ) : (
              <ChevronRight className="w-4 h-4" />
            )}
          </button>

          <Folder className="w-5 h-5 text-[#1877F2] shrink-0" />

          <div className="flex items-center flex-wrap gap-2 min-w-0">
            <span className="font-bold text-sm sm:text-base text-gray-800">
              {root.name}
            </span>
            <span className="text-xs font-mono text-gray-400">
              {root.code}
            </span>
            <span className="inline-flex items-center px-2 py-0.5 rounded text-[11px] font-semibold bg-[#EBF3FE] text-[#1877F2] border border-[#AFD8F0]">
              Root
            </span>
          </div>
        </div>

        {/* Counts, Badges & Actions */}
        <div className="flex items-center gap-3 shrink-0">
          <span className="hidden md:inline-flex text-xs text-gray-500 font-medium">
            Products: <strong className="ml-1 text-gray-800">{root.totalProductCount}</strong>
          </span>

          {/* Status & FrontView Badges */}
          <span
            className={`inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full font-medium ${
              root.status === 'active'
                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                : 'bg-red-50 text-red-700 border border-red-200'
            }`}
          >
            {root.status === 'active' ? (
              <CheckCircle2 className="w-3 h-3 text-emerald-600" />
            ) : (
              <XCircle className="w-3 h-3 text-red-600" />
            )}
            <span className="capitalize">{root.status}</span>
          </span>

          <span
            className={`hidden sm:inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full font-medium ${
              root.frontView === 'visible'
                ? 'bg-blue-50 text-blue-700 border border-blue-200'
                : 'bg-gray-100 text-gray-600 border border-gray-200'
            }`}
          >
            {root.frontView === 'visible' ? (
              <Eye className="w-3 h-3 text-blue-600" />
            ) : (
              <EyeOff className="w-3 h-3 text-gray-400" />
            )}
            <span>{root.frontView === 'visible' ? 'Visible' : 'Hidden'}</span>
          </span>

          {/* Inline Actions */}
          <div className="flex items-center gap-1 ml-2">
            <button
              type="button"
              onClick={() =>
                router.push(`/products/categories/new?level=1&parentId=${root.id}`)
              }
              className="p-1.5 rounded hover:bg-[#1877F2]/10 text-[#1877F2] transition-colors"
              title="Add Sub Category under this Root"
            >
              <Plus className="w-4 h-4" />
            </button>

            <Link
              href={`/products/categories/${root.id}/edit`}
              className="p-1.5 rounded hover:bg-gray-200 text-gray-600 transition-colors"
              title="Edit Root Category"
            >
              <Edit2 className="w-4 h-4" />
            </Link>

            <button
              type="button"
              onClick={() => onRequestDelete(root)}
              className="p-1.5 rounded hover:bg-red-50 text-gray-400 hover:text-red-600 transition-colors"
              title="Delete Category"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Level 1 (Sub Categories) */}
      {isExpanded && (
        <div className="pl-6 sm:pl-10 divide-y divide-gray-100 border-l-2 border-[#AFD8F0] ml-4 sm:ml-6 my-1">
          {root.children.map((sub) => {
            const isSubExpanded = expandedNodes[sub.id] ?? true;

            return (
              <div key={sub.id} className="bg-white">
                <div className="flex items-center justify-between p-3 hover:bg-[#F9FAFB] transition-colors">
                  <div className="flex items-center gap-2 flex-1 min-w-0">
                    {sub.children.length > 0 ? (
                      <button
                        type="button"
                        onClick={() => onToggleExpand(sub.id)}
                        className="p-1 rounded hover:bg-gray-200 text-gray-500"
                      >
                        {isSubExpanded ? (
                          <ChevronDown className="w-3.5 h-3.5" />
                        ) : (
                          <ChevronRight className="w-3.5 h-3.5" />
                        )}
                      </button>
                    ) : (
                      <div className="w-5" />
                    )}

                    <Box className="w-4 h-4 text-emerald-600 shrink-0" />

                    <div className="flex items-center flex-wrap gap-2 min-w-0">
                      <span className="font-semibold text-xs sm:text-sm text-gray-800">
                        {sub.name}
                      </span>
                      <span className="text-[11px] font-mono text-gray-400">
                        {sub.code}
                      </span>
                      <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
                        Sub
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                    <span className="hidden md:inline-flex text-xs text-gray-500">
                      Items: <strong className="ml-1 text-gray-800">{sub.totalProductCount}</strong>
                    </span>

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() =>
                          router.push(
                            `/products/categories/new?level=2&parentId=${sub.id}&rootCategoryId=${root.id}`
                          )
                        }
                        className="p-1.5 rounded hover:bg-emerald-50 text-emerald-600 transition-colors"
                        title="Add Sub-Sub Category"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>

                      <Link
                        href={`/products/categories/${sub.id}/edit`}
                        className="p-1.5 rounded hover:bg-gray-200 text-gray-600"
                        title="Edit Sub Category"
                      >
                        <Edit2 className="w-3.5 h-3.5" />
                      </Link>

                      <button
                        type="button"
                        onClick={() => onRequestDelete(sub)}
                        className="p-1.5 rounded hover:bg-red-50 text-gray-400 hover:text-red-600"
                        title="Delete Sub Category"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Level 2 (Sub-Sub Categories) */}
                {isSubExpanded && sub.children.length > 0 && (
                  <div className="pl-6 sm:pl-10 divide-y divide-gray-100 border-l border-amber-200 ml-4 my-1">
                    {sub.children.map((subsub) => (
                      <div
                        key={subsub.id}
                        className="flex items-center justify-between p-2.5 hover:bg-[#F9FAFB] transition-colors"
                      >
                        <div className="flex items-center gap-2 flex-1 min-w-0">
                          <div className="w-2 h-2 rounded-full bg-amber-400 shrink-0" />
                          <span className="text-xs sm:text-sm text-gray-700 font-medium">
                            {subsub.name}
                          </span>
                          <span className="text-[11px] font-mono text-gray-400">
                            {subsub.code}
                          </span>
                          <span className="inline-flex items-center px-1.5 py-0.2 rounded text-[10px] font-medium bg-amber-50 text-amber-700 border border-amber-200">
                            Sub-Sub
                          </span>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <span className="hidden md:inline-flex text-xs text-gray-500">
                            Items: <strong className="ml-1 text-gray-800">{subsub.productCount}</strong>
                          </span>

                          <div className="flex items-center gap-1">
                            <Link
                              href={`/products/categories/${subsub.id}/edit`}
                              className="p-1.5 rounded hover:bg-gray-200 text-gray-600"
                              title="Edit Sub-Sub Category"
                            >
                              <Edit2 className="w-3.5 h-3.5" />
                            </Link>

                            <button
                              type="button"
                              onClick={() => onRequestDelete(subsub)}
                              className="p-1.5 rounded hover:bg-red-50 text-gray-400 hover:text-red-600"
                              title="Delete Sub-Sub Category"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
