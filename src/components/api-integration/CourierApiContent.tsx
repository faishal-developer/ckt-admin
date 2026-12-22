"use client";

import React, { useState } from "react";
import {
  Check,
  CheckCircle2,
  Copy,
  Eye,
  EyeOff,
  Globe,
  RefreshCw,
  Save,
  ShieldCheck,
  Truck,
  Webhook,
} from "lucide-react";

type EnvironmentMode = "sandbox" | "production";
type ConnectionStatus = "Connected" | "Disconnected" | "Testing";

interface CourierField {
  key: string;
  label: string;
  value: string;
  isSecret?: boolean;
  placeholder?: string;
}

interface CourierProvider {
  id: string;
  name: string;
  shortCode: string;
  accentBg: string;
  description: string;
  enabled: boolean;
  environment: EnvironmentMode;
  status: ConnectionStatus;
  lastTestedAt: string;
  webhookUrl: string;
  fields: CourierField[];
}

// TODO: Replace local mock state with GET/PUT /api/admin/integrations/courier when backend is wired.
const INITIAL_COURIERS: CourierProvider[] = [
  {
    id: "steadfast",
    name: "Steadfast Courier",
    shortCode: "SF",
    accentBg: "bg-emerald-600",
    description:
      "Nationwide parcel booking, COD balance checks, and live tracking status webhooks.",
    enabled: true,
    environment: "production",
    status: "Connected",
    lastTestedAt: "Today, 09:42 AM",
    webhookUrl: "https://api.circuitpointbd.com/webhooks/courier/steadfast",
    fields: [
      {
        key: "baseUrl",
        label: "Base API URL",
        value: "https://portal.packzy.com/api/v1",
      },
      {
        key: "apiKey",
        label: "API Key",
        value: "sf_live_9821xxxx7412",
        isSecret: true,
      },
      {
        key: "secretKey",
        label: "Secret Key",
        value: "sec_live_5530xxxx9014",
        isSecret: true,
      },
    ],
  },
  {
    id: "pathao",
    name: "Pathao Courier",
    shortCode: "PT",
    accentBg: "bg-rose-600",
    description:
      "OAuth2 parcel dispatch, city/zone/area auto-lookup, and merchant store routing.",
    enabled: true,
    environment: "sandbox",
    status: "Connected",
    lastTestedAt: "Yesterday, 06:15 PM",
    webhookUrl: "https://api.circuitpointbd.com/webhooks/courier/pathao",
    fields: [
      {
        key: "baseUrl",
        label: "Base API URL",
        value: "https://courier-api-sandbox.pathao.com",
      },
      {
        key: "clientId",
        label: "Client ID",
        value: "pt_client_4412xxxx8821",
        isSecret: true,
      },
      {
        key: "clientSecret",
        label: "Client Secret",
        value: "pt_sec_3301xxxx2190",
        isSecret: true,
      },
      {
        key: "storeId",
        label: "Merchant Store ID",
        value: "148902",
        placeholder: "e.g. 148902",
      },
    ],
  },
  {
    id: "redx",
    name: "RedX Delivery",
    shortCode: "RX",
    accentBg: "bg-red-600",
    description:
      "Express Dhaka & nationwide pickup scheduling with Bearer token authentication.",
    enabled: false,
    environment: "sandbox",
    status: "Disconnected",
    lastTestedAt: "Never tested",
    webhookUrl: "https://api.circuitpointbd.com/webhooks/courier/redx",
    fields: [
      {
        key: "baseUrl",
        label: "Base API URL",
        value: "https://sandbox.redx.com.bd/v1.0.0-beta",
      },
      {
        key: "accessToken",
        label: "Bearer Access Token",
        value: "",
        isSecret: true,
        placeholder: "Paste RedX API JWT token",
      },
      {
        key: "pickupStoreId",
        label: "Default Pickup Store ID",
        value: "",
        placeholder: "e.g. 88102",
      },
    ],
  },
  {
    id: "paperfly",
    name: "Paperfly",
    shortCode: "PF",
    accentBg: "bg-sky-700",
    description:
      "Doorstep delivery across 64 districts with automated parcel order creation.",
    enabled: false,
    environment: "sandbox",
    status: "Disconnected",
    lastTestedAt: "Never tested",
    webhookUrl: "https://api.circuitpointbd.com/webhooks/courier/paperfly",
    fields: [
      {
        key: "baseUrl",
        label: "Base API URL",
        value: "https://sandbox.paperfly.com.bd/OrderPlacement",
      },
      {
        key: "username",
        label: "Merchant Username",
        value: "",
        placeholder: "Enter Paperfly username",
      },
      {
        key: "password",
        label: "Merchant Password",
        value: "",
        isSecret: true,
        placeholder: "Enter Paperfly password",
      },
      {
        key: "apiKey",
        label: "Paperfly Key",
        value: "",
        isSecret: true,
        placeholder: "Paste key header value",
      },
    ],
  },
];

