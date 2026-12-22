"use client";

import React, { useMemo, useState } from "react";
import {
  CheckCircle2,
  ExternalLink,
  Eye,
  LayoutTemplate,
  Pencil,
  Plus,
  Search,
  Trash2,
  X,
} from "lucide-react";
import { TablePaginationFooter } from "@/components/dashboard/TablePaginationFooter";

type LandingPageStatus = "Published" | "Draft";

interface LandingPageRecord {
  id: string;
  title: string;
  slug: string;
  linkedProduct: string;
  status: LandingPageStatus;
  views: number;
  conversions: number;
  updatedAt: string;
}

// TODO: Replace local mock state with GET/POST/PATCH/DELETE /api/admin/landing-pages when backend is wired.
const INITIAL_PAGES: LandingPageRecord[] = [
  {
    id: "LP-101",
    title: "ESP32 Smart Home Starter Kit Offer",
    slug: "/offer/esp32-smart-home-kit",
    linkedProduct: "ESP32 DevKit V1 + Sensor Bundle",
    status: "Published",
    views: 4820,
    conversions: 194,
    updatedAt: "Today, 11:20 AM",
  },
  {
    id: "LP-102",
    title: "Arduino Robotics Bootcamp Combo",
    slug: "/offer/arduino-robotics-combo",
    linkedProduct: "Arduino Uno R3 + L298N Chassis Kit",
    status: "Published",
    views: 3290,
    conversions: 118,
    updatedAt: "Yesterday",
  },
  {
    id: "LP-103",
    title: "Winter Drone Battery Clearance",
    slug: "/offer/lipo-battery-sale",
    linkedProduct: "11.1V 2200mAh 3S LiPo Pack",
    status: "Draft",
    views: 0,
    conversions: 0,
    updatedAt: "Dec 20, 2026",
  },
];

function slugify(value: string): string {
  return (
    "/offer/" +
    value
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-")
  );
}

