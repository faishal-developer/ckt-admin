"use client";

import React, { useEffect, useState } from "react";
import { AlertTriangle, CheckCircle2, Copy, Eye, ShieldCheck, Wrench, X } from "lucide-react";
import { MaintenanceScope, SiteMaintenanceConfig } from "./types";

export const MaintenanceModeSettingsCard: React.FC = () => {
  const [config, setConfig] = useState<SiteMaintenanceConfig | null>(null);
  const [saving, setSaving] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  useEffect(() => {
    fetch("/api/admin/project-builder/maintenance-mode")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d) setConfig(d);
      })
      .catch(() => {});
  }, []);

  if (!config) return null;

  const handleToggleMaster = () => {
    if (!config.isMaintenanceMode) {
      const confirmed = window.confirm(
        "Enabling Maintenance Mode will immediately show the Maintenance Page to client-side visitors. Continue?"
      );
      if (!confirmed) return;
    }
    setConfig((prev) => (prev ? { ...prev, isMaintenanceMode: !prev.isMaintenanceMode } : prev));
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await fetch("/api/admin/project-builder/maintenance-mode", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(config),
      });
      if (res.ok) {
        const updated = await res.json();
        setConfig(updated);
        showToast(
          updated.isMaintenanceMode
            ? "Maintenance Mode ENABLED & cached cleared!"
            : "Maintenance Mode settings saved!"
        );
      }
    } finally {
      setSaving(false);
    }
  };

  const inputCls =
    "w-full h-[44px] px-3 rounded-[5px] bg-white border border-[#9CA3AF] text-sm text-[#4D4D4D] focus:outline-none focus:border-[#1877F2]";

  return (
    <div className="mt-6 bg-[#F9FAFB] border border-[#9CA3AF] rounded-[10px] p-5 flex flex-col gap-4">
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 bg-[#1877F2] text-white px-4 py-2.5 rounded-[5px] shadow-lg text-xs font-bold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          <span>{toast}</span>
        </div>
      )}

      {/* Header & Master Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] pb-3">
        <div className="flex items-center gap-2.5">
          <Wrench className="w-5 h-5 text-[#1877F2]" />
          <div>
            <h3 className="text-sm font-extrabold text-[#4D4D4D]">
              Site Maintenance Mode Control
            </h3>
            <p className="text-[11px] text-[#9CA3AF]">
              Instantly pause client storefront access with zero-downtime cache invalidation.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span
            className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
              config.isMaintenanceMode
                ? "bg-[#FF3300]/15 text-[#FF3300]"
                : "bg-[#25D366]/15 text-[#25D366]"
            }`}
          >
            {config.isMaintenanceMode ? "ACTIVE (SITE PAUSED)" : "LIVE (NORMAL)"}
          </span>

          <button
            type="button"
            onClick={handleToggleMaster}
            className={`relative w-[99px] h-[39px] rounded-full transition-colors cursor-pointer flex items-center px-1.5 ${
              config.isMaintenanceMode ? "bg-[#1877F2]" : "bg-[#9CA3AF]"
            }`}
          >
            <span
              className={`w-[29px] h-[29px] rounded-full bg-white shadow transition-transform ${
                config.isMaintenanceMode ? "translate-x-[58px]" : "translate-x-0"
              }`}
            />
            <span
              className={`absolute text-xs font-bold text-white pointer-events-none ${
                config.isMaintenanceMode ? "left-3" : "right-3"
              }`}
            >
              {config.isMaintenanceMode ? "ON" : "OFF"}
            </span>
          </button>
        </div>
      </div>

      {config.isMaintenanceMode && (
        <div className="px-3.5 py-2.5 rounded-[5px] bg-[#FF3300]/10 border border-[#FF3300]/30 text-xs font-semibold text-[#FF3300] flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <span>
            Maintenance Mode is ON. Non-bypassed visitors will see the Maintenance Page.
          </span>
        </div>
      )}

      {/* Scope & Estimated Return */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-[#4D4D4D] mb-1">
            Maintenance Scope
          </label>
          <select
            value={config.scope}
            onChange={(e) =>
              setConfig({ ...config, scope: e.target.value as MaintenanceScope })
            }
            className={inputCls}
          >
            <option value="FULL_SITE">Entire Client Site (Storefront + Project Builder)</option>
            <option value="BUILDER_AND_CHECKOUT">Project Builder &amp; Checkout Only</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-[#4D4D4D] mb-1">
            Estimated Completion / Return Time (Optional)
          </label>
          <input
            type="datetime-local"
            value={config.estimatedEndAt ? config.estimatedEndAt.slice(0, 16) : ""}
            onChange={(e) =>
              setConfig({
                ...config,
                estimatedEndAt: e.target.value ? new Date(e.target.value).toISOString() : null,
              })
            }
            className={inputCls}
          />
        </div>
      </div>

      {/* Title & Message */}
      <div className="grid grid-cols-1 gap-3">
        <div>
          <label className="block text-xs font-bold text-[#4D4D4D] mb-1">
            Maintenance Title / Headline
          </label>
          <input
            type="text"
            value={config.title}
            onChange={(e) => setConfig({ ...config, title: e.target.value })}
            className={inputCls}
          />
        </div>
        <div>
          <label className="block text-xs font-bold text-[#4D4D4D] mb-1">
            Maintenance Message / Reason
          </label>
          <textarea
            rows={2}
            value={config.message}
            onChange={(e) => setConfig({ ...config, message: e.target.value })}
            className="w-full p-3 rounded-[5px] bg-white border border-[#9CA3AF] text-sm text-[#4D4D4D] focus:outline-none focus:border-[#1877F2]"
          />
        </div>
      </div>

      {/* Support Contact & Bypass */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-[#4D4D4D] mb-1">
            Support Contact Fallback (Phone / WhatsApp / Email)
          </label>
          <input
            type="text"
            value={config.supportContact ?? ""}
            onChange={(e) => setConfig({ ...config, supportContact: e.target.value })}
            placeholder="+880 1700-000000 or support@..."
            className={inputCls}
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-[#4D4D4D] mb-1">
            QA Bypass Token (`?maintenance_bypass=...`)
          </label>
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={config.bypassToken ?? ""}
              onChange={(e) => setConfig({ ...config, bypassToken: e.target.value })}
              placeholder="Secret bypass token"
              className={inputCls}
            />
            {config.bypassToken && (
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard
                    ?.writeText(`?maintenance_bypass=${config.bypassToken}`)
                    .catch(() => {});
                  showToast("Bypass query param copied!");
                }}
                className="h-[44px] px-3 rounded-[5px] bg-white border border-[#9CA3AF] text-xs font-bold text-[#4D4D4D] flex items-center gap-1 cursor-pointer shrink-0"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>Copy</span>
              </button>
            )}
          </div>
        </div>
      </div>

      <label className="flex items-center gap-2 text-xs font-semibold text-[#4D4D4D] cursor-pointer">
        <input
          type="checkbox"
          checked={config.allowAdminBypass}
          onChange={(e) => setConfig({ ...config, allowAdminBypass: e.target.checked })}
          className="w-4 h-4 accent-[#1877F2]"
        />
        <ShieldCheck className="w-4 h-4 text-[#25D366]" />
        <span>Allow Authenticated Admin Preview (Admins bypass maintenance automatically)</span>
      </label>

      {/* Actions */}
      <div className="flex flex-wrap items-center justify-end gap-3 pt-2 border-t border-[#E2E8F0]">
        <button
          type="button"
          onClick={() => setPreviewOpen(true)}
          className="h-[40px] px-4 rounded-[6px] bg-white border border-[#9CA3AF] hover:border-[#1877F2] text-xs font-bold text-[#4D4D4D] flex items-center gap-1.5 cursor-pointer"
        >
          <Eye className="w-4 h-4 text-[#1877F2]" />
          <span>Preview Maintenance Page</span>
        </button>
        <button
          type="button"
          disabled={saving}
          onClick={handleSave}
          className="h-[40px] px-6 rounded-[6px] bg-[#1877F2] hover:bg-[#1565D8] text-white text-xs font-bold cursor-pointer disabled:opacity-50"
        >
          {saving ? "Saving..." : "Save Maintenance Settings"}
        </button>
      </div>

      {/* Live Preview Modal */}
      {previewOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-[#F8FAFC] w-full max-w-[600px] rounded-[8px] border border-[#9CA3AF] shadow-2xl p-8 text-center relative flex flex-col items-center gap-4">
            <button
              type="button"
              onClick={() => setPreviewOpen(false)}
              className="absolute right-4 top-4 p-1.5 rounded-full hover:bg-black/5 text-[#4D4D4D] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <span className="px-3 py-1 rounded-full bg-[#1877F2]/10 text-[#1877F2] text-xs font-bold">
              Maintenance Mode Active (Preview)
            </span>
            <h2 className="text-2xl font-extrabold text-[#1E293B]">{config.title}</h2>
            <p className="text-sm text-[#4D4D4D] max-w-md">{config.message}</p>
            {config.estimatedEndAt && (
              <p className="text-xs font-bold text-[#1877F2]">
                Estimated Return: {new Date(config.estimatedEndAt).toLocaleString()}
              </p>
            )}
            {config.supportContact && (
              <p className="text-xs text-[#4D4D4D]">
                Need urgent help? Contact: <strong>{config.supportContact}</strong>
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
