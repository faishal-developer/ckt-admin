"use client";

import React, { useState, useMemo } from "react";
import {
  BundleDiscountType,
  ComboCategory,
  ComboFilterTab,
  ComboPackage,
  ComboSortOption,
} from "./types";
import { INITIAL_COMBOS, INITIAL_COMBO_CATEGORIES } from "./mockCombos";
import { computeComboPricing } from "./comboEngine";
import { ComboTopHeader } from "./ComboTopHeader";
import { ComboFilterBar } from "./ComboFilterBar";
import { ComboTableHeader } from "./ComboTableHeader";
import { ComboRowCard } from "./ComboRowCard";
import { ComboPagination } from "./ComboPagination";
import { QuickComboEditModal } from "./QuickComboEditModal";
import { ComboCategoryModal } from "./ComboCategoryModal";

export const ComboListContent: React.FC = () => {
  // Master states
  const [combos, setCombos] = useState<ComboPackage[]>(INITIAL_COMBOS);
  const [categories, setCategories] = useState<ComboCategory[]>(
    INITIAL_COMBO_CATEGORIES
  );

  // Filter & Search states
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategoryId, setSelectedCategoryId] = useState("ALL");
  const [sortBy, setSortBy] = useState<ComboSortOption>("newest");
  const [activeTab, setActiveTab] = useState<ComboFilterTab>("ALL");

  // Selection state
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  // Modal states
  const [quickEditCombo, setQuickEditCombo] = useState<ComboPackage | null>(null);
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);

  // Tab counts calculation
  const tabCounts = useMemo(() => {
    const counts: Record<ComboFilterTab, number> = {
      ALL: combos.length,
      ACTIVE: 0,
      IN_ACTIVE: 0,
      DRAFT: 0,
      DELETED: 0,
    };
    combos.forEach((c) => {
      if (counts[c.status] !== undefined) {
        counts[c.status] += 1;
      }
    });
    return counts;
  }, [combos]);

  // Filtered & Sorted combos
  const processedCombos = useMemo(() => {
    let result = [...combos];

    // Status tab filter
    if (activeTab !== "ALL") {
      result = result.filter((c) => c.status === activeTab);
    }

    // Category filter
    if (selectedCategoryId !== "ALL") {
      result = result.filter((c) => c.categoryId === selectedCategoryId);
    }

    // Search query filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter(
        (c) =>
          c.title.toLowerCase().includes(q) ||
          c.cId.toLowerCase().includes(q) ||
          c.sku.toLowerCase().includes(q) ||
          c.category.toLowerCase().includes(q) ||
          c.items.some((it) => it.title.toLowerCase().includes(q))
      );
    }

    // Sort order
    result.sort((a, b) => {
      switch (sortBy) {
        case "newest":
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        case "oldest":
          return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        case "price_desc":
          return b.finalPrice - a.finalPrice;
        case "price_asc":
          return a.finalPrice - b.finalPrice;
        case "stock_desc":
          return b.effectiveStock - a.effectiveStock;
        case "stock_asc":
          return a.effectiveStock - b.effectiveStock;
        case "most_ordered":
          return b.metrics.orders - a.metrics.orders;
        default:
          return 0;
      }
    });

    return result;
  }, [combos, activeTab, selectedCategoryId, searchQuery, sortBy]);

  // Paginated combos
  const totalRecords = processedCombos.length;
  const totalPages = Math.max(1, Math.ceil(totalRecords / pageSize));
  const currentCombos = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return processedCombos.slice(start, start + pageSize);
  }, [processedCombos, currentPage, pageSize]);

  // Checkbox handlers
  const handleToggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleToggleSelectAll = () => {
    const currentPageIds = currentCombos.map((c) => c.id);
    const allSelectedOnPage =
      currentPageIds.length > 0 &&
      currentPageIds.every((id) => selectedIds.includes(id));

    if (allSelectedOnPage) {
      setSelectedIds((prev) => prev.filter((id) => !currentPageIds.includes(id)));
    } else {
      setSelectedIds((prev) => Array.from(new Set([...prev, ...currentPageIds])));
    }
  };

  // Status toggle handler
  const handleToggleStatus = (id: string) => {
    setCombos((prev) =>
      prev.map((c) => {
        if (c.id === id) {
          const nextStatus = c.status === "ACTIVE" ? "IN_ACTIVE" : "ACTIVE";
          return { ...c, status: nextStatus, updatedAt: new Date().toISOString() };
        }
        return c;
      })
    );
  };

  // Delete combo handler
  const handleDeleteCombo = (id: string) => {
    setCombos((prev) =>
      prev.map((c) =>
        c.id === id
          ? { ...c, status: "DELETED", updatedAt: new Date().toISOString() }
          : c
      )
    );
  };

  // Quick edit save handler
  const handleSaveQuickEdit = (
    comboId: string,
    discountType: BundleDiscountType,
    discountValue: number,
    manualStockCap: number | null
  ) => {
    setCombos((prev) =>
      prev.map((c) => {
        if (c.id === comboId) {
          const financials = computeComboPricing(
            c.items,
            discountType,
            discountValue,
            manualStockCap
          );
          return {
            ...c,
            bundleDiscountType: financials.bundleDiscountType,
            bundleDiscountValue: financials.bundleDiscountValue,
            bundleDiscountAmount: financials.bundleDiscountAmount,
            finalPrice: financials.finalPrice,
            availableStock: financials.availableStock,
            manualStockCap,
            effectiveStock: financials.effectiveStock,
            updatedAt: new Date().toISOString(),
          };
        }
        return c;
      })
    );
  };

  // Category CRUD handlers
  const handleAddCategory = (name: string, description: string) => {
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    const newCat: ComboCategory = {
      id: `cat-${Date.now()}`,
      name,
      slug,
      description,
      comboCount: 0,
    };
    setCategories((prev) => [...prev, newCat]);
  };

  const handleEditCategory = (id: string, name: string, description: string) => {
    setCategories((prev) =>
      prev.map((cat) =>
        cat.id === id ? { ...cat, name, description } : cat
      )
    );
  };

  const handleDeleteCategory = (id: string) => {
    setCategories((prev) => prev.filter((cat) => cat.id !== id));
    if (selectedCategoryId === id) {
      setSelectedCategoryId("ALL");
    }
  };

  const isAllCurrentPageSelected =
    currentCombos.length > 0 &&
    currentCombos.every((c) => selectedIds.includes(c.id));

  return (
    <div className="w-full max-w-[1340px] mx-auto flex flex-col gap-4 pb-12">
      {/* 1. Top Header Bar */}
      <ComboTopHeader
        onOpenCategoryModal={() => setIsCategoryModalOpen(true)}
        totalCombos={combos.length}
      />

      {/* 2. Filter & Status Bar */}
      <ComboFilterBar
        searchQuery={searchQuery}
        onSearchChange={(q) => {
          setSearchQuery(q);
          setCurrentPage(1);
        }}
        categories={categories}
        selectedCategoryId={selectedCategoryId}
        onCategoryChange={(catId) => {
          setSelectedCategoryId(catId);
          setCurrentPage(1);
        }}
        sortBy={sortBy}
        onSortChange={setSortBy}
        activeTab={activeTab}
        onTabChange={(tab) => {
          setActiveTab(tab);
          setCurrentPage(1);
        }}
        tabCounts={tabCounts}
      />

      {/* 3. Table Column Header Bar */}
      <ComboTableHeader
        isAllSelected={isAllCurrentPageSelected}
        onToggleSelectAll={handleToggleSelectAll}
        selectedCount={selectedIds.length}
        totalOnPage={currentCombos.length}
      />

      {/* 4. Combo Package Row Cards List */}
      <div className="flex flex-col gap-3">
        {currentCombos.length === 0 ? (
          <div className="bg-white border border-[#E2E8F0] rounded-[6px] p-12 text-center shadow-2xs">
            <p className="text-sm font-semibold text-[#1E293B]">No Combo Packages Found</p>
            <p className="text-xs text-[#64748B] mt-1">
              Try adjusting your search query, status tab, or category filter.
            </p>
          </div>
        ) : (
          currentCombos.map((combo) => (
            <ComboRowCard
              key={combo.id}
              combo={combo}
              isSelected={selectedIds.includes(combo.id)}
              onToggleSelect={handleToggleSelect}
              onToggleStatus={handleToggleStatus}
              onOpenQuickEdit={(c) => setQuickEditCombo(c)}
              onDelete={handleDeleteCombo}
            />
          ))
        )}
      </div>

      {/* 5. Bottom Pagination Bar */}
      <ComboPagination
        currentPage={currentPage}
        totalPages={totalPages}
        pageSize={pageSize}
        totalRecords={totalRecords}
        onPageChange={setCurrentPage}
        onPageSizeChange={(newSize) => {
          setPageSize(newSize);
          setCurrentPage(1);
        }}
      />

      {/* Quick Edit Modal */}
      {quickEditCombo && (
        <QuickComboEditModal
          key={quickEditCombo.id}
          combo={quickEditCombo}
          isOpen={Boolean(quickEditCombo)}
          onClose={() => setQuickEditCombo(null)}
          onSave={handleSaveQuickEdit}
        />
      )}

      {/* Category CRUD Modal */}
      <ComboCategoryModal
        isOpen={isCategoryModalOpen}
        onClose={() => setIsCategoryModalOpen(false)}
        categories={categories}
        onAddCategory={handleAddCategory}
        onEditCategory={handleEditCategory}
        onDeleteCategory={handleDeleteCategory}
      />
    </div>
  );
};
