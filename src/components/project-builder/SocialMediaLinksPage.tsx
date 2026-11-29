"use client";

import React, { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Download, Plus, Search } from "lucide-react";
import { BuildProject, ProjectSocialLink } from "./types";
import { AddEditSocialLinkModal } from "./AddEditSocialLinkModal";
import { SocialLinksTable } from "./SocialLinksTable";

export const SocialMediaLinksPage: React.FC = () => {
  const searchParams = useSearchParams();
  const initialProj = searchParams.get("projectId") || "";

  const [projects, setProjects] = useState<BuildProject[]>([]);
  const [links, setLinks] = useState<ProjectSocialLink[]>([]);
  const [scopeFilter, setScopeFilter] = useState<string>(initialProj);
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState<string | null>(null);
  const [modalState, setModalState] = useState<{
    isOpen: boolean;
    editing: ProjectSocialLink | null;
  }>({ isOpen: false, editing: null });

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(searchQuery), 300);
    return () => clearTimeout(t);
  }, [searchQuery]);

  const fetchProjects = useCallback(async () => {
    const res = await fetch("/api/admin/project-builder/projects");
    if (res.ok) {
      const d = await res.json();
      setProjects(d.projects ?? []);
    }
  }, []);

  const fetchLinks = useCallback(async () => {
    setLoading(true);
    try {
      const qs = new URLSearchParams({
        search: debouncedSearch,
        projectId: scopeFilter,
      });
      const res = await fetch(`/api/admin/project-builder/social-links?${qs}`);
      if (res.ok) {
        const d = await res.json();
        setLinks(d.items ?? []);
      }
    } finally {
      setLoading(false);
    }
  }, [debouncedSearch, scopeFilter]);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  useEffect(() => {
    fetchLinks();
  }, [fetchLinks]);

  const handleToggleStatus = async (link: ProjectSocialLink) => {
    const next = !link.isActive;
    setLinks((prev) => prev.map((l) => (l.id === link.id ? { ...l, isActive: next } : l)));
    await fetch(`/api/admin/project-builder/social-links/${link.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isActive: next }),
    });
  };

  const handleCommitSn = async (link: ProjectSocialLink, nextSn: number) => {
    await fetch(`/api/admin/project-builder/social-links/${link.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ serialNumber: nextSn }),
    });
    fetchLinks();
  };

  const handleBulkAction = async (action: "activate" | "deactivate" | "delete") => {
    if (selectedIds.length === 0) return;
    if (action === "delete" && !window.confirm(`Delete ${selectedIds.length} selected link(s)?`)) {
      return;
    }
    await fetch("/api/admin/project-builder/social-links/bulk-action", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ids: selectedIds, action }),
    });
    setSelectedIds([]);
    fetchLinks();
    showToast(`Bulk ${action} completed.`);
  };

  const handleDeleteSingle = async (link: ProjectSocialLink) => {
    if (!window.confirm(`Delete "${link.name}"?`)) return;
    await fetch(`/api/admin/project-builder/social-links/${link.id}`, { method: "DELETE" });
    fetchLinks();
  };

  const handleDuplicate = async (link: ProjectSocialLink) => {
    await fetch("/api/admin/project-builder/social-links", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        projectId: link.projectId,
        platformKey: link.platformKey,
        name: `${link.name} (Copy)`,
        rawUrlOrHandle: link.rawHandleOrNumber || link.url,
        logoUrl: link.logoUrl,
        placements: link.placements,
        isActive: false,
      }),
    });
    fetchLinks();
    showToast("Link duplicated.");
  };

  return (
    <div className="w-full max-w-[1342px] mx-auto px-3 sm:px-5 py-4 flex flex-col gap-3.5">
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 bg-[#1877F2] text-white px-4 py-2.5 rounded-[5px] shadow-lg text-xs font-bold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          <span>{toast}</span>
        </div>
      )}

      {/* Top Header Bar */}
      <div className="w-full min-h-[60px] bg-white rounded-[5px] shadow-[0_0_2px_rgba(0,0,0,0.2)] px-4 py-2.5 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-lg font-extrabold text-[#1877F2]">Social Media Links</h1>
        <div className="flex flex-wrap items-center gap-2.5">
          <select
            value={scopeFilter}
            onChange={(e) => setScopeFilter(e.target.value)}
            className="h-[40px] px-3 rounded-[5px] bg-[#F9FAFB] border border-[#9CA3AF] text-xs font-semibold text-[#4D4D4D]"
          >
            <option value="">All Scopes (Global + Projects)</option>
            <option value="global">Global Storefront Only</option>
            {projects.map((p) => (
              <option key={p.id} value={p.id}>
                Project: {p.name}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => setModalState({ isOpen: true, editing: null })}
            className="w-full sm:w-[300px] h-[40px] rounded-[5px] bg-[#F1F4F7] border-[0.5px] border-[#9CA3AF] hover:border-[#1877F2] text-xs font-bold text-[#1877F2] flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add new Link</span>
          </button>
        </div>
      </div>

      {/* Search, Bulk Action & Export Toolbar */}
      <div className="w-full min-h-[70px] bg-white border border-[#9CA3AF] rounded-[5px] px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-3">
        <div className="relative w-full max-w-[660px]">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search By Name, Number, ID, Keyword"
            className="w-full h-[40px] rounded-full bg-[#F9FAFB] border border-[#9CA3AF] pl-4 pr-10 text-xs text-[#4D4D4D] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#1877F2]"
          />
          <Search className="w-4 h-4 text-[#4D4D4D] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {selectedIds.length > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1.5 rounded-full bg-[#E2EDF4] text-xs font-bold text-[#1877F2]">
                {selectedIds.length} Selected
              </span>
              <button
                type="button"
                onClick={() => handleBulkAction("activate")}
                className="h-[34px] px-3 rounded-full bg-[#25D366]/10 border border-[#25D366] text-xs font-bold text-[#25D366] cursor-pointer"
              >
                Bulk Activate
              </button>
              <button
                type="button"
                onClick={() => handleBulkAction("deactivate")}
                className="h-[34px] px-3 rounded-full bg-[#F59E0B]/10 border border-[#F59E0B] text-xs font-bold text-[#F59E0B] cursor-pointer"
              >
                Bulk Deactivate
              </button>
              <button
                type="button"
                onClick={() => handleBulkAction("delete")}
                className="h-[34px] px-3 rounded-full bg-[#FF3300]/10 border border-[#FF3300] text-xs font-bold text-[#FF3300] cursor-pointer"
              >
                Bulk Delete
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={() =>
              window.open(
                `/api/admin/project-builder/social-links/export?search=${encodeURIComponent(debouncedSearch)}&projectId=${encodeURIComponent(scopeFilter)}`,
                "_blank"
              )
            }
            className="w-[110px] h-[40px] rounded-full bg-[#F9FAFB] border border-[#9CA3AF] hover:border-[#1877F2] text-xs font-semibold text-[#4D4D4D] flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <span>Export</span>
            <Download className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <SocialLinksTable
        links={links}
        projects={projects}
        selectedIds={selectedIds}
        loading={loading}
        onToggleSelect={(id) =>
          setSelectedIds((prev) =>
            prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
          )
        }
        onToggleSelectAll={() => {
          const allSelected = links.length > 0 && links.every((l) => selectedIds.includes(l.id));
          setSelectedIds(allSelected ? [] : links.map((l) => l.id));
        }}
        onToggleStatus={handleToggleStatus}
        onCommitSn={handleCommitSn}
        onCopyUrl={(url) => {
          navigator.clipboard?.writeText(url).catch(() => {});
          showToast("Link copied to clipboard!");
        }}
        onEdit={(link) => setModalState({ isOpen: true, editing: link })}
        onDuplicate={handleDuplicate}
        onDelete={handleDeleteSingle}
      />

      <AddEditSocialLinkModal
        isOpen={modalState.isOpen}
        editingLink={modalState.editing}
        projects={projects}
        defaultProjectId={scopeFilter}
        onClose={() => setModalState({ isOpen: false, editing: null })}
        onSaved={fetchLinks}
      />
    </div>
  );
};