export const CourierApiContent: React.FC = () => {
  const [providers, setProviders] =
    useState<CourierProvider[]>(INITIAL_COURIERS);
  const [defaultCourierId, setDefaultCourierId] = useState("steadfast");
  const [autoBookOnApprove, setAutoBookOnApprove] = useState(true);
  const [syncIntervalMin, setSyncIntervalMin] = useState(15);
  const [revealedSecrets, setRevealedSecrets] = useState<Record<string, boolean>>(
    {}
  );
  const [copiedWebhookId, setCopiedWebhookId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  };

  const toggleReveal = (providerId: string, fieldKey: string) => {
    const k = `${providerId}:${fieldKey}`;
    setRevealedSecrets((prev) => ({ ...prev, [k]: !prev[k] }));
  };

  const updateProvider = (
    id: string,
    updater: (p: CourierProvider) => CourierProvider
  ) => {
    setProviders((prev) => prev.map((p) => (p.id === id ? updater(p) : p)));
  };

  const updateField = (providerId: string, fieldKey: string, value: string) => {
    updateProvider(providerId, (p) => ({
      ...p,
      fields: p.fields.map((f) =>
        f.key === fieldKey ? { ...f, value } : f
      ),
    }));
  };

  const handleCopyWebhook = async (provider: CourierProvider) => {
    try {
      await navigator.clipboard.writeText(provider.webhookUrl);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
    setCopiedWebhookId(provider.id);
    showToast(`Copied ${provider.name} webhook URL.`);
    setTimeout(() => setCopiedWebhookId(null), 1500);
  };

  const handleTestConnection = (provider: CourierProvider) => {
    updateProvider(provider.id, (p) => ({ ...p, status: "Testing" }));
    // TODO: Wire POST /api/admin/integrations/courier/:provider/test
    setTimeout(() => {
      const hasSecret = provider.fields.some((f) => f.value.trim().length > 0);
      updateProvider(provider.id, (p) => ({
        ...p,
        status: hasSecret ? "Connected" : "Disconnected",
        lastTestedAt: "Just now",
      }));
      showToast(
        hasSecret
          ? `${provider.name} connection verified (simulated).`
          : `Missing credentials for ${provider.name}.`
      );
    }, 600);
  };

  const handleSaveProvider = (provider: CourierProvider) => {
    // TODO: Wire PUT /api/admin/integrations/courier/:provider
    showToast(`${provider.name} configuration saved (local preview).`);
  };

  const handleSaveDefaults = () => {
    // TODO: Wire PATCH /api/admin/integrations/courier/settings
    showToast("Default courier dispatch settings saved (local preview).");
  };

  return (
    <div className="w-full max-w-[1344px] mx-auto space-y-5 pb-8">
      {/* Toast */}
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
            <span>API Integration</span>
            <span>/</span>
            <span className="text-[#1877F2]">Courier API</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-[#0C3B79] tracking-tight mt-0.5 flex items-center gap-2">
            <Truck className="w-6 h-6 text-[#1877F2]" />
            <span>Courier API Integrations</span>
          </h1>
          <p className="text-xs sm:text-sm text-[#64748B] mt-0.5">
            Configure Bangladesh courier credentials, webhook callbacks, and
            automatic order dispatch rules. Secrets are never stored in browser
            storage once backend APIs are wired.
          </p>
        </div>

        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-[11px] font-bold shrink-0">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Frontend Preview (No Live Calls)</span>
        </span>
      </div>

      {/* Default Dispatch Settings */}
      <div className="bg-white border border-[#CBD5E1] rounded-[6px] p-4 sm:p-5 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-gray-100 pb-3">
          <div>
            <h2 className="text-sm font-extrabold text-[#0C3B79]">
              Default Courier &amp; Auto-Dispatch Policy
            </h2>
            <p className="text-xs text-[#64748B]">
              Applied automatically when orders move to Approved status.
            </p>
          </div>
          <button
            type="button"
            onClick={handleSaveDefaults}
            className="h-[36px] px-4 rounded-full bg-[#1877F2] hover:bg-[#166FE5] text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Save Defaults</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
          <div>
            <label className="block text-xs font-bold text-[#334155] mb-1">
              Default Courier Provider
            </label>
            <select
              value={defaultCourierId}
              onChange={(e) => setDefaultCourierId(e.target.value)}
              className="w-full h-[40px] px-3 rounded-[5px] bg-[#F9FAFB] border border-slate-200 text-sm text-[#1E293B] focus:outline-none focus:border-[#1877F2]"
            >
              {providers.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.enabled ? "Enabled" : "Disabled"})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-[#334155] mb-1">
              Status Sync Interval (minutes)
            </label>
            <input
              type="number"
              min={5}
              max={120}
              value={syncIntervalMin}
              onChange={(e) =>
                setSyncIntervalMin(Math.max(5, Number(e.target.value) || 5))
              }
              className="w-full h-[40px] px-3 rounded-[5px] bg-[#F9FAFB] border border-slate-200 text-sm text-[#1E293B] focus:outline-none focus:border-[#1877F2]"
            />
          </div>

          <div className="flex items-center justify-between h-[40px] px-3 rounded-[5px] bg-[#F8FAFC] border border-[#CBD5E1]">
            <span className="text-xs font-semibold text-[#334155]">
              Auto-book on Order Approved
            </span>
            <button
              type="button"
              onClick={() => setAutoBookOnApprove((v) => !v)}
              aria-label="Toggle auto-book on order approved"
              className={`w-[46px] h-[24px] rounded-full p-0.5 transition-colors cursor-pointer ${
                autoBookOnApprove ? "bg-[#25D366]" : "bg-[#9CA3AF]"
              }`}
            >
              <span
                className={`block w-[20px] h-[20px] rounded-full bg-white shadow-xs transition-transform ${
                  autoBookOnApprove ? "translate-x-[22px]" : "translate-x-0"
                }`}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Courier Provider Cards */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        {providers.map((provider) => {
          const isDefault = defaultCourierId === provider.id;
          return (
            <div
              key={provider.id}
              className={`bg-white border-2 rounded-[6px] overflow-hidden shadow-xs transition-colors ${
                provider.enabled ? "border-[#1877F2]/40" : "border-[#E2E8F0]"
              }`}
            >
              {/* Card Header */}
              <div className="p-4 bg-[#F8FAFC] border-b border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`w-10 h-10 rounded-[8px] ${provider.accentBg} text-white font-extrabold text-sm flex items-center justify-center shrink-0`}
                  >
                    {provider.shortCode}
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-sm font-extrabold text-[#0C3B79]">
                        {provider.name}
                      </h3>
                      {isDefault && (
                        <span className="px-2 py-0.5 rounded-full bg-blue-100 text-[#1877F2] text-[10px] font-bold">
                          Default
                        </span>
                      )}
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                          provider.status === "Connected"
                            ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                            : provider.status === "Testing"
                            ? "bg-amber-50 text-amber-700 border-amber-200"
                            : "bg-slate-100 text-slate-600 border-slate-300"
                        }`}
                      >
                        {provider.status}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#64748B] truncate max-w-md">
                      {provider.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() =>
                      updateProvider(provider.id, (p) => ({
                        ...p,
                        environment:
                          p.environment === "production"
                            ? "sandbox"
                            : "production",
                      }))
                    }
                    className={`h-[26px] px-2.5 rounded-full text-[10px] font-bold border flex items-center gap-1 cursor-pointer ${
                      provider.environment === "production"
                        ? "bg-emerald-50 border-emerald-300 text-emerald-700"
                        : "bg-amber-50 border-amber-300 text-amber-700"
                    }`}
                  >
                    <Globe className="w-3 h-3" />
                    <span className="uppercase">{provider.environment}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      updateProvider(provider.id, (p) => ({
                        ...p,
                        enabled: !p.enabled,
                      }))
                    }
                    aria-label={`Toggle ${provider.name}`}
                    className={`w-[48px] h-[25px] rounded-full p-0.5 transition-colors cursor-pointer ${
                      provider.enabled ? "bg-[#25D366]" : "bg-[#9CA3AF]"
                    }`}
                  >
                    <span
                      className={`block w-[21px] h-[21px] rounded-full bg-white shadow-xs transition-transform ${
                        provider.enabled ? "translate-x-[23px]" : "translate-x-0"
                      }`}
                    />
                  </button>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-4 space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {provider.fields.map((field) => {
                    const revealKey = `${provider.id}:${field.key}`;
                    const isRevealed = Boolean(revealedSecrets[revealKey]);
                    return (
                      <div
                        key={field.key}
                        className={field.key === "baseUrl" ? "sm:col-span-2" : ""}
                      >
                        <label className="block text-[11px] font-bold text-[#334155] mb-1">
                          {field.label}
                        </label>
                        <div className="relative">
                          <input
                            type={
                              field.isSecret && !isRevealed
                                ? "password"
                                : "text"
                            }
                            value={field.value}
                            onChange={(e) =>
                              updateField(provider.id, field.key, e.target.value)
                            }
                            placeholder={field.placeholder}
                            className="w-full h-[38px] pl-3 pr-9 rounded-[5px] bg-[#F9FAFB] border border-slate-200 text-xs text-[#1E293B] font-mono focus:outline-none focus:border-[#1877F2]"
                          />
                          {field.isSecret && (
                            <button
                              type="button"
                              onClick={() =>
                                toggleReveal(provider.id, field.key)
                              }
                              aria-label={
                                isRevealed ? "Hide secret" : "Show secret"
                              }
                              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#1877F2] cursor-pointer"
                            >
                              {isRevealed ? (
                                <EyeOff className="w-3.5 h-3.5" />
                              ) : (
                                <Eye className="w-3.5 h-3.5" />
                              )}
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Webhook URL */}
                <div className="pt-2 border-t border-gray-100">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#334155] mb-1">
                    <Webhook className="w-3.5 h-3.5 text-[#1877F2]" />
                    <span>Delivery Status Webhook Callback URL</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      readOnly
                      value={provider.webhookUrl}
                      className="flex-1 h-[34px] px-3 rounded-[5px] bg-slate-100 border border-[#CBD5E1] text-[11px] font-mono text-[#475569]"
                    />
                    <button
                      type="button"
                      onClick={() => handleCopyWebhook(provider)}
                      className="h-[34px] px-3 rounded-[5px] bg-white border border-[#CBD5E1] hover:border-[#1877F2] text-[11px] font-bold text-[#334155] flex items-center gap-1 cursor-pointer"
                    >
                      {copiedWebhookId === provider.id ? (
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                      <span>Copy</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Card Footer */}
              <div className="px-4 py-3 bg-[#F8FAFC] border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] text-[#64748B]">
                  Last tested: <strong>{provider.lastTestedAt}</strong>
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleTestConnection(provider)}
                    disabled={provider.status === "Testing"}
                    className="h-[34px] px-3.5 rounded-full bg-white border border-[#CBD5E1] hover:border-[#1877F2] text-[#334155] text-xs font-bold flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                  >
                    <RefreshCw
                      className={`w-3.5 h-3.5 ${
                        provider.status === "Testing" ? "animate-spin" : ""
                      }`}
                    />
                    <span>Test Connection</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSaveProvider(provider)}
                    className="h-[34px] px-4 rounded-full bg-[#0C3B79] hover:bg-[#092d5c] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>Save</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
