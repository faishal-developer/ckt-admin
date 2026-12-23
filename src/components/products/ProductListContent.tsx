"use client";

import React, { useState, useMemo, useRef } from "react";
import { ProductItem, ProductFilterTab, ProductSortOption } from "./types";
import { INITIAL_PRODUCTS, INITIAL_PRODUCT_KPIS } from "./mockData";
import { ProductStatusCards } from "./ProductStatusCards";
import { ProductFilterBar } from "./ProductFilterBar";
import { ProductTableHeader } from "./ProductTableHeader";
import { ProductRowCard } from "./ProductRowCard";
import { ProductPagination } from "./ProductPagination";
import { ProductBulkActionBar } from "./ProductBulkActionBar";
import { QuickPriceEditPopover } from "./QuickPriceEditPopover";
import { PackageX, CheckCircle2 } from "lucide-react";

export const ProductListContent: React.FC = () => {
  const [products, setProducts] = useState<ProductItem[]>(INITIAL_PRODUCTS);
  const [activeTab, setActiveTab] = useState<ProductFilterTab>("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All Categories");
  const [selectedSort, setSelectedSort] = useState<ProductSortOption>("recently_added");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [pageSize, setPageSize] = useState<number>(10);
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [editingProduct, setEditingProduct] = useState<ProductItem | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const tableTopRef = useRef<HTMLDivElement>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 2500);
  };

  // 1. KPI Counts
  const kpiCounts = useMemo(() => {
    const all = products.length;
    const active = products.filter((p) => p.status === "ACTIVE").length;
    const inactive = products.filter((p) => p.status === "INACTIVE").length;
    const draft = products.filter((p) => p.status === "DRAFT").length;
    const deleted = products.filter((p) => p.status === "DELETED").length;
    return {
      all: INITIAL_PRODUCT_KPIS.all || all,
      active: INITIAL_PRODUCT_KPIS.active || active,
      inactive: INITIAL_PRODUCT_KPIS.inactive || inactive,
      draft: INITIAL_PRODUCT_KPIS.draft || draft,
      deleted: INITIAL_PRODUCT_KPIS.deleted || deleted,
    };
  }, [products]);

  // 2. Filter & Sort Logic
  const filteredAndSortedProducts = useMemo(() => {
    let result = [...products];

    // Filter by Tab
    if (activeTab === "ACTIVE") result = result.filter((p) => p.status === "ACTIVE");
    else if (activeTab === "INACTIVE") result = result.filter((p) => p.status === "INACTIVE");
    else if (activeTab === "DRAFT") result = result.filter((p) => p.status === "DRAFT");
    else if (activeTab === "DELETE") result = result.filter((p) => p.status === "DELETED");
    else if (activeTab === "VIEW_STOCK") result = result.filter((p) => p.stock <= 10);

    // Filter by Search Query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q) ||
          p.pId.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }

    // Filter by Category
    if (selectedCategory !== "All Categories") {
      result = result.filter(
        (p) => p.category === selectedCategory || p.parentCategory === selectedCategory
      );
    }

    // Sort Order
    result.sort((a, b) => {
      switch (selectedSort) {
        case "recently_added":
          return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        case "oldest":
          return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
        case "price_asc":
          return a.sellingPrice - b.sellingPrice;
        case "price_desc":
          return b.sellingPrice - a.sellingPrice;
        case "stock_asc":
          return a.stock - b.stock;
        case "best_selling":
          return b.totalSold - a.totalSold;
        default:
          return 0;
      }
    });

    return result;
  }, [products, activeTab, searchQuery, selectedCategory, selectedSort]);

  // 3. Pagination Slicing
  const totalRecords = filteredAndSortedProducts.length;
  const totalPages = Math.ceil(totalRecords / pageSize);
  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredAndSortedProducts.slice(start, start + pageSize);
  }, [filteredAndSortedProducts, currentPage, pageSize]);

  // 4. Selection Handlers
  const isAllSelected =
    paginatedProducts.length > 0 &&
    paginatedProducts.every((p) => selectedIds.has(p.id));
  const isIndeterminate =
    paginatedProducts.some((p) => selectedIds.has(p.id)) && !isAllSelected;

  const handleToggleSelectAll = () => {
    const newSelected = new Set(selectedIds);
    if (isAllSelected) {
      paginatedProducts.forEach((p) => newSelected.delete(p.id));
    } else {
      paginatedProducts.forEach((p) => newSelected.add(p.id));
    }
    setSelectedIds(newSelected);
  };

  const handleToggleSelect = (id: string) => {
    const newSelected = new Set(selectedIds);
    if (newSelected.has(id)) newSelected.delete(id);
    else newSelected.add(id);
    setSelectedIds(newSelected);
  };

  // 5. Product Modification Handlers
  const handleToggleStatus = (id: string) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, status: p.status === "ACTIVE" ? "INACTIVE" : "ACTIVE" }
          : p
      )
    );
    showToast("Product status updated");
  };

  const handleSavePrice = (productId: string, regularPrice: number, sellingPrice: number) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === productId
          ? {
              ...p,
              regularPrice,
              sellingPrice,
              marginTk: Math.max(10, Math.round(p.marginTk * (sellingPrice / (p.sellingPrice || 1)))),
            }
          : p
      )
    );
    showToast("Price updated successfully");
  };

  const handleDeleteProduct = (id: string) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, status: "DELETED" } : p))
    );
    const newSelected = new Set(selectedIds);
    newSelected.delete(id);
    setSelectedIds(newSelected);
    showToast("Product marked as deleted");
  };

  const handleBulkStatusChange = (status: "ACTIVE" | "INACTIVE") => {
    setProducts((prev) =>
      prev.map((p) => (selectedIds.has(p.id) ? { ...p, status } : p))
    );
    showToast(`${selectedIds.size} products updated`);
    setSelectedIds(new Set());
  };

  const handleBulkDelete = () => {
    setProducts((prev) =>
      prev.map((p) => (selectedIds.has(p.id) ? { ...p, status: "DELETED" } : p))
    );
    showToast(`${selectedIds.size} products marked as deleted`);
    setSelectedIds(new Set());
  };

  const exportToCSV = (items: ProductItem[]) => {
    const headers = "ID,SKU,Title,Category,RegularPrice,SellingPrice,Stock,TotalSold,Status\n";
    const rows = items
      .map(
        (p) =>
          `"${p.pId}","${p.sku}","${p.title.replace(/"/g, '""')}","${p.category}",${p.regularPrice},${p.sellingPrice},${p.stock},${p.totalSold},"${p.status}"`
      )
      .join("\n");
    const blob = new Blob([headers + rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `products-export-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("CSV exported successfully");
  };

  const handleShareProduct = (p: ProductItem) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(`https://ckt.com/products/${p.id}`);
      showToast(`Link for ${p.pId} copied to clipboard`);
    }
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    tableTopRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="w-full mx-auto space-y-4 px-2 sm:px-4 py-4">
      {/* 1. TOP CONTROL PANEL & HEADER */}
      <ProductStatusCards
        activeTab={activeTab}
        onSelectTab={(tab) => {
          setActiveTab(tab);
          setCurrentPage(1);
        }}
        kpiCounts={kpiCounts}
      >
        <ProductFilterBar
          searchQuery={searchQuery}
          onSearchChange={(q) => {
            setSearchQuery(q);
            setCurrentPage(1);
          }}
          selectedCategory={selectedCategory}
          onCategoryChange={(cat) => {
            setSelectedCategory(cat);
            setCurrentPage(1);
          }}
          selectedSort={selectedSort}
          onSortChange={(sort) => {
            setSelectedSort(sort);
            setCurrentPage(1);
          }}
          onExportClick={() => exportToCSV(filteredAndSortedProducts)}
        />
      </ProductStatusCards>

      {/* 2. TABLE / CARDS CONTAINER */}
      <div ref={tableTopRef} className="w-full overflow-x-auto no-scrollbar pt-2">
        <div className="min-w-[1340px] space-y-0 divide-y divide-slate-200">
          <ProductTableHeader
            isAllSelected={isAllSelected}
            isIndeterminate={isIndeterminate}
            onToggleSelectAll={handleToggleSelectAll}
          />

          {paginatedProducts.length > 0 ? (
            paginatedProducts.map((product) => (
              <ProductRowCard
                key={product.id}
                product={product}
                isSelected={selectedIds.has(product.id)}
                onToggleSelect={handleToggleSelect}
                onToggleStatus={handleToggleStatus}
                onQuickEdit={(p) => setEditingProduct(p)}
                onDelete={handleDeleteProduct}
                onShare={handleShareProduct}
              />
            ))
          ) : (
            <div className="w-full h-64 bg-white border border-slate-200 rounded-[4px] flex flex-col items-center justify-center text-center p-6 space-y-2">
              <PackageX className="w-10 h-10 text-gray-300" />
              <h4 className="text-sm font-bold text-[#1E293B]">No products found</h4>
              <p className="text-xs text-[#64748B] max-w-sm">
                No products match the selected status, category, or search query.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* 3. PAGINATION FOOTER */}
      <ProductPagination
        currentPage={currentPage}
        totalPages={totalPages}
        pageSize={pageSize}
        totalRecords={totalRecords}
        onPageChange={handlePageChange}
        onPageSizeChange={(size) => {
          setPageSize(size);
          setCurrentPage(1);
        }}
      />

      {/* 4. FLOATING BULK ACTION BAR */}
      <ProductBulkActionBar
        selectedCount={selectedIds.size}
        onActivateSelected={() => handleBulkStatusChange("ACTIVE")}
        onDeactivateSelected={() => handleBulkStatusChange("INACTIVE")}
        onDeleteSelected={handleBulkDelete}
        onExportSelected={() =>
          exportToCSV(products.filter((p) => selectedIds.has(p.id)))
        }
        onDeselectAll={() => setSelectedIds(new Set())}
      />

      {/* 5. QUICK PRICE EDIT MODAL */}
      <QuickPriceEditPopover
        product={editingProduct}
        isOpen={!!editingProduct}
        onClose={() => setEditingProduct(null)}
        onSave={handleSavePrice}
      />

      {/* 6. TOAST NOTIFICATION */}
      {toastMessage && (
        <div className="fixed top-6 right-6 z-50 bg-[#1E293B] text-white px-4 py-2.5 rounded-lg shadow-xl text-xs font-semibold flex items-center gap-2 border border-slate-700 animate-in fade-in slide-in-from-top-2">
          <CheckCircle2 className="w-4 h-4 text-[#25D366]" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
};
