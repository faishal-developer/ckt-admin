'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { BrandFilterBar } from './BrandFilterBar';
import { BrandTableHeader } from './BrandTableHeader';
import { BrandTableRow } from './BrandTableRow';
import { BrandPagination } from './BrandPagination';
import { BrandFormModal } from './BrandFormModal';
import { BrandDetailModal } from './BrandDetailModal';
import { BrandDeleteModal } from './BrandDeleteModal';
import {
  BrandItem,
  BrandStatusFilter,
  BrandSortOption,
  BrandPaginationMeta,
} from './types';
import { INITIAL_MOCK_BRANDS } from './mockBrands';

export const BrandListContent: React.FC = () => {
  const [brands, setBrands] = useState<BrandItem[]>(INITIAL_MOCK_BRANDS);
  const [paginationMeta, setPaginationMeta] = useState<BrandPaginationMeta>({
    total: INITIAL_MOCK_BRANDS.length,
    page: 1,
    limit: 10,
    totalPages: 1,
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategoryId, setSelectedCategoryId] = useState('');
  const [sortBy, setSortBy] = useState<BrandSortOption>('newest');
  const [statusFilter, setStatusFilter] = useState<BrandStatusFilter>('all');
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  // Modal states
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [brandToEdit, setBrandToEdit] = useState<BrandItem | null>(null);
  const [brandToView, setBrandToView] = useState<BrandItem | null>(null);
  const [brandToDelete, setBrandToDelete] = useState<BrandItem | null>(null);
  const [refreshToken, setRefreshToken] = useState(0);

  const refreshBrands = useCallback(() => {
    setRefreshToken((prev) => prev + 1);
  }, []);

  useEffect(() => {
    let isMounted = true;
    async function loadBrands() {
      try {
        const params = new URLSearchParams();
        params.set('page', String(paginationMeta.page));
        params.set('limit', String(paginationMeta.limit));
        if (searchQuery.trim()) params.set('search', searchQuery.trim());
        if (selectedCategoryId) params.set('categoryId', selectedCategoryId);
        if (statusFilter !== 'all') params.set('status', statusFilter);
        if (sortBy) params.set('sortBy', sortBy);

        const res = await fetch(`/api/admin/brands?${params.toString()}`);
        if (res.ok) {
          const json = await res.json();
          if (isMounted && json.data) {
            setBrands(json.data);
            setPaginationMeta(json.meta);
          }
        }
      } catch (err) {
        console.warn('Failed to fetch brands:', err);
      }
    }

    loadBrands();
    return () => {
      isMounted = false;
    };
  }, [paginationMeta.page, paginationMeta.limit, searchQuery, selectedCategoryId, statusFilter, sortBy, refreshToken]);

  // Search input handler with pagination reset
  const handleSearchChange = (q: string) => {
    setSearchQuery(q);
    setPaginationMeta((prev) => ({ ...prev, page: 1 }));
  };

  const handleCategoryChange = (catId: string) => {
    setSelectedCategoryId(catId);
    setPaginationMeta((prev) => ({ ...prev, page: 1 }));
  };

  const handleSortChange = (sort: BrandSortOption) => {
    setSortBy(sort);
    setPaginationMeta((prev) => ({ ...prev, page: 1 }));
  };

  const handleStatusFilterChange = (status: BrandStatusFilter) => {
    setStatusFilter(status);
    setPaginationMeta((prev) => ({ ...prev, page: 1 }));
  };

  // Selection handlers
  const handleToggleSelect = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleToggleSelectAll = () => {
    if (selectedIds.size === brands.length && brands.length > 0) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(brands.map((b) => b.id)));
    }
  };

  // Inline status toggle with optimistic update
  const handleToggleStatus = async (id: string) => {
    const prevBrands = [...brands];
    setBrands((current) =>
      current.map((b) => (b.id === id ? { ...b, isActive: !b.isActive } : b))
    );

    try {
      const res = await fetch(`/api/admin/brands/${id}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ field: 'isActive' }),
      });
      if (!res.ok) {
        setBrands(prevBrands);
      }
    } catch {
      setBrands(prevBrands);
    }
  };

  // Delete confirm handler
  const handleDeleteConfirm = async (id: string) => {
    const res = await fetch(`/api/admin/brands/${id}`, { method: 'DELETE' });
    if (res.ok) {
      setBrands((prev) => prev.filter((b) => b.id !== id));
      setSelectedIds((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
      refreshBrands();
    }
  };

  // Export CSV handler
  const handleExport = () => {
    const params = new URLSearchParams();
    if (searchQuery.trim()) params.set('search', searchQuery.trim());
    if (selectedCategoryId) params.set('categoryId', selectedCategoryId);
    if (statusFilter !== 'all') params.set('status', statusFilter);
    if (sortBy) params.set('sortBy', sortBy);

    window.open(`/api/admin/brands/export?${params.toString()}`, '_blank');
  };

  const handleOpenAddModal = () => {
    setBrandToEdit(null);
    setIsFormModalOpen(true);
  };

  const handleOpenEditModal = (brand: BrandItem) => {
    setBrandToEdit(brand);
    setIsFormModalOpen(true);
  };

  return (
    <div className="w-full max-w-[1340px] mx-auto space-y-6 pb-12">
      {/* 1. Top Filter & Status Card */}
      <BrandFilterBar
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        selectedCategoryId={selectedCategoryId}
        onCategoryChange={handleCategoryChange}
        sortBy={sortBy}
        onSortChange={handleSortChange}
        statusFilter={statusFilter}
        onStatusFilterChange={handleStatusFilterChange}
        onOpenAddModal={handleOpenAddModal}
        onExport={handleExport}
      />

      {/* 2. Bulk Action Alert (when rows selected) */}
      {selectedIds.size > 0 && (
        <div className="bg-[#DBE5FF]/40 border border-[#1877F2]/40 rounded-[5px] px-5 py-2.5 flex items-center justify-between text-xs text-[#1877F2] font-semibold animate-in fade-in duration-150">
          <span>{selectedIds.size} Brand{selectedIds.size > 1 ? 's' : ''} Selected</span>
          <button
            type="button"
            onClick={() => setSelectedIds(new Set())}
            className="text-xs text-[#FF3300] hover:underline font-bold cursor-pointer"
          >
            Clear Selection
          </button>
        </div>
      )}

      {/* 3. Brand Data Table */}
      <div className="w-full overflow-x-auto pb-2">
        <div className="min-w-[1040px]">
          <BrandTableHeader
            isAllSelected={selectedIds.size === brands.length && brands.length > 0}
            onToggleSelectAll={handleToggleSelectAll}
          />

          {brands.length === 0 ? (
            <div className="w-full min-h-[160px] bg-white border border-[#E2E8F0] rounded-[5px] mt-[10px] flex flex-col items-center justify-center text-gray-500 gap-2">
              <p className="text-sm font-semibold">No brands found.</p>
              <p className="text-xs text-gray-400">Try adjusting your search or status filter.</p>
            </div>
          ) : (
            brands.map((brand, index) => (
              <BrandTableRow
                key={brand.id}
                brand={brand}
                serialNumber={(paginationMeta.page - 1) * paginationMeta.limit + index + 1}
                isSelected={selectedIds.has(brand.id)}
                onToggleSelect={handleToggleSelect}
                onToggleStatus={handleToggleStatus}
                onView={setBrandToView}
                onEdit={handleOpenEditModal}
                onDelete={setBrandToDelete}
              />
            ))
          )}
        </div>
      </div>

      {/* 4. Pagination Controls */}
      <BrandPagination
        currentPage={paginationMeta.page}
        totalPages={paginationMeta.totalPages}
        totalRecords={paginationMeta.total}
        pageSize={paginationMeta.limit}
        onPageChange={(page) => setPaginationMeta((prev) => ({ ...prev, page }))}
        onPageSizeChange={(limit) => setPaginationMeta((prev) => ({ ...prev, limit, page: 1 }))}
      />

      {/* 5. Add / Edit Brand Modal */}
      <BrandFormModal
        isOpen={isFormModalOpen}
        brandToEdit={brandToEdit}
        onClose={() => setIsFormModalOpen(false)}
        onSuccess={() => refreshBrands()}
      />

      {/* 6. View Brand Detail Modal */}
      <BrandDetailModal
        brand={brandToView}
        onClose={() => setBrandToView(null)}
        onEdit={handleOpenEditModal}
      />

      {/* 7. Delete Brand Confirmation Modal */}
      <BrandDeleteModal
        brand={brandToDelete}
        onClose={() => setBrandToDelete(null)}
        onConfirm={handleDeleteConfirm}
      />
    </div>
  );
};
