"use client";

import React, { useState } from "react";
import {
  Bot,
  CheckCircle2,
  Eye,
  EyeOff,
  Save,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";

type AiProviderId = "gemini" | "openai" | "anthropic";

interface AiFeatureToggle {
  id: string;
  label: string;
  description: string;
  enabled: boolean;
  callsToday: number;
}

const PROVIDER_MODELS: Record<AiProviderId, string[]> = {
  gemini: ["gemini-2.5-flash", "gemini-2.5-pro", "gemini-2.0-flash"],
  openai: ["gpt-4.1-mini", "gpt-4.1", "gpt-4o-mini"],
  anthropic: ["claude-sonnet-4", "claude-haiku-3.5"],
};

// TODO: Replace local mock state with GET/PUT /api/admin/ai/settings when backend is wired.
const INITIAL_FEATURES: AiFeatureToggle[] = [
  {
    id: "product-desc",
    label: "Product Description Generator",
    description:
      "Draft SEO-friendly English & Bangla descriptions inside Add/Edit Product.",
    enabled: true,
    callsToday: 42,
  },
  {
    id: "en-bn-translate",
    label: "Auto EN ↔ BN Translation",
    description:
      "One-click translation for product titles, specs, and Topbar Hot News.",
    enabled: true,
    callsToday: 68,
  },
  {
    id: "blog-highlight-suggest",
    label: "Blog Summary & Product Mention Suggestions",
    description:
      "Analyze client-submitted blogs and recommend matching SKUs to highlight.",
    enabled: true,
    callsToday: 19,
  },
  {
    id: "support-reply",
    label: "Customer Reply Assistant",
    description:
      "Suggest polite Bengali/English responses for feedback and order inquiries.",
    enabled: false,
    callsToday: 0,
  },
  {
    id: "search-synonyms",
    label: "Smart Search Synonyms",
    description:
      "Expand storefront search queries with common electronics abbreviations.",
    enabled: true,
    callsToday: 134,
  },
];

export const AiManagementContent: React.FC = () => {
  const [provider, setProvider] = useState<AiProviderId>("gemini");
  const [model, setModel] = useState<string>(PROVIDER_MODELS.gemini[0]);
  const [apiKey, setApiKey] = useState("ai_live_4920xxxx7183");
  const [showKey, setShowKey] = useState(false);
  const [temperature, setTemperature] = useState(0.4);
  const [maxTokens, setMaxTokens] = useState(1024);
  const [monthlyBudgetUsd, setMonthlyBudgetUsd] = useState(50);
  const [features, setFeatures] = useState<AiFeatureToggle[]>(INITIAL_FEATURES);
  const [testPrompt, setTestPrompt] = useState(
    "Write a 1-line Bangla tagline for an ESP32 WiFi DevKit."
  );
  const [testOutput, setTestOutput] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  };

  const handleProviderChange = (next: AiProviderId) => {
    setProvider(next);
    setModel(PROVIDER_MODELS[next][0]);
  };

  const toggleFeature = (id: string) => {
    setFeatures((prev) =>
      prev.map((f) => (f.id === id ? { ...f, enabled: !f.enabled } : f))
    );
  };

  const handleSave = () => {
    // TODO: Wire PUT /api/admin/ai/settings
    showToast("AI configuration saved (local preview).");
  };

  const handleRunTest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!testPrompt.trim()) return;
    // TODO: Wire POST /api/admin/ai/test
    setTestOutput(
      `[Simulated ${provider} / ${model}] স্মার্ট IoT প্রজেক্টের জন্য নির্ভরযোগ্য ESP32 WiFi DevKit — এখনই সংগ্রহ করুন Circuit Point BD থেকে!`
    );
    showToast("Simulated AI prompt test completed.");
  };

  const activeFeatureCount = features.filter((f) => f.enabled).length;
  const totalCallsToday = features.reduce((sum, f) => sum + f.callsToday, 0);

  return (
    <div className="w-full max-w-[1344px] mx-auto space-y-5 pb-8">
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
            <span>System</span>
            <span>/</span>
            <span className="text-[#1877F2]">AI Management</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-[#0C3B79] tracking-tight mt-0.5 flex items-center gap-2">
            <Bot className="w-6 h-6 text-[#1877F2]" />
            <span>AI Management &amp; Automation</span>
          </h1>
          <p className="text-xs sm:text-sm text-[#64748B] mt-0.5">
            Configure LLM provider credentials, default model parameters, and
            AI-powered assistant features across the admin panel.
          </p>
        </div>

        <button
          type="button"
          onClick={handleSave}
          className="h-[38px] px-5 rounded-full bg-[#1877F2] hover:bg-[#166FE5] text-white text-xs font-bold flex items-center justify-center gap-2 cursor-pointer shrink-0"
        >
          <Save className="w-3.5 h-3.5" />
          <span>Save Settings</span>
        </button>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="bg-white rounded-[6px] p-4 border border-[#E2E8F0] shadow-xs">
          <span className="text-[11px] font-semibold text-[#64748B] uppercase">
            Active Provider
          </span>
          <div className="mt-1.5 text-xl font-black text-[#0C3B79] uppercase">
            {provider}
          </div>
          <span className="text-[11px] text-[#64748B] font-mono">{model}</span>
        </div>
        <div className="bg-white rounded-[6px] p-4 border border-[#E2E8F0] shadow-xs">
          <span className="text-[11px] font-semibold text-[#64748B] uppercase">
            AI Requests Today
          </span>
          <div className="mt-1.5 text-2xl font-black text-[#1877F2]">
            {totalCallsToday}
          </div>
          <span className="text-[11px] text-emerald-700 font-semibold">
            Simulated metric
          </span>
        </div>
        <div className="bg-white rounded-[6px] p-4 border border-[#E2E8F0] shadow-xs">
          <span className="text-[11px] font-semibold text-[#64748B] uppercase">
            Enabled Features
          </span>
          <div className="mt-1.5 text-2xl font-black text-emerald-600">
            {activeFeatureCount}/{features.length}
          </div>
          <span className="text-[11px] text-[#64748B]">Automation tools</span>
        </div>
        <div className="bg-white rounded-[6px] p-4 border border-[#E2E8F0] shadow-xs">
          <span className="text-[11px] font-semibold text-[#64748B] uppercase">
            Monthly Budget Cap
          </span>
          <div className="mt-1.5 text-2xl font-black text-[#0C3B79]">
            ${monthlyBudgetUsd}
          </div>
          <span className="text-[11px] text-[#64748B]">Est. spend: $14.20</span>
        </div>
      </div>

      {/* Config & Test Playground */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-white border border-[#CBD5E1] rounded-[6px] p-4 sm:p-5 space-y-4 shadow-xs">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3">
            <h2 className="text-sm font-extrabold text-[#0C3B79] flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#1877F2]" />
              <span>Provider &amp; Model Configuration</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-bold text-[#334155] mb-1">
                AI Provider
              </label>
              <select
                value={provider}
                onChange={(e) =>
                  handleProviderChange(e.target.value as AiProviderId)
                }
                className="w-full h-[38px] px-3 rounded-[5px] bg-[#F9FAFB] border border-slate-200 text-xs font-semibold text-[#1E293B]"
              >
                <option value="gemini">Google Gemini</option>
                <option value="openai">OpenAI</option>
                <option value="anthropic">Anthropic Claude</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#334155] mb-1">
                Default Model
              </label>
              <select
                value={model}
                onChange={(e) => setModel(e.target.value)}
                className="w-full h-[38px] px-3 rounded-[5px] bg-[#F9FAFB] border border-slate-200 text-xs font-mono text-[#1E293B]"
              >
                {PROVIDER_MODELS[provider].map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-[11px] font-bold text-[#334155] mb-1">
                API Key (Masked on Backend)
              </label>
              <div className="relative">
                <input
                  type={showKey ? "text" : "password"}
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  className="w-full h-[38px] pl-3 pr-9 rounded-[5px] bg-[#F9FAFB] border border-slate-200 text-xs font-mono text-[#1E293B]"
                />
                <button
                  type="button"
                  onClick={() => setShowKey((v) => !v)}
                  aria-label={showKey ? "Hide API key" : "Show API key"}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#1877F2] cursor-pointer"
                >
                  {showKey ? (
                    <EyeOff className="w-3.5 h-3.5" />
                  ) : (
                    <Eye className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#334155] mb-1">
                Temperature ({temperature})
              </label>
              <input
                type="range"
                min={0}
                max={1}
                step={0.1}
                value={temperature}
                onChange={(e) => setTemperature(Number(e.target.value))}
                className="w-full accent-[#1877F2]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#334155] mb-1">
                Max Output Tokens
              </label>
              <input
                type="number"
                min={128}
                max={8192}
                value={maxTokens}
                onChange={(e) =>
                  setMaxTokens(Math.max(128, Number(e.target.value) || 128))
                }
                className="w-full h-[38px] px-3 rounded-[5px] bg-[#F9FAFB] border border-slate-200 text-xs text-[#1E293B]"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-[11px] font-bold text-[#334155] mb-1">
                Monthly Spend Cap (USD)
              </label>
              <input
                type="number"
                min={5}
                value={monthlyBudgetUsd}
                onChange={(e) =>
                  setMonthlyBudgetUsd(Math.max(5, Number(e.target.value) || 5))
                }
                className="w-full h-[38px] px-3 rounded-[5px] bg-[#F9FAFB] border border-slate-200 text-xs text-[#1E293B]"
              />
            </div>
          </div>
        </div>

        {/* Prompt Playground */}
        <form
          onSubmit={handleRunTest}
          className="bg-white border border-[#CBD5E1] rounded-[6px] p-4 sm:p-5 space-y-4 shadow-xs flex flex-col"
        >
          <div className="flex items-center gap-2 border-b border-gray-100 pb-3">
            <Sparkles className="w-4 h-4 text-[#1877F2]" />
            <h2 className="text-sm font-extrabold text-[#0C3B79]">
              Quick Prompt Test (Simulated)
            </h2>
          </div>

          <textarea
            value={testPrompt}
            onChange={(e) => setTestPrompt(e.target.value)}
            rows={4}
            placeholder="Enter a test prompt..."
            className="w-full p-3 rounded-[5px] bg-[#F9FAFB] border border-slate-200 text-xs text-[#1E293B] focus:outline-none focus:border-[#1877F2] resize-none"
          />

          <button
            type="submit"
            className="h-[36px] px-5 rounded-full bg-[#0C3B79] hover:bg-[#092d5c] text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer w-fit"
          >
            <Zap className="w-3.5 h-3.5" />
            <span>Run Test</span>
          </button>

          {testOutput && (
            <div className="p-3 rounded-[6px] bg-blue-50/60 border border-blue-200 text-xs text-[#1E293B] leading-relaxed">
              {testOutput}
            </div>
          )}
        </form>
      </div>

      {/* Feature Toggles */}
      <div className="bg-white border border-[#CBD5E1] rounded-[6px] p-4 sm:p-5 shadow-xs space-y-3">
        <h2 className="text-sm font-extrabold text-[#0C3B79]">
          AI Feature Controls
        </h2>
        <div className="divide-y divide-[#E2E8F0]">
          {features.map((f) => (
            <div
              key={f.id}
              className="py-3 flex flex-wrap items-center justify-between gap-3"
            >
              <div className="min-w-0">
                <div className="text-xs font-bold text-[#1E293B]">
                  {f.label}
                </div>
                <div className="text-[11px] text-[#64748B]">
                  {f.description}
                </div>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <span className="text-[11px] font-semibold text-[#64748B]">
                  {f.callsToday} calls today
                </span>
                <button
                  type="button"
                  onClick={() => toggleFeature(f.id)}
                  aria-label={`Toggle ${f.label}`}
                  className={`w-[48px] h-[25px] rounded-full p-0.5 transition-colors cursor-pointer ${
                    f.enabled ? "bg-[#25D366]" : "bg-[#9CA3AF]"
                  }`}
                >
                  <span
                    className={`block w-[21px] h-[21px] rounded-full bg-white shadow-xs transition-transform ${
                      f.enabled ? "translate-x-[23px]" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
