"use client";

import React, { useMemo, useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  Download,
  ExternalLink,
  Megaphone,
  Plus,
  Search,
  SquarePen,
  Trash2,
  X,
} from "lucide-react";

export interface HotNewsItem {
  id: string;
  text: string;
  textBn?: string;
  href?: string;
  isActive: boolean;
  sortOrder: number;
  updatedAt: string;
}

// Matches storefront DEFAULT_HOT_NEWS in ckt-frontend/lib/admin-api.ts
// TODO: Replace local state with GET/POST/PATCH/DELETE /api/admin/hot-news when backend is wired.
const INITIAL_HOT_NEWS: HotNewsItem[] = [
  {
    id: "hot-24h-delivery",
    text: "Full Bangladesh 24 Hour Delivery Available",
    textBn: "সারা বাংলাদেশে ২৪ ঘণ্টায় দ্রুত ডেলিভারি সুবিধা",
    href: "/delivery-info",
    isActive: true,
    sortOrder: 0,
    updatedAt: "Dec 22, 2026",
  },
  {
    id: "hot-free-delivery",
    text: "Free Delivery on Orders Over 2000 Tk",
    textBn: "২০০০+ টাকার অর্ডারে সারা দেশে ফ্রি ডেলিভারি",
    href: "/free-delivery",
    isActive: true,
    sortOrder: 1,
    updatedAt: "Dec 22, 2026",
  },
  {
    id: "hot-authentic",
    text: "100% Authentic Electronics & Robotics Components",
    textBn: "১০০% আসল ইলেকট্রনিক্স ও রোবোটিক্স কম্পোনেন্ট",
    href: "/products",
    isActive: true,
    sortOrder: 2,
    updatedAt: "Dec 22, 2026",
  },
];

type StatusFilter = "all" | "active" | "inactive";

interface FormState {
  text: string;
  textBn: string;
  href: string;
  isActive: boolean;
}

const EMPTY_FORM: FormState = {
  text: "",
  textBn: "",
  href: "",
  isActive: true,
};

const formatToday = () =>
  new Date().toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });

