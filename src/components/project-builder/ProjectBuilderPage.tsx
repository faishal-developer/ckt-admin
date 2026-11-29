"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ChevronDown, Edit3, Plus } from "lucide-react";
import {
  BuildProject,
  ProjectComponentProduct,
  ProjectComponentSlot,
  ProjectComponentType,
  ProjectProductStatusFilter,
  SlotProductsResponse,
} from "./types";
import { ProjectSelectorStrip } from "./ProjectSelectorStrip";
import { ComponentTypeTabs } from "./ComponentTypeTabs";
import { ComponentSlotPills } from "./ComponentSlotPills";
import { AssignedProductsToolbar } from "./AssignedProductsToolbar";
import { AssignedProductsTable } from "./AssignedProductsTable";
import { ProjectBuilderFooter } from "./ProjectBuilderFooter";
import { AddEditProjectModal } from "./AddEditProjectModal";
import { AssignProductsModal } from "./AssignProductsModal";

export const ProjectBuilderPage: React.FC = () => {
  const router = useRouter();
  const [projects, setProjects] = useState<BuildProject[]>([]);
  const [loadingProjects, setLoadingProjects] = useState(true);
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);

  const [componentTypes, setComponentTypes] = useState<ProjectComponentType[]>([]);
  const [componentSlots, setComponentSlots] = useState<ProjectComponentSlot[]>([]);
  const [activeTypeId, setActiveTypeId] = useState<string | null>(null);
  const [activeSlotId, setActiveSlotId] = useState<string | null>(null);

  // Table state
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<ProjectProductStatusFilter>("all");
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [tableData, setTableData] = useState<SlotProductsResponse>({
    items: [],
    pagination: { page: 1, limit: 10, total: 0, totalPages: 1 },
    counts: { all: 0, active: 0, inactive: 0 },
  });
  const [loadingTable, setLoadingTable] = useState(false);

  // Modals
  const [projectModalState, setProjectModalState] = useState<{
    isOpen: boolean;
    projectId: string | null;
    focus: "top" | "slots";
  }>({ isOpen: false, projectId: null, focus: "top" });
  const [isAssignOpen, setIsAssignOpen] = useState(false);
  const [isFrontMenuOpen, setIsFrontMenuOpen] = useState(false);

  const fetchProjects = useCallback(async (selectId?: string) => {
    setLoadingProjects(true);
    try {
      const res = await fetch("/api/admin/project-builder/projects");
      const data = await res.json();
      const list: BuildProject[] = data.projects ?? [];
      setProjects(list);
      setActiveProjectId((prev) => selectId || prev || list[0]?.id || null);
    } finally {
      setLoadingProjects(false);
    }
  }, []);

  const fetchStructure = useCallback(async (projectId: string) => {
    const res = await fetch(`/api/admin/project-builder/projects/${projectId}/structure`);
    if (!res.ok) return;
    const data = await res.json();
    const types: ProjectComponentType[] = data.componentTypes ?? [];
    const slots: ProjectComponentSlot[] = data.componentSlots ?? [];
    setComponentTypes(types);
    setComponentSlots(slots);

    const firstType = types[0] ?? null;
    setActiveTypeId((prev) => (prev && types.some((t) => t.id === prev) ? prev : firstType?.id ?? null));
    const targetTypeId = firstType?.id ?? null;
    const firstSlot = slots.find((s) => s.componentTypeId === targetTypeId) ?? null;
    setActiveSlotId((prev) =>
      prev && slots.some((s) => s.id === prev) ? prev : firstSlot?.id ?? null
    );
  }, []);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  useEffect(() => {
    if (activeProjectId) {
      fetchStructure(activeProjectId);
      setSelectedIds([]);
      setPage(1);
    }
  }, [activeProjectId, fetchStructure]);

  // Debounce search
  useEffect(() => {
    const t = setTimeout(() => {
      setDebouncedSearch(searchQuery);
      setPage(1);
    }, 300);
    return () => clearTimeout(t);
  }, [searchQuery]);

  const fetchSlotProducts = useCallback(async () => {
    if (!activeSlotId) {
      setTableData({
        items: [],
        pagination: { page: 1, limit, total: 0, totalPages: 1 },
        counts: { all: 0, active: 0, inactive: 0 },
      });
      return;
    }
    setLoadingTable(true);
    try {
      const qs = new URLSearchParams({
        search: debouncedSearch,
        status: statusFilter,
        page: String(page),
        limit: String(limit),
      });
      const res = await fetch(`/api/admin/project-builder/slots/${activeSlotId}/products?${qs}`);
      const data = await res.json();
      setTableData(data);
    } finally {
      setLoadingTable(false);
    }
  }, [activeSlotId, debouncedSearch, statusFilter, page, limit]);

  useEffect(() => {
    fetchSlotProducts();
  }, [fetchSlotProducts]);

  const activeProject = useMemo(
    () => projects.find((p) => p.id === activeProjectId) ?? null,
    [projects, activeProjectId]
  );

  const visibleSlots = useMemo(
    () => componentSlots.filter((s) => s.componentTypeId === activeTypeId),
    [componentSlots, activeTypeId]
  );

  const activeSlot = useMemo(
    () => componentSlots.find((s) => s.id === activeSlotId) ?? null,
    [componentSlots, activeSlotId]
  );

  const handleSelectType = (typeId: string) => {
    setActiveTypeId(typeId);
    const first = componentSlots.find((s) => s.componentTypeId === typeId) ?? null;
    setActiveSlotId(first?.id ?? null);
    setSelectedIds([]);
    setPage(1);
  };

  const handleSelectSlot = (slotId: string) => {
    setActiveSlotId(slotId);
    setSelectedIds([]);
    setPage(1);
  };

  const handleCycleStatus = () => {
    setStatusFilter((prev) =>
      prev === "all" ? "active" : prev === "active" ? "inactive" : "all"
    );
    setPage(1);
  };

  const handleToggleActive = async (item: ProjectComponentProduct) => {
    const nextState = !item.isActive;
    setTableData((prev) => ({
      ...prev,
      items: prev.items.map((x) => (x.id === item.id ? { ...x, isActive: nextState } : x)),
    }));
    await fetch(`/api/admin/project-builder/slot-products/${item.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isActive: nextState }),
    });
    fetchSlotProducts();
  };

  const handleUpdateSn = async (item: ProjectComponentProduct, nextSn: number) => {
    await fetch(`/api/admin/project-builder/slot-products/${item.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ serialNumber: nextSn }),
    });
    fetchSlotProducts();
  };

  const handleRemoveItem = async (item: ProjectComponentProduct) => {
    if (!window.confirm(`Unlink "${item.product.name}" from this component slot?`)) return;
    await fetch(`/api/admin/project-builder/slot-products/${item.id}`, { method: "DELETE" });
    setSelectedIds((prev) => prev.filter((id) => id !== item.id));
    fetchSlotProducts();
    if (activeProjectId) fetchStructure(activeProjectId);
  };

  const handleBulkRemove = async () => {
    if (!activeSlotId || selectedIds.length === 0) return;
    if (!window.confirm(`Unlink ${selectedIds.length} selected product(s) from this slot?`)) return;
    await fetch(`/api/admin/project-builder/slots/${activeSlotId}/products/bulk-remove`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ids: selectedIds }),
    });
    setSelectedIds([]);
    fetchSlotProducts();
    if (activeProjectId) fetchStructure(activeProjectId);
  };

  const handleAssignProducts = async (productIds: string[]) => {
    if (!activeSlotId) return;
    await fetch(`/api/admin/project-builder/slots/${activeSlotId}/products`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productIds }),
    });
    fetchSlotProducts();
    if (activeProjectId) fetchStructure(activeProjectId);
  };

  return (
    <div className="w-full max-w-[1340px] mx-auto px-3 sm:px-5 py-4 flex flex-col gap-4">
      {/* Top Header Bar */}
      <div className="w-full min-h-[60px] bg-white rounded-[5px] border border-[#E2E8F0] shadow-xs px-4 py-2.5 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-lg sm:text-xl font-extrabold text-[#1877F2] tracking-wide">
          PROJECT BUILDER
        </h1>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() =>
              setProjectModalState({
                isOpen: true,
                projectId: activeProjectId,
                focus: "top",
              })
            }
            className="h-[40px] px-4 rounded-[5px] bg-[#F1F4F7] border border-[#9CA3AF] hover:border-[#1877F2] text-xs font-bold text-[#1877F2] flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add New/Edit Project</span>
          </button>
          <div className="relative">
            <button
              type="button"
              disabled={!activeProject}
              onClick={() => setIsFrontMenuOpen((v) => !v)}
              className="h-[40px] px-4 rounded-[5px] bg-[#F1F4F7] border border-[#9CA3AF] hover:border-[#1877F2] disabled:opacity-50 text-xs font-bold text-[#1877F2] flex items-center gap-1.5 cursor-pointer"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>Edit Front Side</span>
              <ChevronDown className="w-3.5 h-3.5" />
            </button>
            {isFrontMenuOpen && activeProjectId && (
              <div className="absolute right-0 top-[44px] z-30 w-52 bg-white border border-[#9CA3AF] rounded-[5px] shadow-lg overflow-hidden">
                {[
                  { label: "Project General Settings", path: "/settings/project-builder" },
                  { label: "Appearance Design (Theme)", path: "/settings/appearance-design" },
                  { label: "Social Media Links", path: "/settings/social-links" },
                  { label: "Payment Wallet", path: "/settings/payment-wallet" },
                ].map((opt) => (
                  <button
                    key={opt.path}
                    type="button"
                    onClick={() => { setIsFrontMenuOpen(false); router.push(`${opt.path}?projectId=${activeProjectId}`); }}
                    className="w-full px-3.5 py-2.5 text-left text-xs font-semibold text-[#4D4D4D] hover:bg-[#E2EDF4] hover:text-[#1877F2] border-b last:border-b-0 border-[#E2E8F0] cursor-pointer"
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Project Selector Strip */}
      <ProjectSelectorStrip
        projects={projects}
        activeProjectId={activeProjectId}
        onSelectProject={(id) => setActiveProjectId(id)}
        isLoading={loadingProjects}
      />

      {/* Main Workspace Container */}
      <div className="w-full bg-white rounded-[5px] border border-[#E2E8F0] p-3 sm:p-4 flex flex-col gap-3.5">
        <ComponentTypeTabs
          types={componentTypes}
          activeTypeId={activeTypeId}
          onSelectType={handleSelectType}
        />

        <ComponentSlotPills
          slots={visibleSlots}
          activeSlotId={activeSlotId}
          onSelectSlot={handleSelectSlot}
          onManageCategories={() =>
            setProjectModalState({
              isOpen: true,
              projectId: activeProjectId,
              focus: "slots",
            })
          }
        />

        <AssignedProductsToolbar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          statusFilter={statusFilter}
          onCycleStatus={handleCycleStatus}
          selectedCount={selectedIds.length}
          onBulkRemove={handleBulkRemove}
          onAddProductClick={() => setIsAssignOpen(true)}
          disabled={!activeSlotId}
        />

        <AssignedProductsTable
          items={tableData.items}
          selectedIds={selectedIds}
          isLoading={loadingTable}
          slotName={activeSlot?.name}
          onToggleSelect={(id) =>
            setSelectedIds((prev) =>
              prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
            )
          }
          onToggleSelectAll={() => {
            const pageIds = tableData.items.map((i) => i.id);
            const allChecked = pageIds.every((id) => selectedIds.includes(id));
            setSelectedIds(allChecked ? [] : pageIds);
          }}
          onToggleActive={handleToggleActive}
          onUpdateSn={handleUpdateSn}
          onRemoveItem={handleRemoveItem}
          onOpenAddProduct={() => setIsAssignOpen(true)}
        />

        <ProjectBuilderFooter
          selectedCount={selectedIds.length}
          page={tableData.pagination.page}
          limit={limit}
          total={tableData.pagination.total}
          totalPages={tableData.pagination.totalPages}
          onPageChange={setPage}
          onLimitChange={(nextLimit) => {
            setLimit(nextLimit);
            setPage(1);
          }}
          onExportCsv={() => {
            if (activeSlotId) {
              window.open(`/api/admin/project-builder/slots/${activeSlotId}/products/export`, "_blank");
            }
          }}
        />
      </div>

      {/* Screen 2 Modal */}
      <AddEditProjectModal
        isOpen={projectModalState.isOpen}
        projects={projects}
        initialProjectId={projectModalState.projectId}
        initialTypeId={activeTypeId}
        focusSection={projectModalState.focus}
        onClose={() => setProjectModalState((s) => ({ ...s, isOpen: false }))}
        onSaved={async (savedId) => {
          await fetchProjects(savedId);
          await fetchStructure(savedId);
        }}
      />

      {/* Assign Products Modal */}
      <AssignProductsModal
        isOpen={isAssignOpen}
        slotName={activeSlot?.name ?? "Component Slot"}
        existingProductIds={tableData.items.map((i) => i.productId)}
        onClose={() => setIsAssignOpen(false)}
        onAssign={handleAssignProducts}
      />
    </div>
  );
};
