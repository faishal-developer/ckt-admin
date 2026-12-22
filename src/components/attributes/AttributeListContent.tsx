'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { AttributeFilterBar } from './AttributeFilterBar';
import { AttributeTableHeader } from './AttributeTableHeader';
import { AttributeTableRow } from './AttributeTableRow';
import { AttributePagination } from './AttributePagination';
import { AttributeFormModal } from './AttributeFormModal';
import { AttributeDetailModal } from './AttributeDetailModal';
import { AttributeDeleteModal } from './AttributeDeleteModal';
import {
  AttributeItem,
  AttributeStatusFilter,
  AttributeSortOption,
  AttributePaginationMeta,
} from './types';
import { INITIAL_MOCK_ATTRIBUTES } from './mockAttributes';
import { AttributeAdminService } from '@/services/attributeAdminService';
import { downloadCsvFile } from '@/lib/downloadCsv';

export const AttributeListContent: React.FC = () => {
  const [attributes, setAttributes] = useState<AttributeItem[]>(INITIAL_MOCK_ATTRIBUTES);
  const [paginationMeta, setPaginationMeta] = useState<AttributePaginationMeta>({
    total: INITIAL_MOCK_ATTRIBUTES.length,
    page: 1,
    limit: 10,
    totalPages: 1,
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategoryId, setSelectedCategoryId] = useState('');
  const [sortBy, setSortBy] = useState<AttributeSortOption>('newest');
  const [statusFilter, setStatusFilter] = useState<AttributeStatusFilter>('all');
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  // Modal states
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [attributeToEdit, setAttributeToEdit] = useState<AttributeItem | null>(null);
  const [attributeToView, setAttributeToView] = useState<AttributeItem | null>(null);
  const [attributeToDelete, setAttributeToDelete] = useState<AttributeItem | null>(null);
  const [refreshToken, setRefreshToken] = useState(0);

  const refreshAttributes = useCallback(() => {
    setRefreshToken((prev) => prev + 1);
  }, []);

  useEffect(() => {
    const result = AttributeAdminService.getAttributes({
      page: paginationMeta.page,
      limit: paginationMeta.limit,
      search: searchQuery.trim() || undefined,
      categoryId: selectedCategoryId || undefined,
      status: statusFilter,
      sortBy,
    });
    setAttributes(result.data);
    setPaginationMeta(result.meta);
  }, [
    paginationMeta.page,
    paginationMeta.limit,
    searchQuery,
    selectedCategoryId,
    statusFilter,
    sortBy,
    refreshToken,
  ]);

  // Search input handler with pagination reset
  const handleSearchChange = (q: string) => {
    setSearchQuery(q);
    setPaginationMeta((prev) => ({ ...prev, page: 1 }));
  };

  const handleCategoryChange = (catId: string) => {
    setSelectedCategoryId(catId);
    setPaginationMeta((prev) => ({ ...prev, page: 1 }));
  };

  const handleSortChange = (sort: AttributeSortOption) => {
    setSortBy(sort);
    setPaginationMeta((prev) => ({ ...prev, page: 1 }));
  };

  const handleStatusFilterChange = (status: AttributeStatusFilter) => {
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
    if (selectedIds.size === attributes.length && attributes.length > 0) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(attributes.map((a) => a.id)));
    }
  };

  // Inline status toggle with optimistic update
  const handleToggleStatus = async (id: string) => {
    const prevAttributes = [...attributes];
    setAttributes((current) =>
      current.map((a) => (a.id === id ? { ...a, isActive: !a.isActive } : a))
    );

    const updated = AttributeAdminService.toggleAttributeStatus(id, 'isActive');
    if (!updated) {
      setAttributes(prevAttributes);
    }
  };

  // Delete confirm handler
  const handleDeleteConfirm = async (id: string) => {
    const deleted = AttributeAdminService.deleteAttribute(id);
    if (deleted) {
      setAttributes((prev) => prev.filter((a) => a.id !== id));
      setSelectedIds((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
      refreshAttributes();
    }
  };

  // Export CSV handler
  const handleExport = () => {
    const csv = AttributeAdminService.exportAttributesCsv({
      search: searchQuery.trim() || undefined,
      categoryId: selectedCategoryId || undefined,
      status: statusFilter,
      sortBy,
    });
    downloadCsvFile(`attributes-${new Date().toISOString().split('T')[0]}.csv`, csv);
  };

  // Modal open triggers
  const handleOpenAddModal = () => {
    setAttributeToEdit(null);
    setIsFormModalOpen(true);
  };

  const handleOpenEditModal = (attr: AttributeItem) => {
    setAttributeToEdit(attr);
    setIsFormModalOpen(true);
  };

  const isAllSelected =
    attributes.length > 0 && selectedIds.size === attributes.length;

  return (
    <div className="w-full max-w-[1340px] mx-auto py-6 px-3 sm:px-6 space-y-6">
      {/* Top Filter & Status Card */}
      <AttributeFilterBar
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

      {/* Attribute Data Table */}
      <div className="w-full overflow-x-auto pb-2 no-scrollbar">
        <div className="min-w-[900px]">
          <AttributeTableHeader
            isAllSelected={isAllSelected}
            onToggleSelectAll={handleToggleSelectAll}
          />

          {attributes.length === 0 ? (
            <div className="w-full h-48 bg-white border border-[#E2E8F0] rounded-[5px] mt-[10px] flex flex-col items-center justify-center text-center p-6 space-y-2">
              <p className="text-sm font-semibold text-[#4D4D4D]">
                No attributes found matching the selected filters.
              </p>
              <button
                type="button"
                onClick={handleOpenAddModal}
                className="text-xs font-bold text-[#1877F2] hover:underline cursor-pointer"
              >
                + Create the first attribute
              </button>
            </div>
          ) : (
            attributes.map((attr, idx) => (
              <AttributeTableRow
                key={attr.id}
                attribute={attr}
                serialNumber={(paginationMeta.page - 1) * paginationMeta.limit + idx + 1}
                isSelected={selectedIds.has(attr.id)}
                onToggleSelect={handleToggleSelect}
                onToggleStatus={handleToggleStatus}
                onView={(item) => setAttributeToView(item)}
                onEdit={(item) => handleOpenEditModal(item)}
                onDelete={(item) => setAttributeToDelete(item)}
              />
            ))
          )}
        </div>
      </div>

      {/* Pagination Controls */}
      <AttributePagination
        currentPage={paginationMeta.page}
        totalPages={paginationMeta.totalPages}
        totalRecords={paginationMeta.total}
        pageSize={paginationMeta.limit}
        onPageChange={(page) => setPaginationMeta((prev) => ({ ...prev, page }))}
        onPageSizeChange={(limit) =>
          setPaginationMeta((prev) => ({ ...prev, limit, page: 1 }))
        }
      />

      {/* Modals */}
      <AttributeFormModal
        key={attributeToEdit?.id || (isFormModalOpen ? 'create' : 'closed')}
        isOpen={isFormModalOpen}
        onClose={() => setIsFormModalOpen(false)}
        onSuccess={refreshAttributes}
        attributeToEdit={attributeToEdit}
      />

      <AttributeDetailModal
        isOpen={Boolean(attributeToView)}
        onClose={() => setAttributeToView(null)}
        attribute={attributeToView}
        onEdit={(item) => handleOpenEditModal(item)}
      />

      <AttributeDeleteModal
        isOpen={Boolean(attributeToDelete)}
        onClose={() => setAttributeToDelete(null)}
        attribute={attributeToDelete}
        onConfirm={handleDeleteConfirm}
      />
    </div>
  );
};
