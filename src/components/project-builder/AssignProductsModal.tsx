"use client";

import React, { useEffect, useState } from "react";
import { Check, Search, X } from "lucide-react";
import { CatalogProductOption } from "./types";

interface AssignProductsModalProps {
  isOpen: boolean;
  slotName: string;
  existingProductIds: string[];
  onClose: () => void;
  onAssign: (productIds: string[]) => Promise<void>;
}

export const AssignProductsModal: React.FC<AssignProductsModalProps> = ({
  isOpen,
  slotName,
  existingProductIds,
  onClose,
  onAssign,
}) => {
  const [search, setSearch] = useState("");
  const [catalog, setCatalog] = useState<CatalogProductOption[]>([]);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setSelectedIds([]);
    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await fetch(
          `/api/admin/project-builder/catalog-products?search=${encodeURIComponent(search)}`
        );
        const data = await res.json();
        setCatalog(data.products ?? []);
      } finally {
        setLoading(false);
      }
    }, 200);
    return () => clearTimeout(timer);
  }, [isOpen, search]);

  if (!isOpen) return null;

  const toggleProduct = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleConfirm = async () => {
    if (selectedIds.length === 0) return;
    setSaving(true);
    try {
      await onAssign(selectedIds);
      onClose();
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
      <div className="bg-white w-full max-w-[720px] rounded-[6px] border border-[#9CA3AF] shadow-xl flex flex-col max-h-[85vh] overflow-hidden">
        {/* Header */}
        <div className="px-5 py-3.5 bg-[#F1F4F7] border-b border-[#E2E8F0] flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-[#1877F2]">
              Assign Products to &ldquo;{slotName}&rdquo;
            </h3>
            <p className="text-xs text-[#4D4D4D]">
              Select catalog products to make available in this component slot.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-black/5 text-[#4D4D4D] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search */}
        <div className="p-4 border-b border-[#E2E8F0]">
          <div className="relative">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search catalog by product name, SKU, #P-ID, or category..."
              className="w-full h-[40px] rounded-full bg-[#F9FAFB] border border-[#9CA3AF] pl-4 pr-10 text-xs text-[#4D4D4D] focus:outline-none focus:border-[#1877F2]"
            />
            <Search className="w-4 h-4 text-[#9CA3AF] absolute right-3.5 top-1/2 -translate-y-1/2" />
          </div>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-2">
          {loading ? (
            <div className="text-center py-8 text-xs text-[#9CA3AF]">Loading catalog...</div>
          ) : catalog.length === 0 ? (
            <div className="text-center py-8 text-xs text-[#9CA3AF]">No matching products found.</div>
          ) : (
            catalog.map((p) => {
              const alreadyLinked = existingProductIds.includes(p.id);
              const isChecked = selectedIds.includes(p.id);
              return (
                <button
                  key={p.id}
                  type="button"
                  disabled={alreadyLinked}
                  onClick={() => toggleProduct(p.id)}
                  className={`w-full p-2.5 rounded-[5px] border flex items-center gap-3 text-left transition-colors ${
                    alreadyLinked
                      ? "bg-[#F9FAFB] border-[#E2E8F0] opacity-60 cursor-not-allowed"
                      : isChecked
                      ? "bg-[#E2EDF4]/60 border-[#1877F2] cursor-pointer"
                      : "bg-white border-[#E2E8F0] hover:border-[#1877F2] cursor-pointer"
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded border flex items-center justify-center shrink-0 ${
                      alreadyLinked || isChecked
                        ? "bg-[#1877F2] border-[#1877F2] text-white"
                        : "border-[#9CA3AF] bg-white"
                    }`}
                  >
                    {(alreadyLinked || isChecked) && <Check className="w-3.5 h-3.5" />}
                  </div>
                  <div className="w-12 h-12 rounded bg-[#F1F4F7] overflow-hidden shrink-0">
                    {p.thumbnail && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={p.thumbnail} alt={p.name} className="w-full h-full object-cover" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-[#1877F2]">{p.code}</span>
                      <span className="text-xs font-bold text-[#4D4D4D] truncate">{p.name}</span>
                    </div>
                    <p className="text-[11px] text-[#9CA3AF] truncate">
                      {p.categoryPath} • SKU: {p.sku}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-xs font-bold text-[#4D4D4D]">{p.salePrice} ৳</p>
                    <p className={`text-[11px] font-semibold ${p.stockQty > 0 ? "text-[#25D366]" : "text-[#FF3300]"}`}>
                      {alreadyLinked ? "Linked" : `Stock: ${p.stockQty}`}
                    </p>
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="px-5 py-3 bg-[#F1F4F7] border-t border-[#E2E8F0] flex items-center justify-between">
          <span className="text-xs font-semibold text-[#4D4D4D]">
            {selectedIds.length} product(s) selected
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="h-[38px] px-5 rounded-full bg-white border border-[#9CA3AF] text-xs font-semibold text-[#4D4D4D] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleConfirm}
              disabled={selectedIds.length === 0 || saving}
              className="h-[38px] px-6 rounded-full bg-[#1877F2] text-white text-xs font-bold disabled:opacity-50 cursor-pointer"
            >
              {saving ? "Assigning..." : "Assign Selected"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
