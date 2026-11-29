'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { CategoryTreeNode, CategoryItem, CategoryFormData } from './types';
import { CategoryTreeSidebar } from './CategoryTreeSidebar';
import { CategoryTopActionHeader } from './CategoryTopActionHeader';
import { CategoryFormPanel } from './CategoryFormPanel';
import { CategorySafeDeleteModal } from './CategorySafeDeleteModal';
import { CheckCircle2, AlertCircle, X } from 'lucide-react';

interface CategoryManagementPageProps {
  initialCategoryId?: string;
  initialMode?: 'create' | 'edit';
}

interface ToastMessage {
  id: string;
  type: 'success' | 'error';
  text: string;
}

export const CategoryManagementPage: React.FC<CategoryManagementPageProps> = ({
  initialCategoryId,
  initialMode = 'create',
}) => {
  const [tree, setTree] = useState<CategoryTreeNode[]>([]);
  const [flatCategories, setFlatCategories] = useState<CategoryItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Active selection states
  const [selectedCategory, setSelectedCategory] = useState<CategoryItem | null>(null);
  const [parentForSubcategory, setParentForSubcategory] = useState<CategoryItem | null>(null);
  const [isCreateMode, setIsCreateMode] = useState(initialMode === 'create');

  // Deletion state
  const [deleteCandidate, setDeleteCandidate] = useState<CategoryItem | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [refreshToken, setRefreshToken] = useState(0);

  const refreshData = useCallback(() => {
    setRefreshToken((prev) => prev + 1);
  }, []);

  // Toast notifications
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const showToast = (type: 'success' | 'error', text: string) => {
    const id = `${Date.now()}-${Math.random()}`;
    setToasts((prev) => [...prev, { id, type, text }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  useEffect(() => {
    let isMounted = true;
    async function fetchInitialData() {
      try {
        const [treeRes, flatRes] = await Promise.all([
          fetch('/api/admin/categories/tree'),
          fetch('/api/admin/categories'),
        ]);

        if (treeRes.ok && flatRes.ok) {
          const treeData = await treeRes.json();
          const flatData = await flatRes.json();
          if (isMounted) {
            if (treeData.tree) setTree(treeData.tree);
            if (flatData.categories) setFlatCategories(flatData.categories);

            // If initialCategoryId was provided, select it
            if (initialCategoryId && flatData.categories) {
              const matched = flatData.categories.find(
                (c: CategoryItem) => c.id === initialCategoryId
              );
              if (matched) {
                setSelectedCategory(matched);
                setIsCreateMode(false);
              }
            }
          }
        }
      } catch (err) {
        console.warn('Failed to load categories:', err);
        if (isMounted) showToast('error', 'Failed to load category hierarchy.');
      } finally {
        if (isMounted) setIsLoading(false);
      }
    }

    fetchInitialData();
    return () => {
      isMounted = false;
    };
  }, [refreshToken, initialCategoryId]);

  // Action handlers
  const handleResetToCreate = () => {
    setSelectedCategory(null);
    setParentForSubcategory(null);
    setIsCreateMode(true);
  };

  const handleSelectCategory = (cat: CategoryItem) => {
    setSelectedCategory(cat);
    setParentForSubcategory(null);
    setIsCreateMode(false);
  };

  const handleAddSubcategory = (parentCat: CategoryItem) => {
    setSelectedCategory(null);
    setParentForSubcategory(parentCat);
    setIsCreateMode(true);
  };

  const handleFormSubmit = async (formData: CategoryFormData) => {
    setIsSubmitting(true);
    try {
      const isEditing = Boolean(selectedCategory && !isCreateMode);
      const url = isEditing
        ? `/api/admin/categories/${selectedCategory!.id}`
        : '/api/admin/categories';
      const method = isEditing ? 'PATCH' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok || (!data.success && !data.category)) {
        throw new Error(data.message || 'Failed to save category.');
      }

      showToast(
        'success',
        isEditing
          ? `Category "${data.category?.name || formData.name}" updated successfully.`
          : `Category "${data.category?.name || formData.name}" created successfully.`
      );

      await refreshData();

      // If created, select the newly created category for inspection
      if (data.category) {
        setSelectedCategory(data.category);
        setIsCreateMode(false);
        setParentForSubcategory(null);
      }
    } catch (err) {
      showToast('error', err instanceof Error ? err.message : 'An error occurred.');
      throw err;
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleExecuteDelete = async (categoryId: string, reassignToId?: string) => {
    setIsDeleting(true);
    try {
      const url = reassignToId
        ? `/api/admin/categories/${categoryId}?reassignToCategoryId=${encodeURIComponent(reassignToId)}`
        : `/api/admin/categories/${categoryId}`;

      const res = await fetch(url, { method: 'DELETE' });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || 'Cannot delete category with dependent records.');
      }

      showToast('success', data.message || 'Category deleted successfully.');
      if (selectedCategory?.id === categoryId) {
        handleResetToCreate();
      }
      refreshData();
    } catch (err) {
      showToast('error', err instanceof Error ? err.message : 'Failed to delete category.');
      throw err;
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="w-full max-w-[1200px] mx-auto space-y-6">
      {/* Toast Notification Stack */}
      {toasts.length > 0 && (
        <div className="fixed top-5 right-5 z-50 flex flex-col gap-2 max-w-sm">
          {toasts.map((toast) => (
            <div
              key={toast.id}
              className={`p-3.5 rounded-[5px] shadow-lg flex items-center justify-between gap-3 text-xs font-semibold text-white transition-all animate-in slide-in-from-top-2 ${
                toast.type === 'success' ? 'bg-[#25D366]' : 'bg-[#FF3300]'
              }`}
            >
              <div className="flex items-center gap-2">
                {toast.type === 'success' ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                ) : (
                  <AlertCircle className="w-4 h-4 shrink-0" />
                )}
                <span>{toast.text}</span>
              </div>
              <button
                type="button"
                onClick={() => removeToast(toast.id)}
                className="text-white/80 hover:text-white p-0.5 rounded cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}

      {/* Two-Column Responsive Workspace (Matching Figma 1094x866 Wireframe) */}
      <div className="flex flex-col lg:flex-row items-start gap-5">
        {/* Left Column: Category Tree Sidebar (375px fixed on desktop) */}
        <CategoryTreeSidebar
          tree={tree}
          isLoading={isLoading}
          selectedCategory={selectedCategory}
          onSelectCategory={handleSelectCategory}
          onAddSubcategory={handleAddSubcategory}
          onDeleteCategory={(cat) => setDeleteCandidate(cat)}
          onReorderSuccess={() => {
            showToast('success', 'Category sort order updated.');
            refreshData();
          }}
        />

        {/* Right Column: Top Action Header + Category Form Workspace */}
        <main className="flex-1 min-w-0 w-full flex flex-col">
          <CategoryTopActionHeader
            selectedCategory={selectedCategory}
            parentForSubcategory={parentForSubcategory}
            isCreateMode={isCreateMode}
            onResetToCreate={handleResetToCreate}
          />

          <CategoryFormPanel
            key={
              selectedCategory
                ? `edit-${selectedCategory.id}-${selectedCategory.updatedAt}`
                : parentForSubcategory
                ? `sub-${parentForSubcategory.id}`
                : 'create-root'
            }
            categoryToEdit={isCreateMode ? null : selectedCategory}
            parentForSubcategory={parentForSubcategory}
            allCategories={flatCategories}
            isSubmitting={isSubmitting}
            onSubmit={handleFormSubmit}
            onCancel={handleResetToCreate}
            onDeleteRequest={(cat) => setDeleteCandidate(cat)}
          />
        </main>
      </div>

      {/* Safe Deletion Modal */}
      <CategorySafeDeleteModal
        category={deleteCandidate}
        categoriesList={flatCategories}
        isOpen={Boolean(deleteCandidate)}
        isDeleting={isDeleting}
        onClose={() => setDeleteCandidate(null)}
        onConfirm={handleExecuteDelete}
      />
    </div>
  );
};
