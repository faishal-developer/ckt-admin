// admin/src/components/faqs/FaqListContent.tsx
'use client';

import React, { useState, useEffect, useCallback } from 'react';
import {
  FaqItem,
  FaqFormData,
  FaqStatus,
  FaqStatusFilter,
  FaqSortOption,
  QuestionVolumeFilter,
  FaqPaginationMeta,
  FaqStatusCounts,
  ProductSummary,
} from './types';
import { FaqFilterBar } from './FaqFilterBar';
import { FaqTableHeader } from './FaqTableHeader';
import { FaqTableRow } from './FaqTableRow';
import { FaqTableSkeletons } from './FaqTableSkeletons';
import { FaqEmptyState } from './FaqEmptyState';
import { FaqPagination } from './FaqPagination';
import { FaqBulkActionBar } from './FaqBulkActionBar';
import { FaqFormModal } from './FaqFormModal';
import { FaqDeleteModal } from './FaqDeleteModal';
import { faqAdminService } from '@/services/faqAdminService';
import { downloadCsvFile } from '@/lib/downloadCsv';

export const FaqListContent: React.FC = () => {
  const [faqs, setFaqs] = useState<FaqItem[]>([]);
  const [meta, setMeta] = useState<FaqPaginationMeta>({
    total: 0,
    page: 1,
    limit: 10,
    totalPages: 1,
  });
  const [statusCounts, setStatusCounts] = useState<FaqStatusCounts>({
    all: 0,
    pending: 0,
    approved: 0,
    answered: 0,
    onHold: 0,
    cancel: 0,
  });
  const [products, setProducts] = useState<ProductSummary[]>([]);

  // Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<FaqStatusFilter>('ALL');
  const [productId, setProductId] = useState('');
  const [questionVolume, setQuestionVolume] = useState<QuestionVolumeFilter>('ALL');
  const [sortBy, setSortBy] = useState<FaqSortOption>('NEWEST');

  // Loading & Selection
  const [isLoading, setIsLoading] = useState(true);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [refreshToken, setRefreshToken] = useState(0);

  // Modals & Feedback
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [editingFaq, setEditingFaq] = useState<FaqItem | null>(null);
  const [deletingFaq, setDeletingFaq] = useState<FaqItem | null>(null);
  const [isBulkDeleteOpen, setIsBulkDeleteOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Debounce search input
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedSearch(searchQuery);
      setMeta((prev) => ({ ...prev, page: 1 }));
    }, 300);
    return () => clearTimeout(handler);
  }, [searchQuery]);

  // Fetch FAQs from API
  useEffect(() => {
    setIsLoading(true);
    try {
      const result = faqAdminService.getFaqs({
        page: meta.page,
        limit: meta.limit,
        search: debouncedSearch || undefined,
        status: statusFilter,
        productId: productId || undefined,
        questionVolume,
        sortBy,
      });
      setFaqs(result.data || []);
      if (result.meta) setMeta(result.meta);
      if (result.statusCounts) setStatusCounts(result.statusCounts);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Error loading questions';
      showToast(msg);
    } finally {
      setIsLoading(false);
    }
  }, [debouncedSearch, statusFilter, productId, questionVolume, sortBy, meta.page, meta.limit, refreshToken]);

  // Extract catalog products once
  useEffect(() => {
    setProducts(faqAdminService.getProductOptions());
  }, []);

  const handleToggleSelectAll = () => {
    if (selectedIds.length === faqs.length && faqs.length > 0) {
      setSelectedIds([]);
    } else {
      setSelectedIds(faqs.map((f) => f.id));
    }
  };

  const handleToggleSelectRow = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleStatusChange = async (id: string, status: FaqStatus) => {
    const updated = faqAdminService.updateFaqStatus(id, status);
    if (!updated) {
      showToast('Error updating status');
      return;
    }
    showToast(`Question status updated to ${status}`);
    setRefreshToken((prev) => prev + 1);
  };

  const handleBulkStatusChange = async (status: FaqStatus) => {
    if (selectedIds.length === 0) return;
    faqAdminService.bulkUpdateStatus(selectedIds, status);
    showToast(`Updated ${selectedIds.length} question(s) to ${status}`);
    setSelectedIds([]);
    setRefreshToken((prev) => prev + 1);
  };

  const handleFormSubmit = async (data: FaqFormData) => {
    setIsSubmitting(true);
    try {
      if (editingFaq) {
        const updated = faqAdminService.updateFaq(editingFaq.id, data);
        if (!updated) throw new Error('Failed to save FAQ');
      } else {
        faqAdminService.createFaq(data);
      }
      showToast(editingFaq ? 'FAQ updated successfully' : 'New FAQ published');
      setIsFormModalOpen(false);
      setEditingFaq(null);
      setRefreshToken((prev) => prev + 1);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Error submitting form';
      showToast(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deletingFaq) return;
    setIsSubmitting(true);
    try {
      const ok = faqAdminService.deleteFaq(deletingFaq.id);
      if (!ok) throw new Error('Failed to delete FAQ');
      showToast('Question deleted successfully');
      setDeletingFaq(null);
      setSelectedIds((prev) => prev.filter((id) => id !== deletingFaq.id));
      setRefreshToken((prev) => prev + 1);
    } catch {
      showToast('Error deleting question');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBulkDeleteConfirm = async () => {
    if (selectedIds.length === 0) return;
    setIsSubmitting(true);
    try {
      faqAdminService.bulkDelete(selectedIds);
      showToast(`Deleted ${selectedIds.length} question(s)`);
      setIsBulkDeleteOpen(false);
      setSelectedIds([]);
      setRefreshToken((prev) => prev + 1);
    } catch {
      showToast('Error during bulk deletion');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleExport = useCallback(() => {
    const csv = faqAdminService.exportFaqsCsv({
      search: debouncedSearch || undefined,
      status: statusFilter,
      productId: productId || undefined,
      questionVolume,
      sortBy,
    });
    downloadCsvFile(`faqs-${new Date().toISOString().split('T')[0]}.csv`, csv);
    showToast('Exporting FAQs CSV...');
  }, [debouncedSearch, statusFilter, productId, questionVolume, sortBy]);

  return (
    <div className="w-full space-y-4 pb-12">
      {toastMessage && (
        <div className="fixed top-6 right-6 z-50 bg-gray-900 text-white px-4 py-2.5 rounded-md shadow-lg text-xs font-semibold flex items-center gap-2">
          <span>{toastMessage}</span>
        </div>
      )}

      <FaqFilterBar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        statusFilter={statusFilter}
        onStatusFilterChange={(val) => {
          setStatusFilter(val);
          setMeta((prev) => ({ ...prev, page: 1 }));
        }}
        productId={productId}
        onProductIdChange={(val) => {
          setProductId(val);
          setMeta((prev) => ({ ...prev, page: 1 }));
        }}
        questionVolume={questionVolume}
        onQuestionVolumeChange={(val) => {
          setQuestionVolume(val);
          setMeta((prev) => ({ ...prev, page: 1 }));
        }}
        sortBy={sortBy}
        onSortByChange={setSortBy}
        statusCounts={statusCounts}
        products={products}
        onExport={handleExport}
        onOpenCreateModal={() => {
          setEditingFaq(null);
          setIsFormModalOpen(true);
        }}
      />

      <div className="w-full max-w-[1340px] mx-auto overflow-x-auto custom-scrollbar space-y-1">
        <FaqTableHeader
          isAllSelected={faqs.length > 0 && selectedIds.length === faqs.length}
          onToggleSelectAll={handleToggleSelectAll}
        />

        {isLoading && <FaqTableSkeletons />}

        {!isLoading && faqs.length > 0 && (
          <div className="space-y-[1px]">
            {faqs.map((faq, index) => (
              <FaqTableRow
                key={faq.id}
                faq={faq}
                serialNumber={(meta.page - 1) * meta.limit + index + 1}
                isSelected={selectedIds.includes(faq.id)}
                onToggleSelect={() => handleToggleSelectRow(faq.id)}
                onEditReply={(targetFaq) => {
                  setEditingFaq(targetFaq);
                  setIsFormModalOpen(true);
                }}
                onDelete={(targetFaq) => setDeletingFaq(targetFaq)}
                onStatusChange={handleStatusChange}
              />
            ))}
          </div>
        )}

        {!isLoading && faqs.length === 0 && (
          <FaqEmptyState
            onResetFilters={() => {
              setSearchQuery('');
              setStatusFilter('ALL');
              setProductId('');
              setQuestionVolume('ALL');
            }}
          />
        )}
      </div>

      {!isLoading && faqs.length > 0 && (
        <FaqPagination
          meta={meta}
          onPageChange={(p) => setMeta((prev) => ({ ...prev, page: p }))}
          onLimitChange={(l) => setMeta((prev) => ({ ...prev, limit: l }))}
        />
      )}

      <FaqBulkActionBar
        selectedCount={selectedIds.length}
        onClearSelection={() => setSelectedIds([])}
        onBulkStatusChange={handleBulkStatusChange}
        onBulkDelete={() => setIsBulkDeleteOpen(true)}
      />

      <FaqFormModal
        isOpen={isFormModalOpen}
        faq={editingFaq}
        products={products}
        onClose={() => {
          setIsFormModalOpen(false);
          setEditingFaq(null);
        }}
        onSubmit={handleFormSubmit}
        isSubmitting={isSubmitting}
      />

      <FaqDeleteModal
        isOpen={Boolean(deletingFaq) || isBulkDeleteOpen}
        faq={deletingFaq}
        bulkCount={isBulkDeleteOpen ? selectedIds.length : undefined}
        onClose={() => {
          setDeletingFaq(null);
          setIsBulkDeleteOpen(false);
        }}
        onConfirm={isBulkDeleteOpen ? handleBulkDeleteConfirm : handleDeleteConfirm}
        isSubmitting={isSubmitting}
      />
    </div>
  );
};
