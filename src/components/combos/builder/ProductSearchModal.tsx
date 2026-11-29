"use client";

import React, { useState, useEffect, useMemo } from "react";
import { X, Search } from "lucide-react";
import { ComboBuilderItem, SearchCatalogProduct } from "./types";
import { MOCK_BUILDER_CATALOG } from "./mockCatalogWithVariants";
import { ProductSearchItemRow } from "./ProductSearchItemRow";

interface ProductSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddItems: (selectedItems: ComboBuilderItem[]) => void;
  initialCategory?: string;
  categories: string[];
  existingItemIds: string[];
}

export const ProductSearchModal: React.FC<ProductSearchModalProps> = ({
  isOpen,
  onClose,
  onAddItems,
  initialCategory = "ALL",
  categories,
  existingItemIds,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [selectedProductMap, setSelectedProductMap] = useState<
    Record<string, { product: SearchCatalogProduct; variantIds: string[] }>
  >({});
  const [apiProducts, setApiProducts] = useState<SearchCatalogProduct[] | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(searchQuery);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  useEffect(() => {
    let active = true;
    const fetchApi = async () => {
      try {
        const params = new URLSearchParams();
        if (debouncedQuery.trim()) params.set("q", debouncedQuery.trim());
        if (selectedCategory !== "ALL") params.set("categoryId", selectedCategory);
        const res = await fetch(`/api/admin/products/search?${params.toString()}`);
        const json = await res.json();
        if (active && json.success && Array.isArray(json.data) && json.data.length > 0) {
          setApiProducts(json.data);
          return;
        }
      } catch {
        // Fallback to local catalog
      }
      if (active) setApiProducts(null);
    };
    fetchApi();
    return () => { active = false; };
  }, [debouncedQuery, selectedCategory]);

  const filteredProducts = useMemo(() => {
    if (apiProducts) return apiProducts;
    let list = [...MOCK_BUILDER_CATALOG];
    if (selectedCategory !== "ALL") {
      list = list.filter((p) => p.category === selectedCategory);
    }
    if (debouncedQuery.trim()) {
      const q = debouncedQuery.toLowerCase().trim();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.code.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }
    return list;
  }, [selectedCategory, debouncedQuery, apiProducts]);

  if (!isOpen) return null;

  const handleToggleProduct = (product: SearchCatalogProduct) => {
    setSelectedProductMap((prev) => {
      const copy = { ...prev };
      if (copy[product.id]) {
        delete copy[product.id];
      } else {
        copy[product.id] = {
          product,
          variantIds: product.variants?.map((v) => v.id) || [],
        };
      }
      return copy;
    });
  };

  const handleToggleVariant = (
    product: SearchCatalogProduct,
    variantId: string
  ) => {
    setSelectedProductMap((prev) => {
      const copy = { ...prev };
      const current = copy[product.id];
      if (!current) {
        copy[product.id] = { product, variantIds: [variantId] };
      } else {
        const hasVariant = current.variantIds.includes(variantId);
        const nextIds = hasVariant
          ? current.variantIds.filter((id) => id !== variantId)
          : [...current.variantIds, variantId];

        if (nextIds.length === 0) {
          delete copy[product.id];
        } else {
          copy[product.id] = { product, variantIds: nextIds };
        }
      }
      return copy;
    });
  };

  const selectedCount = Object.keys(selectedProductMap).length;

  const handleDone = () => {
    const builderItems: ComboBuilderItem[] = [];

    Object.values(selectedProductMap).forEach(({ product, variantIds }) => {
      if (!product.isVariable || !product.variants) {
        builderItems.push({
          id: `item-${product.id}-${Date.now()}`,
          productId: product.id,
          code: product.code,
          title: product.title,
          sku: product.sku,
          category: product.category,
          thumbnailUrl: product.thumbnailUrl,
          originalPrice: product.basePrice,
          effectiveUnitPrice: product.basePrice,
          quantity: 1,
          stock: product.stock,
          isActive: true,
          isVariable: false,
        });
      } else {
        const chosenVariants = product.variants.filter((v) =>
          variantIds.includes(v.id)
        );

        if (chosenVariants.length > 0) {
          builderItems.push({
            id: `item-${product.id}-${Date.now()}`,
            productId: product.id,
            code: product.code,
            title: product.title,
            sku: product.sku,
            category: product.category,
            thumbnailUrl: product.thumbnailUrl,
            originalPrice: chosenVariants[0].price,
            effectiveUnitPrice: chosenVariants[0].price,
            quantity: 1,
            stock: product.stock,
            isActive: true,
            isVariable: true,
            isExpanded: true,
            variants: chosenVariants.map((v) => ({
              id: v.id,
              code: v.code,
              title: v.title,
              attributes: v.attributes || {},
              category: product.category,
              sku: v.sku,
              originalPrice: v.price,
              effectiveUnitPrice: v.price,
              quantity: 1,
              stock: v.stock,
              isActive: true,
              thumbnailUrl: v.thumbnailUrl,
            })),
          });
        }
      }
    });

    onAddItems(builderItems);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5">
      <div className="w-full max-w-[800px] bg-white rounded-[6px] shadow-2xl border border-gray-300 flex flex-col max-h-[88vh] overflow-hidden">
        <div className="bg-[#F9FAFB] border-b border-gray-200 px-5 py-3.5 flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-[#1E293B]">
              Add Products to Combo
            </h3>
            <p className="text-xs text-[#64748B]">
              Search and select single or variable products to bundle into the package.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-7 h-7 rounded-full bg-gray-100 hover:bg-gray-200 text-[#4D4D4D] flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 border-b border-gray-200 bg-white grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="sm:col-span-2 relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by title, SKU, or code..."
              className="w-full h-10 pl-3.5 pr-9 rounded-[4px] border border-gray-300 bg-[#F9FAFB] text-xs text-[#1E293B] focus:outline-none focus:border-[#1877F2] focus:bg-white"
            />
            <Search className="w-4 h-4 text-gray-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          <div>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full h-10 px-3 rounded-[4px] border border-gray-300 bg-[#F9FAFB] text-xs font-semibold text-[#4D4D4D] focus:outline-none focus:border-[#1877F2]"
            >
              <option value="ALL">All Categories</option>
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="p-4 overflow-y-auto flex-1 space-y-3">
          {filteredProducts.length === 0 ? (
            <div className="py-12 text-center text-xs text-gray-400">
              No products found matching your search.
            </div>
          ) : (
            filteredProducts.map((p) => {
              const isAlreadyInCombo = existingItemIds.includes(p.id);
              const isSelected = Boolean(selectedProductMap[p.id]);
              const selectedVarIds = selectedProductMap[p.id]?.variantIds || [];

              return (
                <ProductSearchItemRow
                  key={p.id}
                  product={p}
                  isAlreadyInCombo={isAlreadyInCombo}
                  isSelected={isSelected}
                  selectedVarIds={selectedVarIds}
                  onToggleProduct={handleToggleProduct}
                  onToggleVariant={handleToggleVariant}
                />
              );
            })
          )}
        </div>

        <div className="bg-[#F9FAFB] border-t border-gray-200 p-4 flex items-center justify-between">
          <span className="text-xs text-[#64748B] font-medium">
            {selectedCount} product{selectedCount === 1 ? "" : "s"} selected
          </span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="h-9 px-4 rounded-[4px] border border-gray-300 text-xs font-semibold text-[#4D4D4D] hover:bg-gray-100 cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleDone}
              disabled={selectedCount === 0}
              className={`h-9 px-5 rounded-[4px] text-xs font-bold transition-colors cursor-pointer ${
                selectedCount > 0
                  ? "bg-[#1877F2] hover:bg-[#166FE5] text-white"
                  : "bg-gray-200 text-gray-400 cursor-not-allowed"
              }`}
            >
              Done / Add Selected ({selectedCount})
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
