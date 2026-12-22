// admin/src/components/products/add-product/CategoryTreeSelector.tsx
"use client";

import React, { useState } from "react";
import { Check, Star, FolderCheck, ChevronRight } from "lucide-react";
import { CategoryNode } from "./types";
import { MOCK_CATEGORY_TREE } from "./mockCategories";

interface CategoryTreeSelectorProps {
  selectedCategoryIds: string[];
  mainCategoryId: string;
  onToggleCategory: (categoryId: string) => void;
  onSetMainCategory: (categoryId: string) => void;
}

export const CategoryTreeSelector: React.FC<CategoryTreeSelectorProps> = ({
  selectedCategoryIds,
  mainCategoryId,
  onToggleCategory,
  onSetMainCategory,
}) => {
  // Map of expanded node IDs; default all level 0 expanded
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    "cat-dev-boards": true,
    "cat-arduino": true,
    "cat-sensors": true,
  });

  const toggleExpand = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Build a lookup map of all categories by ID to easily generate breadcrumbs
  const flatCategoryMap = React.useMemo(() => {
    const map = new Map<string, { node: CategoryNode; path: string[] }>();

    function traverse(nodes: CategoryNode[], parentPath: string[]) {
      for (const node of nodes) {
        const currentPath = [...parentPath, node.name];
        map.set(node.id, { node, path: currentPath });
        if (node.children) {
          traverse(node.children, currentPath);
        }
      }
    }

    traverse(MOCK_CATEGORY_TREE, []);
    return map;
  }, []);

  const renderCategoryNode = (node: CategoryNode) => {
    const isExpanded = !!expandedIds[node.id];
    const isChecked = selectedCategoryIds.includes(node.id);
    const hasChildren = node.children && node.children.length > 0;

    return (
      <div key={node.id} className="relative select-none">
        {/* Connector Line for Sub-nodes */}
        {node.level > 0 && (
          <div
            className="absolute -left-3.5 top-2.5 w-3 h-2 border-l border-b border-slate-300 pointer-events-none"
            aria-hidden="true"
          />
        )}

        <div
          className={`flex items-center justify-between py-1.5 px-2 rounded-[4px] hover:bg-gray-100/70 transition-colors cursor-pointer ${
            isChecked ? "bg-[#00CF83]/10" : ""
          }`}
          onClick={() => onToggleCategory(node.id)}
        >
          {/* Left item controls */}
          <div className="flex items-center gap-2 min-w-0">
            {/* 1. Circular Expand/Collapse Button (19x19) */}
            {hasChildren ? (
              <button
                type="button"
                onClick={(e) => toggleExpand(node.id, e)}
                className="w-[19px] h-[19px] rounded-full bg-[#55749C] text-white flex items-center justify-center text-[13px] font-bold shrink-0 hover:bg-[#435e80] cursor-pointer transition-colors shadow-2xs"
              >
                {isExpanded ? "−" : "+"}
              </button>
            ) : (
              <span className="w-[19px] h-[19px] shrink-0" />
            )}

            {/* 2. Square Checkbox (19x19) */}
            <div
              className={`w-[19px] h-[19px] rounded-[3px] border flex items-center justify-center shrink-0 transition-colors ${
                isChecked
                  ? "bg-[#00CF83] border-[#00CF83] text-white"
                  : "bg-[#F9FAFB] border-slate-200 hover:border-slate-300"
              }`}
            >
              {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
            </div>

            {/* 3. Category Name Text */}
            <span
              className={`text-xs truncate ${
                isChecked ? "font-semibold text-[#0C3B79]" : "font-normal text-[#4D4D4D]"
              }`}
            >
              {node.name}
            </span>
          </div>

          {/* 4. Right-aligned quick-action/reorder square (19x19) */}
          <div
            title="Reorder/Quick View"
            className="w-[19px] h-[19px] rounded-[3px] bg-[#F9FAFB] border border-slate-200 flex items-center justify-center shrink-0 text-[#9CA3AF] hover:text-[#4D4D4D] hover:border-slate-300"
          >
            <span className="text-[10px] leading-none font-bold">⋮⋮</span>
          </div>
        </div>

        {/* Children Render */}
        {hasChildren && isExpanded && (
          <div className="ml-5 pl-2 border-l border-dashed border-slate-200/60 space-y-0.5">
            {node.children!.map((child) => renderCategoryNode(child))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="bg-[#F1F4F7] rounded-[5px] p-5 mt-6 border border-[#E2E8F0]">
      <h3 className="text-sm font-bold text-[#4D4D4D] mb-4">Product Category *</h3>

      <div className="flex flex-col md:flex-row gap-5">
        {/* Left Column (Category Tree) */}
        <div className="w-full md:w-1/2 flex flex-col">
          <label className="text-xs font-semibold text-[#4D4D4D] mb-1.5 flex items-center justify-between">
            <span>Browse Categories *</span>
            <span className="text-[11px] font-normal text-[#9CA3AF]">
              {selectedCategoryIds.length} Selected
            </span>
          </label>
          <div className="h-[420px] bg-white border border-slate-200 rounded-[5px] p-3 overflow-y-auto space-y-1 custom-scrollbar shadow-2xs">
            {MOCK_CATEGORY_TREE.map((rootNode) => renderCategoryNode(rootNode))}
          </div>
        </div>

        {/* Right Column (Select Main) */}
        <div className="w-full md:w-1/2 flex flex-col">
          <label className="text-xs font-semibold text-[#4D4D4D] mb-1.5">Select Main *</label>
          <div className="h-[420px] bg-white border border-slate-200 rounded-[5px] p-4 flex flex-col justify-between overflow-y-auto shadow-2xs">
            {selectedCategoryIds.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 text-[#9CA3AF]">
                <FolderCheck className="w-12 h-12 stroke-[1.25] mb-2 text-[#9CA3AF]" />
                <p className="text-sm font-semibold text-[#4D4D4D] mb-1">No Category Selected</p>
                <p className="text-xs max-w-[240px]">
                  Select one or more categories from the tree on the left. The first chosen will be designated as the Primary Main category.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="p-3 bg-[#F1F4F7] rounded-[5px] border border-[#E2E8F0]">
                  <p className="text-[11px] text-[#9CA3AF] uppercase font-bold tracking-wider mb-1">
                    Primary Main Category
                  </p>
                  <p className="text-sm font-bold text-[#1877F2]">
                    {flatCategoryMap.get(mainCategoryId)?.node.name || "Select Below"}
                  </p>
                  <div className="flex items-center gap-1 text-[11px] text-[#4D4D4D] mt-1 flex-wrap">
                    {flatCategoryMap.get(mainCategoryId)?.path.map((segment, idx, arr) => (
                      <React.Fragment key={idx}>
                        <span>{segment}</span>
                        {idx < arr.length - 1 && <ChevronRight className="w-3 h-3 text-[#9CA3AF]" />}
                      </React.Fragment>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-semibold text-[#4D4D4D] mb-2">
                    Designate Main Category (Radio Select):
                  </p>
                  <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
                    {selectedCategoryIds.map((catId) => {
                      const item = flatCategoryMap.get(catId);
                      if (!item) return null;
                      const isMain = mainCategoryId === catId;

                      return (
                        <div
                          key={catId}
                          onClick={() => onSetMainCategory(catId)}
                          className={`p-2.5 rounded-[5px] border flex items-center justify-between cursor-pointer transition-all ${
                            isMain
                              ? "border-[#1877F2] bg-[#1877F2]/5 ring-1 ring-[#1877F2]/40"
                              : "border-[#E2E8F0] hover:border-[#1877F2]/50 bg-white"
                          }`}
                        >
                          <div className="min-w-0 pr-2">
                            <p className="text-xs font-semibold text-[#4D4D4D] truncate">
                              {item.node.name}
                            </p>
                            <p className="text-[10px] text-[#9CA3AF] truncate">
                              {item.path.join(" > ")}
                            </p>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            {isMain ? (
                              <span className="flex items-center gap-1 text-[11px] font-bold text-[#1877F2] bg-white px-2 py-0.5 rounded-full border border-[#1877F2]">
                                <Star className="w-3 h-3 fill-[#1877F2]" /> Main
                              </span>
                            ) : (
                              <button
                                type="button"
                                className="text-[11px] text-[#55749C] hover:text-[#1877F2] font-semibold"
                              >
                                Make Main
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            <div className="pt-3 border-t border-[#E2E8F0] text-[11px] text-[#9CA3AF]">
              Tip: The Main Category determines breadcrumbs and primary catalog placement on the storefront.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