export const HotNewsPageContent: React.FC = () => {
  const [items, setItems] = useState<HotNewsItem[]>(INITIAL_HOT_NEWS);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [previewLang, setPreviewLang] = useState<"en" | "bn">("en");

  // Modal state for Create / Edit
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [formError, setFormError] = useState<string | null>(null);

  const orderedItems = useMemo(
    () => [...items].sort((a, b) => a.sortOrder - b.sortOrder),
    [items]
  );

  const activeItems = useMemo(
    () => orderedItems.filter((item) => item.isActive),
    [orderedItems]
  );

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return orderedItems.filter((item) => {
      if (statusFilter === "active" && !item.isActive) return false;
      if (statusFilter === "inactive" && item.isActive) return false;
      if (!q) return true;
      return (
        item.text.toLowerCase().includes(q) ||
        (item.textBn ?? "").toLowerCase().includes(q) ||
        (item.href ?? "").toLowerCase().includes(q) ||
        item.id.toLowerCase().includes(q)
      );
    });
  }, [orderedItems, searchQuery, statusFilter]);

  const openCreateModal = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setFormError(null);
    setIsModalOpen(true);
  };

  const openEditModal = (item: HotNewsItem) => {
    setEditingId(item.id);
    setForm({
      text: item.text,
      textBn: item.textBn ?? "",
      href: item.href ?? "",
      isActive: item.isActive,
    });
    setFormError(null);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingId(null);
    setFormError(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedText = form.text.trim();
    if (!trimmedText) {
      setFormError("English headline text is required.");
      return;
    }

    const trimmedHref = form.href.trim();
    if (
      trimmedHref &&
      !trimmedHref.startsWith("/") &&
      !trimmedHref.startsWith("http://") &&
      !trimmedHref.startsWith("https://")
    ) {
      setFormError(
        "Link URL must start with /, http://, or https:// (or leave blank)."
      );
      return;
    }

    if (editingId) {
      setItems((prev) =>
        prev.map((item) =>
          item.id === editingId
            ? {
                ...item,
                text: trimmedText,
                textBn: form.textBn.trim() || undefined,
                href: trimmedHref || undefined,
                isActive: form.isActive,
                updatedAt: formatToday(),
              }
            : item
        )
      );
    } else {
      const nextSortOrder =
        items.length > 0 ? Math.max(...items.map((i) => i.sortOrder)) + 1 : 0;
      const newItem: HotNewsItem = {
        id: `hot-${Date.now()}`,
        text: trimmedText,
        textBn: form.textBn.trim() || undefined,
        href: trimmedHref || undefined,
        isActive: form.isActive,
        sortOrder: nextSortOrder,
        updatedAt: formatToday(),
      };
      setItems((prev) => [...prev, newItem]);
    }

    closeModal();
  };

  const handleToggleActive = (id: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, isActive: !item.isActive, updatedAt: formatToday() }
          : item
      )
    );
  };

  const handleDelete = (id: string) => {
    setItems((prev) =>
      prev
        .filter((item) => item.id !== id)
        .map((item, idx) => ({ ...item, sortOrder: idx }))
    );
  };

  const handleMove = (id: string, direction: "up" | "down") => {
    const idx = orderedItems.findIndex((item) => item.id === id);
    if (idx === -1) return;
    const swapIdx = direction === "up" ? idx - 1 : idx + 1;
    if (swapIdx < 0 || swapIdx >= orderedItems.length) return;

    const copy = [...orderedItems];
    const temp = copy[idx];
    copy[idx] = copy[swapIdx];
    copy[swapIdx] = temp;
    setItems(copy.map((item, i) => ({ ...item, sortOrder: i })));
  };

  const handleExportCsv = () => {
    const headers = [
      "ID",
      "Sort Order",
      "Text (EN)",
      "Text (BN)",
      "Link URL",
      "Status",
      "Updated At",
    ];
    const rows = filteredItems.map((item) => [
      item.id,
      item.sortOrder,
      `"${item.text.replace(/"/g, '""')}"`,
      `"${(item.textBn ?? "").replace(/"/g, '""')}"`,
      `"${(item.href ?? "").replace(/"/g, '""')}"`,
      item.isActive ? "Active" : "Inactive",
      `"${item.updatedAt}"`,
    ]);
    const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "topbar-hot-news.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="w-full space-y-5">
      {/* Page Header */}
      <div className="bg-white border border-[#E2E8F0] rounded-[6px] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-[6px] bg-[#0C3B79] text-white flex items-center justify-center shrink-0">
            <Megaphone className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-[18px] font-bold text-[#0F172A] leading-tight">
              Topbar Hot News (Marquee)
            </h1>
            <p className="text-[12.5px] text-[#64748B] mt-0.5">
              Manage announcements scrolling inside the storefront topbar
              marquee (<code className="text-[11px] bg-slate-100 px-1.5 py-0.5 rounded">animate-topbar-marquee</code>).
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handleExportCsv}
            className="h-[38px] px-4 rounded-full bg-[#F9FAFB] border border-[#CBD5E1] hover:bg-slate-100 text-[13px] font-medium text-[#4D4D4D] flex items-center gap-2 cursor-pointer transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>Export</span>
          </button>
          <button
            type="button"
            onClick={openCreateModal}
            className="h-[38px] px-4 rounded-full bg-[#1877F2] hover:bg-[#1464CC] text-white text-[13px] font-semibold flex items-center gap-1.5 cursor-pointer transition-colors shadow-2xs"
          >
            <Plus className="w-4 h-4" />
            <span>Add News</span>
          </button>
        </div>
      </div>

      {/* Live Storefront Marquee Preview */}
      <div className="bg-white border border-[#E2E8F0] rounded-[6px] overflow-hidden">
        <div className="px-4 py-2.5 border-b border-[#E2E8F0] flex items-center justify-between gap-3 bg-[#F9FAFB]">
          <span className="text-[12px] font-semibold text-[#475569]">
            Live Storefront Preview ({activeItems.length} active)
          </span>
          <div className="inline-flex items-center rounded-full bg-white border border-[#CBD5E1] p-0.5 text-[11px] font-semibold">
            <button
              type="button"
              onClick={() => setPreviewLang("en")}
              className={`px-2.5 py-0.5 rounded-full cursor-pointer transition-colors ${
                previewLang === "en"
                  ? "bg-[#1877F2] text-white"
                  : "text-[#64748B] hover:text-[#0F172A]"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setPreviewLang("bn")}
              className={`px-2.5 py-0.5 rounded-full cursor-pointer transition-colors ${
                previewLang === "bn"
                  ? "bg-[#1877F2] text-white"
                  : "text-[#64748B] hover:text-[#0F172A]"
              }`}
            >
              BN
            </button>
          </div>
        </div>
        <div className="bg-[#0C3B79] h-[44px] px-5 flex items-center overflow-x-auto no-scrollbar">
          {activeItems.length === 0 ? (
            <span className="text-[13px] text-white/70 italic">
              No active announcements to display in storefront marquee.
            </span>
          ) : (
            <div className="flex items-center gap-6 whitespace-nowrap text-[14px] font-bold text-white">
              {activeItems.map((item) => {
                const label =
                  previewLang === "bn" && item.textBn ? item.textBn : item.text;
                return (
                  <span key={item.id} className="inline-flex items-center gap-6">
                    <span>{label}</span>
                    <span className="text-white/50 select-none">•</span>
                  </span>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="bg-white border border-[#E2E8F0] rounded-[6px] p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-[460px]">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by English text, Bengali text, or link..."
            className="w-full h-[38px] pl-4 pr-10 rounded-full bg-[#F9FAFB] border border-[#CBD5E1] text-[13px] text-[#334155] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#1877F2]"
          />
          <Search className="w-4 h-4 text-[#64748B] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {(["all", "active", "inactive"] as StatusFilter[]).map((status) => {
            const isSelected = statusFilter === status;
            const count =
              status === "all"
                ? items.length
                : items.filter((i) =>
                    status === "active" ? i.isActive : !i.isActive
                  ).length;
            return (
              <button
                key={status}
                type="button"
                onClick={() => setStatusFilter(status)}
                className={`h-[34px] px-4 rounded-full text-[12px] font-semibold capitalize border cursor-pointer transition-colors flex items-center gap-1.5 ${
                  isSelected
                    ? "bg-[#1877F2] text-white border-[#1877F2]"
                    : "bg-[#F9FAFB] text-[#4D4D4D] border-[#CBD5E1] hover:bg-slate-100"
                }`}
              >
                <span>{status}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                    isSelected ? "bg-white/20 text-white" : "bg-slate-200/80 text-[#64748B]"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* CRUD Table */}
      <div className="w-full overflow-x-auto pb-2">
        <div className="min-w-[820px] space-y-0 divide-y divide-slate-200">
          <div className="h-[42px] bg-[#F9FAFB] border border-slate-200 rounded-[2px] px-4 grid grid-cols-[64px_1fr_180px_110px_110px_110px] items-center gap-3 text-[13px] font-semibold text-[#4D4D4D]">
            <span className="text-center">Order</span>
            <span>Headline (EN / BN)</span>
            <span>Link URL</span>
            <span className="text-center">Updated</span>
            <span className="text-center">Status</span>
            <span className="text-center">Action</span>
          </div>

          {filteredItems.length === 0 ? (
            <div className="h-[130px] bg-white border border-[#E2E8F0] rounded-[5px] flex items-center justify-center text-sm text-[#64748B]">
              No hot news announcements match your filter.
            </div>
          ) : (
            filteredItems.map((item) => {
              const globalIdx = orderedItems.findIndex((i) => i.id === item.id);
              return (
                <div
                  key={item.id}
                  className="min-h-[82px] bg-white border border-[#E2E8F0] rounded-[5px] px-4 py-3 grid grid-cols-[64px_1fr_180px_110px_110px_110px] items-center gap-3 hover:border-[#CBD5E1] transition-colors"
                >
                  {/* Order Controls */}
                  <div className="flex flex-col items-center justify-center gap-0.5">
                    <button
                      type="button"
                      disabled={globalIdx === 0}
                      onClick={() => handleMove(item.id, "up")}
                      className="w-6 h-5 rounded hover:bg-slate-100 disabled:opacity-30 flex items-center justify-center text-[#475569] cursor-pointer disabled:cursor-not-allowed"
                      title="Move up"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-[11px] font-bold text-[#64748B]">
                      {globalIdx + 1}
                    </span>
                    <button
                      type="button"
                      disabled={globalIdx === orderedItems.length - 1}
                      onClick={() => handleMove(item.id, "down")}
                      className="w-6 h-5 rounded hover:bg-slate-100 disabled:opacity-30 flex items-center justify-center text-[#475569] cursor-pointer disabled:cursor-not-allowed"
                      title="Move down"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* EN / BN Headlines */}
                  <div className="min-w-0 pr-2">
                    <p className="text-[13.5px] font-semibold text-[#1E293B] truncate">
                      {item.text}
                    </p>
                    {item.textBn ? (
                      <p className="text-[12px] text-[#64748B] mt-0.5 truncate">
                        {item.textBn}
                      </p>
                    ) : (
                      <p className="text-[11px] text-[#94A3B8] italic mt-0.5">
                        No Bengali translation
                      </p>
                    )}
                  </div>

                  {/* Href */}
                  <div className="min-w-0">
                    {item.href ? (
                      <span className="inline-flex items-center gap-1 text-[12px] font-medium text-[#1877F2] truncate max-w-full">
                        <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">{item.href}</span>
                      </span>
                    ) : (
                      <span className="text-[12px] text-[#94A3B8]">—</span>
                    )}
                  </div>

                  {/* Updated At */}
                  <div className="text-center text-[12px] text-[#64748B]">
                    {item.updatedAt}
                  </div>

                  {/* Active Toggle */}
                  <div className="flex justify-center">
                    <button
                      type="button"
                      role="switch"
                      aria-checked={item.isActive}
                      aria-label={`Toggle ${item.text}`}
                      onClick={() => handleToggleActive(item.id)}
                      className="relative w-[64px] h-[28px] rounded-full bg-white border border-[#94A3B8] p-0.5 cursor-pointer transition-colors"
                    >
                      <span
                        className={`block w-[22px] h-[22px] rounded-full border border-[#E5E5E5] transition-transform duration-200 ${
                          item.isActive
                            ? "translate-x-[36px] bg-[#25D366]"
                            : "translate-x-0 bg-[#9CA3AF]"
                        }`}
                      />
                    </button>
                  </div>

                  {/* Edit / Delete */}
                  <div className="flex items-center justify-center gap-2">
                    <button
                      type="button"
                      onClick={() => openEditModal(item)}
                      className="w-[30px] h-[30px] rounded-[5px] bg-[#F8F6F6] hover:bg-blue-50 text-[#4D4D4D] hover:text-[#1877F2] flex items-center justify-center cursor-pointer transition-colors"
                      title="Edit announcement"
                    >
                      <SquarePen className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(item.id)}
                      className="w-[30px] h-[30px] rounded-[5px] bg-[#F8F6F6] hover:bg-red-50 text-[#4D4D4D] hover:text-red-600 flex items-center justify-center cursor-pointer transition-colors"
                      title="Delete announcement"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Create / Edit Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[1px] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="hot-news-modal-title"
        >
          <div className="w-full max-w-[520px] bg-white rounded-[8px] border border-[#E2E8F0] shadow-xl overflow-hidden">
            <div className="px-5 py-3.5 border-b border-[#E2E8F0] flex items-center justify-between bg-[#F9FAFB]">
              <h2
                id="hot-news-modal-title"
                className="text-[15px] font-bold text-[#0F172A]"
              >
                {editingId ? "Edit Hot News Announcement" : "Add Hot News Announcement"}
              </h2>
              <button
                type="button"
                onClick={closeModal}
                className="p-1 rounded hover:bg-slate-200 text-[#64748B] cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-5 space-y-4">
              {formError && (
                <div className="text-[12px] text-red-700 bg-red-50 border border-red-200 rounded-[5px] px-3 py-2">
                  {formError}
                </div>
              )}

              <div className="space-y-1.5">
                <label className="text-[12.5px] font-semibold text-[#334155]">
                  Headline Text (English) <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={form.text}
                  onChange={(e) => setForm((f) => ({ ...f, text: e.target.value }))}
                  placeholder="e.g. Free Delivery on Orders Over 2000 Tk"
                  className="w-full h-[38px] px-3 rounded-[5px] border border-[#CBD5E1] text-[13px] text-[#0F172A] focus:outline-none focus:border-[#1877F2]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[12.5px] font-semibold text-[#334155]">
                  Headline Text (Bengali)
                </label>
                <input
                  type="text"
                  value={form.textBn}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, textBn: e.target.value }))
                  }
                  placeholder="e.g. ২০০০+ টাকার অর্ডারে সারা দেশে ফ্রি ডেলিভারি"
                  className="w-full h-[38px] px-3 rounded-[5px] border border-[#CBD5E1] text-[13px] text-[#0F172A] focus:outline-none focus:border-[#1877F2]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[12.5px] font-semibold text-[#334155]">
                  Link URL (Optional)
                </label>
                <input
                  type="text"
                  value={form.href}
                  onChange={(e) => setForm((f) => ({ ...f, href: e.target.value }))}
                  placeholder="/free-delivery or https://..."
                  className="w-full h-[38px] px-3 rounded-[5px] border border-[#CBD5E1] text-[13px] text-[#0F172A] focus:outline-none focus:border-[#1877F2]"
                />
              </div>

              <label className="flex items-center gap-2.5 text-[13px] text-[#334155] cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={form.isActive}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, isActive: e.target.checked }))
                  }
                  className="w-4 h-4 accent-[#1877F2]"
                />
                <span>Show immediately in storefront marquee</span>
              </label>

              <div className="pt-2 flex items-center justify-end gap-2.5 border-t border-[#E2E8F0]">
                <button
                  type="button"
                  onClick={closeModal}
                  className="h-[36px] px-4 rounded-full border border-[#CBD5E1] text-[13px] font-medium text-[#475569] hover:bg-slate-100 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="h-[36px] px-5 rounded-full bg-[#1877F2] hover:bg-[#1464CC] text-white text-[13px] font-semibold cursor-pointer"
                >
                  {editingId ? "Save Changes" : "Create News"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