export const LandingPagesContent: React.FC = () => {
  const [pages, setPages] = useState<LandingPageRecord[]>(INITIAL_PAGES);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<"All" | LandingPageStatus>(
    "All"
  );
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [linkedProduct, setLinkedProduct] = useState("");
  const [status, setStatus] = useState<LandingPageStatus>("Draft");
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2500);
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return pages.filter((p) => {
      if (statusFilter !== "All" && p.status !== statusFilter) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.slug.toLowerCase().includes(q) ||
        p.linkedProduct.toLowerCase().includes(q)
      );
    });
  }, [pages, search, statusFilter]);

  const totalRecords = filtered.length;
  const totalPages = Math.max(1, Math.ceil(totalRecords / pageSize));
  const safeCurrentPage = Math.min(currentPage, totalPages);
  const paginatedPages = useMemo(() => {
    const start = (safeCurrentPage - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, safeCurrentPage, pageSize]);

  const openCreate = () => {
    setEditingId(null);
    setTitle("");
    setSlug("");
    setLinkedProduct("");
    setStatus("Draft");
    setModalOpen(true);
  };

  const openEdit = (page: LandingPageRecord) => {
    setEditingId(page.id);
    setTitle(page.title);
    setSlug(page.slug);
    setLinkedProduct(page.linkedProduct);
    setStatus(page.status);
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      showToast("Landing page title is required.");
      return;
    }
    const finalSlug = slug.trim() || slugify(title);
    if (editingId) {
      setPages((prev) =>
        prev.map((p) =>
          p.id === editingId
            ? {
                ...p,
                title: title.trim(),
                slug: finalSlug,
                linkedProduct: linkedProduct.trim(),
                status,
                updatedAt: "Just now",
              }
            : p
        )
      );
      showToast("Landing page updated (local preview).");
    } else {
      setPages((prev) => [
        {
          id: `LP-${101 + prev.length}`,
          title: title.trim(),
          slug: finalSlug,
          linkedProduct: linkedProduct.trim() || "General Campaign",
          status,
          views: 0,
          conversions: 0,
          updatedAt: "Just now",
        },
        ...prev,
      ]);
      showToast("Landing page created (local preview).");
    }
    setModalOpen(false);
  };

  const handleToggleStatus = (page: LandingPageRecord) => {
    const next: LandingPageStatus =
      page.status === "Published" ? "Draft" : "Published";
    setPages((prev) =>
      prev.map((p) =>
        p.id === page.id ? { ...p, status: next, updatedAt: "Just now" } : p
      )
    );
    showToast(`${page.id} set to ${next}.`);
  };

  const handleDelete = (id: string) => {
    setPages((prev) => prev.filter((p) => p.id !== id));
    showToast(`Deleted ${id}.`);
  };

  return (
    <div className="w-full max-w-[1344px] mx-auto space-y-4 pb-8">
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-[#0C3B79] text-white px-4 py-2 text-xs font-semibold shadow-lg">
          <CheckCircle2 className="w-4 h-4 text-emerald-300" />
          <span>{toast}</span>
        </div>
      )}

      {/* Header */}
      <div className="bg-white border border-[#E2E8F0] rounded-[6px] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 shadow-xs">
        <div>
          <div className="flex items-center gap-2 text-[11px] font-semibold text-[#64748B] uppercase tracking-wider">
            <span>Campaigns</span>
            <span>/</span>
            <span className="text-[#1877F2]">Landing Page</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-[#0C3B79] tracking-tight mt-0.5 flex items-center gap-2">
            <LayoutTemplate className="w-6 h-6 text-[#1877F2]" />
            <span>Landing Pages</span>
          </h1>
          <p className="text-xs sm:text-sm text-[#64748B] mt-0.5">
            Create and manage campaign landing pages linked to featured products
            and bundle offers.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="h-[38px] px-5 rounded-full bg-[#1877F2] hover:bg-[#166FE5] text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Create Landing Page</span>
        </button>
      </div>

      {/* Filter Bar */}
      <div className="bg-white border border-[#CBD5E1] rounded-[6px] p-3 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-between gap-3 shadow-xs">
        <div className="relative flex-1 min-w-[220px]">
          <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
            placeholder="Search by title, slug, or linked product..."
            className="w-full h-[38px] pl-10 pr-4 rounded-full bg-[#F9FAFB] border border-slate-200 text-xs text-[#334155] focus:outline-none focus:border-[#1877F2] hover:border-[#1877F2]/70 transition-colors"
          />
        </div>

        <div className="flex items-center gap-2">
          {(["All", "Published", "Draft"] as const).map((tab) => {
            const active = statusFilter === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => {
                  setStatusFilter(tab);
                  setCurrentPage(1);
                }}
                className={`h-[32px] px-4 rounded-full text-xs font-semibold border cursor-pointer ${
                  active
                    ? "bg-[#1877F2] border-[#1877F2] text-white"
                    : "bg-white border-[#CBD5E1] text-[#475569] hover:bg-slate-50"
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>
      </div>

      {/* Table */}
      <div className="bg-white border border-[#CBD5E1] rounded-[6px] overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs min-w-[780px]">
            <thead>
              <tr className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-[11px] font-bold text-[#64748B] uppercase">
                <th className="py-3 px-4">ID</th>
                <th className="py-3 px-4">Page Title &amp; Slug</th>
                <th className="py-3 px-4">Linked Product / Offer</th>
                <th className="py-3 px-4 text-right">Views</th>
                <th className="py-3 px-4 text-right">Orders</th>
                <th className="py-3 px-4 text-center">Status</th>
                <th className="py-3 px-4 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E8F0]">
              {paginatedPages.map((page) => (
                <tr key={page.id} className="hover:bg-slate-50">
                  <td className="py-3 px-4 font-mono font-bold text-[#0C3B79]">
                    {page.id}
                  </td>
                  <td className="py-3 px-4">
                    <div className="font-bold text-[#1E293B]">{page.title}</div>
                    <div className="text-[11px] font-mono text-[#64748B]">
                      {page.slug}
                    </div>
                  </td>
                  <td className="py-3 px-4 text-[#475569]">
                    {page.linkedProduct}
                  </td>
                  <td className="py-3 px-4 text-right font-semibold text-[#334155]">
                    {page.views.toLocaleString("en-US")}
                  </td>
                  <td className="py-3 px-4 text-right font-bold text-emerald-700">
                    {page.conversions}
                  </td>
                  <td className="py-3 px-4 text-center">
                    <button
                      type="button"
                      onClick={() => handleToggleStatus(page)}
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border cursor-pointer ${
                        page.status === "Published"
                          ? "bg-emerald-50 border-emerald-300 text-emerald-700"
                          : "bg-slate-100 border-slate-300 text-slate-600"
                      }`}
                    >
                      {page.status}
                    </button>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center justify-center gap-1.5">
                      <button
                        type="button"
                        onClick={() =>
                          showToast(`Preview link: ${page.slug} (local preview)`)
                        }
                        title="Preview"
                        className="w-7 h-7 rounded-full border border-[#CBD5E1] bg-white text-[#475569] hover:text-[#1877F2] flex items-center justify-center cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => openEdit(page)}
                        title="Edit"
                        className="w-7 h-7 rounded-full border border-[#CBD5E1] bg-white text-[#475569] hover:text-[#1877F2] flex items-center justify-center cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          showToast(`Storefront URL copied: ${page.slug}`)
                        }
                        title="Open URL"
                        className="w-7 h-7 rounded-full border border-[#CBD5E1] bg-white text-[#475569] hover:text-[#1877F2] flex items-center justify-center cursor-pointer"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(page.id)}
                        title="Delete"
                        className="w-7 h-7 rounded-full border border-[#CBD5E1] bg-white text-red-500 hover:bg-red-50 flex items-center justify-center cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Common Pagination Bar */}
      <TablePaginationFooter
        selectedCount={0}
        currentPage={safeCurrentPage}
        totalPages={totalPages}
        pageSize={pageSize}
        totalRecords={totalRecords}
        onPageChange={(page) =>
          setCurrentPage(Math.min(Math.max(1, page), totalPages))
        }
        onPageSizeChange={(size) => {
          setPageSize(size);
          setCurrentPage(1);
        }}
        onExportClick={() =>
          showToast(`Exported ${totalRecords} landing page(s) (local preview).`)
        }
      />

      {/* Create / Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <form
            onSubmit={handleSave}
            className="w-full max-w-md bg-white rounded-[8px] border border-[#CBD5E1] shadow-2xl overflow-hidden"
          >
            <div className="px-5 py-3.5 bg-[#0C3B79] text-white flex items-center justify-between">
              <span className="font-bold text-sm">
                {editingId ? `Edit ${editingId}` : "Create Landing Page"}
              </span>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="p-1 rounded-full hover:bg-white/15 cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 space-y-3.5">
              <div>
                <label className="block text-xs font-bold text-[#334155] mb-1">
                  Page Title *
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. ESP32 Starter Kit Flash Offer"
                  className="w-full h-[38px] px-3 rounded-[5px] bg-[#F9FAFB] border border-slate-200 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#334155] mb-1">
                  URL Slug
                </label>
                <input
                  type="text"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value)}
                  placeholder={slugify(title || "campaign-offer")}
                  className="w-full h-[38px] px-3 rounded-[5px] bg-[#F9FAFB] border border-slate-200 text-xs font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#334155] mb-1">
                  Linked Product / Combo
                </label>
                <input
                  type="text"
                  value={linkedProduct}
                  onChange={(e) => setLinkedProduct(e.target.value)}
                  placeholder="e.g. ESP32 DevKit V1 Bundle"
                  className="w-full h-[38px] px-3 rounded-[5px] bg-[#F9FAFB] border border-slate-200 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-[#334155] mb-1">
                  Status
                </label>
                <select
                  value={status}
                  onChange={(e) =>
                    setStatus(e.target.value as LandingPageStatus)
                  }
                  className="w-full h-[38px] px-3 rounded-[5px] bg-[#F9FAFB] border border-slate-200 text-sm"
                >
                  <option value="Draft">Draft</option>
                  <option value="Published">Published</option>
                </select>
              </div>
              <div className="flex justify-end gap-2 pt-2 border-t border-gray-200">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="h-[36px] px-4 rounded-full bg-[#E2E8F0] text-[#4D4D4D] text-xs font-bold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="h-[36px] px-5 rounded-full bg-[#1877F2] text-white text-xs font-bold cursor-pointer"
                >
                  {editingId ? "Save Changes" : "Create Page"}
                </button>
              </div>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
