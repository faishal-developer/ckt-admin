'use client';

import React from 'react';
import {
  ChevronRight,
  ChevronDown,
  GripVertical,
  Plus,
  Pencil,
  Trash2,
  Folder,
} from 'lucide-react';
import { CategoryTreeNode } from './types';

interface CategoryTreeItemProps {
  node: CategoryTreeNode;
  depth?: number;
  isSelected: boolean;
  isExpanded: boolean;
  expandedNodes: Record<string, boolean>;
  onToggleExpand: (id: string) => void;
  onSelect: (node: CategoryTreeNode) => void;
  onAddSubcategory: (node: CategoryTreeNode) => void;
  onDelete: (node: CategoryTreeNode) => void;
  onDragStart?: (e: React.DragEvent, node: CategoryTreeNode) => void;
  onDragOver?: (e: React.DragEvent, node: CategoryTreeNode) => void;
  onDrop?: (e: React.DragEvent, node: CategoryTreeNode) => void;
}

export const CategoryTreeItem: React.FC<CategoryTreeItemProps> = ({
  node,
  depth = 0,
  isSelected,
  isExpanded,
  expandedNodes,
  onToggleExpand,
  onSelect,
  onAddSubcategory,
  onDelete,
  onDragStart,
  onDragOver,
  onDrop,
}) => {
  const hasChildren = node.children && node.children.length > 0;
  const indentPadding = depth === 0 ? 'pl-2' : depth === 1 ? 'pl-7' : 'pl-12';

  return (
    <div className="flex flex-col select-none">
      <div
        draggable
        onDragStart={(e) => onDragStart?.(e, node)}
        onDragOver={(e) => onDragOver?.(e, node)}
        onDrop={(e) => onDrop?.(e, node)}
        onClick={() => onSelect(node)}
        className={`group relative flex items-center justify-between py-2.5 pr-2.5 ${indentPadding} rounded-[4px] cursor-pointer transition-all border-l-4 ${
          isSelected
            ? 'bg-blue-50 border-[#1877F2] text-[#1877F2]'
            : 'border-transparent hover:bg-gray-50 text-[#4D4D4D]'
        }`}
      >
        <div className="flex items-center gap-2 min-w-0 flex-1">
          {/* Drag Handle */}
          <span
            className="text-gray-300 hover:text-gray-500 cursor-grab active:cursor-grabbing p-0.5 shrink-0"
            onClick={(e) => e.stopPropagation()}
            title="Drag to reorder"
          >
            <GripVertical className="w-3.5 h-3.5" />
          </span>

          {/* Chevron Expand / Collapse */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleExpand(node.id);
            }}
            className={`w-5 h-5 flex items-center justify-center rounded-sm hover:bg-gray-200 text-gray-500 shrink-0 transition-transform ${
              !hasChildren ? 'invisible' : ''
            }`}
            aria-label={isExpanded ? 'Collapse' : 'Expand'}
          >
            {isExpanded ? (
              <ChevronDown className="w-4 h-4" />
            ) : (
              <ChevronRight className="w-4 h-4" />
            )}
          </button>

          {/* Thumbnail / Icon (32x32px) */}
          <div className="w-[32px] h-[32px] rounded-[4px] bg-[#F1F4F7] border border-gray-200 overflow-hidden flex items-center justify-center shrink-0">
            {node.imageUrl || node.logoUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={node.imageUrl || node.logoUrl}
                alt={node.name}
                className="w-full h-full object-contain"
              />
            ) : (
              <Folder className="w-4 h-4 text-[#9CA3AF]" />
            )}
          </div>

          {/* Category Name & Status Dot */}
          <div className="min-w-0 flex-1 flex items-center gap-2">
            <span
              className={`text-xs sm:text-sm font-semibold truncate ${
                isSelected ? 'text-[#1877F2]' : 'text-[#4D4D4D]'
              }`}
            >
              {node.name}
            </span>
            <span
              className={`w-2 h-2 rounded-full shrink-0 ${
                node.isActive ? 'bg-[#25D366]' : 'bg-gray-400'
              }`}
              title={node.isActive ? 'Active on storefront' : 'Inactive'}
            />
          </div>
        </div>

        {/* Right Side: Product Count & Hover Actions */}
        <div className="flex items-center gap-1.5 shrink-0">
          {/* Product Count Pill */}
          <span className="text-[11px] font-bold text-[#6B7280] bg-[#E2E8F0] px-2 py-0.5 rounded-full">
            {node.totalProductCount ?? node.productCount ?? 0}
          </span>

          {/* Hover Actions Bar */}
          <div className="opacity-0 group-hover:opacity-100 flex items-center gap-1 transition-opacity">
            {/* + Add Subcategory (allowed if depth < 2) */}
            {depth < 2 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onAddSubcategory(node);
                }}
                className="p-1 rounded hover:bg-blue-100 text-[#1877F2] transition-colors"
                title="Add subcategory under this category"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            )}

            {/* Edit */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelect(node);
              }}
              className="p-1 rounded hover:bg-gray-200 text-gray-600 transition-colors"
              title="Edit category"
            >
              <Pencil className="w-3.5 h-3.5" />
            </button>

            {/* Delete */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onDelete(node);
              }}
              className="p-1 rounded hover:bg-red-100 text-[#FF3300] transition-colors"
              title="Delete category"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Render Nested Children if Expanded */}
      {hasChildren && isExpanded && (
        <div className="flex flex-col">
          {node.children.map((child) => (
            <CategoryTreeItem
              key={child.id}
              node={child}
              depth={depth + 1}
              isSelected={isSelected}
              isExpanded={expandedNodes[child.id] ?? true}
              expandedNodes={expandedNodes}
              onToggleExpand={onToggleExpand}
              onSelect={onSelect}
              onAddSubcategory={onAddSubcategory}
              onDelete={onDelete}
              onDragStart={onDragStart}
              onDragOver={onDragOver}
              onDrop={onDrop}
            />
          ))}
        </div>
      )}
    </div>
  );
};
