"use client";

import React, { useEffect, useState } from "react";
import { Plus, Trash2, X } from "lucide-react";
import { BuildProject, BundleDiscountType, ProjectFrontConfig } from "./types";

interface EditFrontSideModalProps {
  isOpen: boolean;
  project: BuildProject | null;
  onClose: () => void;
  onSave: (projectId: string, config: ProjectFrontConfig) => Promise<void>;
}

export const EditFrontSideModal: React.FC<EditFrontSideModalProps> = ({
  isOpen,
  project,
  onClose,
  onSave,
}) => {
  const [heroTitle, setHeroTitle] = useState("");
  const [heroSubtitle, setHeroSubtitle] = useState("");
  const [bannerImageUrl, setBannerImageUrl] = useState("");
  const [guideSteps, setGuideSteps] = useState<string[]>([]);
  const [bundleDiscountType, setBundleDiscountType] = useState<BundleDiscountType>("NONE");
  const [bundleDiscountValue, setBundleDiscountValue] = useState<number>(0);
  const [hideOutOfStock, setHideOutOfStock] = useState(false);
  const [allowSaveShareBuild, setAllowSaveShareBuild] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!isOpen || !project) return;
    const fc = project.frontConfig;
    setHeroTitle(fc.heroTitle);
    setHeroSubtitle(fc.heroSubtitle);
    setBannerImageUrl(fc.bannerImageUrl);
    setGuideSteps(fc.guideSteps.length > 0 ? fc.guideSteps : [""]);
    setBundleDiscountType(fc.bundleDiscountType);
    setBundleDiscountValue(fc.bundleDiscountValue);
    setHideOutOfStock(fc.hideOutOfStock);
    setAllowSaveShareBuild(fc.allowSaveShareBuild);
  }, [isOpen, project]);

  if (!isOpen || !project) return null;

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onSave(project.id, {
        heroTitle: heroTitle.trim() || `Build Your Custom ${project.name}`,
        heroSubtitle: heroSubtitle.trim(),
        bannerImageUrl: bannerImageUrl.trim(),
        guideSteps: guideSteps.map((s) => s.trim()).filter(Boolean),
        bundleDiscountType,
        bundleDiscountValue: bundleDiscountType === "NONE" ? 0 : Math.max(0, Number(bundleDiscountValue) || 0),
        hideOutOfStock,
        allowSaveShareBuild,
      });
      onClose();
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs">
      <form
        onSubmit={handleSave}
        className="bg-white w-full max-w-[700px] rounded-[6px] border border-slate-200 shadow-xl flex flex-col max-h-[88vh] overflow-hidden"
      >
        <div className="px-5 py-3.5 bg-[#F1F4F7] border-b border-[#E2E8F0] flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-[#1877F2]">
              Edit Front Side — {project.name}
            </h3>
            <p className="text-xs text-[#4D4D4D]">
              Configure storefront presentation, bundle discount, and stock/share rules.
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

        <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-4">
          {/* Hero Presentation */}
          <div className="bg-[#F1F4F7] rounded-[5px] p-4 flex flex-col gap-3">
            <h4 className="text-xs font-bold uppercase text-[#4D4D4D]">Storefront Hero</h4>
            <div>
              <label className="block text-xs font-semibold text-[#4D4D4D] mb-1">Hero Title</label>
              <input
                type="text"
                value={heroTitle}
                onChange={(e) => setHeroTitle(e.target.value)}
                className="w-full h-[38px] px-3 rounded-[4px] bg-white border border-slate-200 text-xs text-[#4D4D4D]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#4D4D4D] mb-1">Hero Subtitle</label>
              <textarea
                rows={2}
                value={heroSubtitle}
                onChange={(e) => setHeroSubtitle(e.target.value)}
                className="w-full p-2.5 rounded-[4px] bg-white border border-slate-200 text-xs text-[#4D4D4D]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#4D4D4D] mb-1">Banner Image URL (Optional)</label>
              <input
                type="text"
                value={bannerImageUrl}
                onChange={(e) => setBannerImageUrl(e.target.value)}
                placeholder="https://..."
                className="w-full h-[38px] px-3 rounded-[4px] bg-white border border-slate-200 text-xs text-[#4D4D4D]"
              />
            </div>
          </div>

          {/* Bundle Discount */}
          <div className="bg-[#F1F4F7] rounded-[5px] p-4 flex flex-col gap-3">
            <h4 className="text-xs font-bold uppercase text-[#4D4D4D]">Complete Build Bundle Discount</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#4D4D4D] mb-1">Discount Type</label>
                <select
                  value={bundleDiscountType}
                  onChange={(e) => setBundleDiscountType(e.target.value as BundleDiscountType)}
                  className="w-full h-[38px] px-3 rounded-[4px] bg-white border border-slate-200 text-xs font-semibold text-[#4D4D4D]"
                >
                  <option value="NONE">None (Sum individual prices)</option>
                  <option value="PERCENT">Percentage (%)</option>
                  <option value="FIXED">Fixed Amount (৳)</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#4D4D4D] mb-1">
                  Discount Value {bundleDiscountType === "PERCENT" ? "(%)" : bundleDiscountType === "FIXED" ? "(৳)" : ""}
                </label>
                <input
                  type="number"
                  min={0}
                  disabled={bundleDiscountType === "NONE"}
                  value={bundleDiscountValue}
                  onChange={(e) => setBundleDiscountValue(Number(e.target.value))}
                  className="w-full h-[38px] px-3 rounded-[4px] bg-white border border-slate-200 text-xs text-[#4D4D4D] disabled:opacity-50"
                />
              </div>
            </div>
          </div>

          {/* Visibility & Share Controls */}
          <div className="bg-[#F1F4F7] rounded-[5px] p-4 flex flex-col gap-2.5">
            <h4 className="text-xs font-bold uppercase text-[#4D4D4D]">Storefront Behavior</h4>
            <label className="flex items-center justify-between bg-white px-3 py-2.5 rounded-[4px] border border-[#E2E8F0] cursor-pointer">
              <span className="text-xs font-semibold text-[#4D4D4D]">
                Auto-hide Out of Stock products on storefront
              </span>
              <input
                type="checkbox"
                checked={hideOutOfStock}
                onChange={(e) => setHideOutOfStock(e.target.checked)}
                className="w-4 h-4 accent-[#1877F2]"
              />
            </label>
            <label className="flex items-center justify-between bg-white px-3 py-2.5 rounded-[4px] border border-[#E2E8F0] cursor-pointer">
              <span className="text-xs font-semibold text-[#4D4D4D]">
                Allow customers to Save &amp; Share custom builds
              </span>
              <input
                type="checkbox"
                checked={allowSaveShareBuild}
                onChange={(e) => setAllowSaveShareBuild(e.target.checked)}
                className="w-4 h-4 accent-[#1877F2]"
              />
            </label>
          </div>

          {/* Guide Steps */}
          <div className="bg-[#F1F4F7] rounded-[5px] p-4 flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold uppercase text-[#4D4D4D]">Builder Guide Steps</h4>
              <button
                type="button"
                onClick={() => setGuideSteps((prev) => [...prev, ""])}
                className="text-xs font-bold text-[#1877F2] flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Add Step
              </button>
            </div>
            {guideSteps.map((step, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <span className="text-xs font-bold text-[#4D4D4D] w-5">{idx + 1}.</span>
                <input
                  type="text"
                  value={step}
                  onChange={(e) => {
                    const next = [...guideSteps];
                    next[idx] = e.target.value;
                    setGuideSteps(next);
                  }}
                  className="flex-1 h-[34px] px-3 rounded-[4px] bg-white border border-slate-200 text-xs text-[#4D4D4D]"
                />
                <button
                  type="button"
                  onClick={() => setGuideSteps((prev) => prev.filter((_, i) => i !== idx))}
                  className="p-1.5 text-[#FF3300] cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="px-5 py-3 bg-[#F1F4F7] border-t border-[#E2E8F0] flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="h-[38px] px-5 rounded-full bg-white border border-slate-200 text-xs font-semibold text-[#4D4D4D] cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={saving}
            className="h-[38px] px-6 rounded-full bg-[#1877F2] text-white text-xs font-bold cursor-pointer disabled:opacity-50"
          >
            {saving ? "Saving..." : "Save Front Config"}
          </button>
        </div>
      </form>
    </div>
  );
};
