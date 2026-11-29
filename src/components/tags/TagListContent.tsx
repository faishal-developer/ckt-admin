'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { TagFilterBar } from './TagFilterBar';
import { TagTableHeader } from './TagTableHeader';
import { TagTableRow } from './TagTableRow';
import { TagPagination } from './TagPagination';
import { TagFormModal } from './TagFormModal';
import { TagDetailModal } from './TagDetailModal';
import { TagDeleteModal } from './TagDeleteModal';
import {
  TagItem,
  TagStatusFilter,
  TagSortOption,
  TagPaginationMeta,
} from './types';
import { INITIAL_MOCK_TAGS } from './mockTags';

export const TagListContent: React.FC = () => {
  const [tags, setTags] = useState<TagItem[]>(INITIAL_MOCK_TAGS);
  const [paginationMeta, setPaginationMeta] = useState<TagPaginationMeta>({
    total: INITIAL_MOCK_TAGS.length,
    page: 1,
    limit: 10,
    totalPages: 1,
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategoryId, setSelectedCategoryId] = useState('');
  const [sortBy, setSortBy] = useState<TagSortOption>('newest');
  const [statusFilter, setStatusFilter] = useState<TagStatusFilter>('all');
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  // Modal states
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [tagToEdit, setTagToEdit] = useState<TagItem | null>(null);
  const [tagToView, setTagToView] = useState<TagItem | null>(null);
  const [tagToDelete, setTagToDelete] = useState<TagItem | null>(null);
  const [refreshToken, setRefreshToken] = useState(0);

  const refreshTags = useCallback(() => {
    setRefreshToken((prev) => prev + 1);
  }, []);

  useEffect(() => {
    let isMounted = true;
    async function loadTags() {
      try {
        const params = new URLSearchParams();
        params.set('page', String(paginationMeta.page));
        params.set('limit', String(paginationMeta.limit));
        if (searchQuery.trim()) params.set('search', searchQuery.trim());
        if (selectedCategoryId) params.set('categoryId', selectedCategoryId);
        if (statusFilter !== 'all') params.set('status', statusFilter);
        if (sortBy) params.set('sortBy', sortBy);

        const res = await fetch(`/api/admin/tags?${params.toString()}`);
        if (res.ok) {
          const json = await res.json();
          if (isMounted && json.data) {
            setTags(json.data);
            setPaginationMeta(json.meta);
          }
        }
      } catch (err) {
        console.warn('Failed to fetch tags:', err);
      }
    }

    loadTags();
    return () => {
      isMounted = false;
    };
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

  const handleSortChange = (sort: TagSortOption) => {
    setSortBy(sort);
    setPaginationMeta((prev) => ({ ...prev, page: 1 }));
  };

  const handleStatusFilterChange = (status: TagStatusFilter) => {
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
    if (selectedIds.size === tags.length && tags.length > 0) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(tags.map((t) => t.id)));
    }
  };

  // Inline status toggle with optimistic update
  const handleToggleStatus = async (id: string) => {
    const prevTags = [...tags];
    setTags((current) =>
      current.map((t) => (t.id === id ? { ...t, isActive: !t.isActive } : t))
    );

    try {
      const res = await fetch(`/api/admin/tags/${id}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ field: 'isActive' }),
      });
      if (!res.ok) {
        setTags(prevTags);
      }
    } catch {
      setTags(prevTags);
    }
  };

  // Delete confirm handler
  const handleDeleteConfirm = async (id: string) => {
    const res = await fetch(`/api/admin/tags/${id}`, { method: 'DELETE' });
    if (res.ok) {
      setTags((prev) => prev.filter((t) => t.id !== id));
      setSelectedIds((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
      refreshTags();
    }
  };

  // Modal open triggers
  const handleOpenAddModal = () => {
    setTagToEdit(null);
    setIsFormModalOpen(true);
  };

  const handleOpenEditModal = (tag: TagItem) => {
    setTagToEdit(tag);
    setIsFormModalOpen(true);
  };

  const isAllSelected =
    tags.length > 0 && selectedIds.size === tags.length;

  return (
    <div className="w-full max-w-[1340px] mx-auto py-6 px-3 sm:px-6 space-y-6">
      {/* Top Filter & Status Card */}
      <TagFilterBar
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        selectedCategoryId={selectedCategoryId}
        onCategoryChange={handleCategoryChange}
        sortBy={sortBy}
        onSortChange={handleSortChange}
        statusFilter={statusFilter}
        onStatusFilterChange={handleStatusFilterChange}
        onOpenAddModal={handleOpenAddModal}
      />

      {/* Tag Data Table */}
      <div className="w-full overflow-x-auto pb-2 no-scrollbar">
        <div className="min-w-[850px]">
          <TagTableHeader
            isAllSelected={isAllSelected}
            onToggleSelectAll={handleToggleSelectAll}
          />

          {tags.length === 0 ? (
            <div className="w-full h-48 bg-white border border-[#E2E8F0] rounded-[5px] mt-[10px] flex flex-col items-center justify-center text-center p-6 space-y-2">
              <p className="text-sm font-semibold text-[#4D4D4D]">
                No tags found matching the selected filters.
              </p>
              <button
                type="button"
                onClick={handleOpenAddModal}
                className="text-xs font-bold text-[#1877F2] hover:underline cursor-pointer"
              >
                + Create the first tag
              </button>
            </div>
          ) : (
            tags.map((tag, idx) => (
              <TagTableRow
                key={tag.id}
                tag={tag}
                serialNumber={(paginationMeta.page - 1) * paginationMeta.limit + idx + 1}
                isSelected={selectedIds.has(tag.id)}
                onToggleSelect={handleToggleSelect}
                onToggleStatus={handleToggleStatus}
                onView={(item) => setTagToView(item)}
                onEdit={(item) => handleOpenEditModal(item)}
                onDelete={(item) => setTagToDelete(item)}
              />
            ))
          )}
        </div>
      </div>

      {/* Pagination Controls */}
      <TagPagination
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
      <TagFormModal
        key={tagToEdit?.id || (isFormModalOpen ? 'create' : 'closed')}
        isOpen={isFormModalOpen}
        onClose={() => setIsFormModalOpen(false)}
        onSuccess={refreshTags}
        tagToEdit={tagToEdit}
      />

      <TagDetailModal
        isOpen={Boolean(tagToView)}
        onClose={() => setTagToView(null)}
        tag={tagToView}
        onEdit={(item) => handleOpenEditModal(item)}
      />

      <TagDeleteModal
        isOpen={Boolean(tagToDelete)}
        onClose={() => setTagToDelete(null)}
        tag={tagToDelete}
        onConfirm={handleDeleteConfirm}
      />
    </div>
  );
};
