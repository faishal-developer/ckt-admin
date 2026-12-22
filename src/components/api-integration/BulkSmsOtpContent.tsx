"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  MessageSquare,
  RefreshCw,
  Save,
  Send,
  ShieldCheck,
  Star,
} from "lucide-react";

type GatewayStatus = "Active" | "Standby" | "Disconnected" | "Testing";

interface SmsGateway {
  id: string;
  name: string;
  shortCode: string;
  accentBg: string;
  enabled: boolean;
  status: GatewayStatus;
  balanceSms: number;
  apiUrl: string;
  apiKey: string;
  senderId: string;
  lastTestedAt: string;
}

interface SmsTemplate {
  id: string;
  name: string;
  eventKey: string;
  enabled: boolean;
  body: string;
}

// TODO: Replace local mock state with GET/PUT /api/admin/integrations/sms when backend is wired.
const INITIAL_GATEWAYS: SmsGateway[] = [
  {
    id: "bulksmsbd",
    name: "BulkSMSBD",
    shortCode: "BS",
    accentBg: "bg-blue-600",
    enabled: true,
    status: "Active",
    balanceSms: 14250,
    apiUrl: "https://bulksmsbd.net/api/smsapi",
    apiKey: "bsms_live_7741xxxx9902",
    senderId: "CIRCUITPTBD",
    lastTestedAt: "Today, 10:05 AM",
  },
  {
    id: "greenweb",
    name: "GreenWeb SMS",
    shortCode: "GW",
    accentBg: "bg-emerald-600",
    enabled: true,
    status: "Standby",
    balanceSms: 3820,
    apiUrl: "https://api.greenweb.com.bd/api.php",
    apiKey: "gw_token_1102xxxx4489",
    senderId: "8809612440011",
    lastTestedAt: "Oct 22, 2026",
  },
  {
    id: "sslwireless",
    name: "SSL Wireless",
    shortCode: "SW",
    accentBg: "bg-indigo-600",
    enabled: false,
    status: "Disconnected",
    balanceSms: 0,
    apiUrl: "https://smsplus.sslwireless.com/api/v3/send-sms",
    apiKey: "",
    senderId: "",
    lastTestedAt: "Never tested",
  },
  {
    id: "alphasms",
    name: "Alpha SMS",
    shortCode: "AS",
    accentBg: "bg-violet-600",
    enabled: false,
    status: "Disconnected",
    balanceSms: 0,
    apiUrl: "https://api.sms.net.bd/sendsms",
    apiKey: "",
    senderId: "",
    lastTestedAt: "Never tested",
  },
];

const INITIAL_TEMPLATES: SmsTemplate[] = [
  {
    id: "tpl-otp",
    name: "Login / Checkout OTP",
    eventKey: "auth.otp",
    enabled: true,
    body: "Your Circuit Point BD verification code is {otp}. Valid for 5 minutes. Do not share this code.",
  },
  {
    id: "tpl-order-placed",
    name: "Order Confirmation",
    eventKey: "order.created",
    enabled: true,
    body: "Hi {name}, your order {order_id} (Total: {amount}) is confirmed! We will notify you once dispatched.",
  },
  {
    id: "tpl-order-shipped",
    name: "Courier Dispatched",
    eventKey: "order.shipped",
    enabled: true,
    body: "Order {order_id} has been handed to {courier}. Track here: {tracking_url}",
  },
  {
    id: "tpl-order-delivered",
    name: "Order Delivered",
    eventKey: "order.delivered",
    enabled: false,
    body: "Thank you {name}! Order {order_id} has been delivered. Rate your experience at circuitpointbd.com.",
  },
];

const TEMPLATE_VARS = [
  "{otp}",
  "{name}",
  "{order_id}",
  "{amount}",
  "{courier}",
  "{tracking_url}",
];

export const BulkSmsOtpContent: React.FC = () => {
  const [gateways, setGateways] = useState<SmsGateway[]>(INITIAL_GATEWAYS);
  const [primaryGatewayId, setPrimaryGatewayId] = useState("bulksmsbd");
  const [revealedKeys, setRevealedKeys] = useState<Record<string, boolean>>({});
  const [templates, setTemplates] = useState<SmsTemplate[]>(INITIAL_TEMPLATES);
  const [toast, setToast] = useState<string | null>(null);

  // OTP security policy
  const [otpLength, setOtpLength] = useState<4 | 6>(6);
  const [otpExpirySec, setOtpExpirySec] = useState(300);
  const [maxAttempts, setMaxAttempts] = useState(5);
  const [resendCooldownSec, setResendCooldownSec] = useState(60);

  // Test SMS sender
  const [testPhone, setTestPhone] = useState("017");
  const [testTemplateId, setTestTemplateId] = useState("tpl-otp");
  const [testSending, setTestSending] = useState(false);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  };

  const updateGateway = (
    id: string,
    updater: (g: SmsGateway) => SmsGateway
  ) => {
    setGateways((prev) => prev.map((g) => (g.id === id ? updater(g) : g)));
  };

  const handleSetPrimary = (id: string) => {
    setPrimaryGatewayId(id);
    setGateways((prev) =>
      prev.map((g) =>
        g.id === id
          ? { ...g, enabled: true, status: "Active" }
          : g.status === "Active"
          ? { ...g, status: "Standby" }
          : g
      )
    );
    showToast("Primary SMS gateway updated (local preview).");
  };

  const handleTestGateway = (gateway: SmsGateway) => {
    updateGateway(gateway.id, (g) => ({ ...g, status: "Testing" }));
    // TODO: Wire POST /api/admin/integrations/sms/:provider/test
    setTimeout(() => {
      const ok = gateway.apiKey.trim().length > 0;
      updateGateway(gateway.id, (g) => ({
        ...g,
        status: !ok
          ? "Disconnected"
          : g.id === primaryGatewayId
          ? "Active"
          : "Standby",
        lastTestedAt: "Just now",
      }));
      showToast(
        ok
          ? `${gateway.name} reachable (simulated).`
          : `Enter API Key / Token for ${gateway.name} first.`
      );
    }, 600);
  };

  const handleSaveGateway = (gateway: SmsGateway) => {
    // TODO: Wire PUT /api/admin/integrations/sms/:provider
    showToast(`${gateway.name} credentials saved (local preview).`);
  };

  const handleSaveOtpPolicy = () => {
    // TODO: Wire PATCH /api/admin/integrations/sms/otp-policy
    showToast("OTP security policy saved (local preview).");
  };

  const handleSaveTemplates = () => {
    // TODO: Wire PUT /api/admin/integrations/sms/templates
    showToast("SMS templates saved (local preview).");
  };

  const handleSendTestSms = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^01\d{9}$/.test(testPhone.trim())) {
      showToast("Enter a valid 11-digit BD mobile number (01XXXXXXXXX).");
      return;
    }
    setTestSending(true);
    // TODO: Wire POST /api/admin/integrations/sms/send-test
    setTimeout(() => {
      setTestSending(false);
      showToast(
        `Simulated test SMS queued to ${testPhone} via ${
          gateways.find((g) => g.id === primaryGatewayId)?.name ?? "gateway"
        }.`
      );
    }, 650);
  };

  const updateTemplate = (
    id: string,
    updater: (t: SmsTemplate) => SmsTemplate
  ) => {
    setTemplates((prev) => prev.map((t) => (t.id === id ? updater(t) : t)));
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
            <span className="text-[#1877F2]">Bulk SMS &amp; OTP</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-[#0C3B79] tracking-tight mt-0.5 flex items-center gap-2">
            <MessageSquare className="w-6 h-6 text-[#1877F2]" />
            <span>Bulk SMS &amp; OTP Integration</span>
          </h1>
          <p className="text-xs sm:text-sm text-[#64748B] mt-0.5">
            Manage Bangladesh SMS gateways, masking/non-masking sender IDs,
            OTP security rules, and transactional notification templates.
          </p>
        </div>

        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-[11px] font-bold shrink-0">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Frontend Preview (No Live SMS Sent)</span>
        </span>
      </div>

      {/* SMS Gateways Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        {gateways.map((gw) => {
          const isPrimary = primaryGatewayId === gw.id;
          const isRevealed = Boolean(revealedKeys[gw.id]);
          return (
            <div
              key={gw.id}
              className={`bg-white border-2 rounded-[6px] overflow-hidden shadow-xs ${
                isPrimary ? "border-[#1877F2]/50" : "border-[#E2E8F0]"
              }`}
            >
              <div className="p-4 bg-[#F8FAFC] border-b border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-[8px] ${gw.accentBg} text-white font-extrabold text-sm flex items-center justify-center shrink-0`}
                  >
                    {gw.shortCode}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-sm font-extrabold text-[#0C3B79]">
                        {gw.name}
                      </h3>
                      {isPrimary && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-100 text-[#1877F2] text-[10px] font-bold">
                          <Star className="w-2.5 h-2.5" />
                          Primary
                        </span>
                      )}
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${
                          gw.status === "Active"
                            ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                            : gw.status === "Standby"
                            ? "bg-blue-50 text-[#1877F2] border-blue-200"
                            : gw.status === "Testing"
                            ? "bg-amber-50 text-amber-700 border-amber-200"
                            : "bg-slate-100 text-slate-600 border-slate-300"
                        }`}
                      >
                        {gw.status}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#64748B]">
                      Est. Balance:{" "}
                      <strong className="text-[#0C3B79]">
                        {gw.balanceSms.toLocaleString("en-US")} SMS
                      </strong>
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {!isPrimary && (
                    <button
                      type="button"
                      onClick={() => handleSetPrimary(gw.id)}
                      className="h-[26px] px-2.5 rounded-full bg-white border border-[#1877F2] text-[#1877F2] hover:bg-blue-50 text-[10px] font-bold cursor-pointer"
                    >
                      Set Primary
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() =>
                      updateGateway(gw.id, (g) => ({
                        ...g,
                        enabled: !g.enabled,
                      }))
                    }
                    aria-label={`Toggle ${gw.name}`}
                    className={`w-[48px] h-[25px] rounded-full p-0.5 transition-colors cursor-pointer ${
                      gw.enabled ? "bg-[#25D366]" : "bg-[#9CA3AF]"
                    }`}
                  >
                    <span
                      className={`block w-[21px] h-[21px] rounded-full bg-white shadow-xs transition-transform ${
                        gw.enabled ? "translate-x-[23px]" : "translate-x-0"
                      }`}
                    />
                  </button>
                </div>
              </div>

              <div className="p-4 space-y-3">
                <div>
                  <label className="block text-[11px] font-bold text-[#334155] mb-1">
                    API Endpoint URL
                  </label>
                  <input
                    type="text"
                    value={gw.apiUrl}
                    onChange={(e) =>
                      updateGateway(gw.id, (g) => ({
                        ...g,
                        apiUrl: e.target.value,
                      }))
                    }
                    className="w-full h-[38px] px-3 rounded-[5px] bg-[#F9FAFB] border border-slate-200 text-xs font-mono text-[#1E293B] focus:outline-none focus:border-[#1877F2]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-[#334155] mb-1">
                      API Key / Token
                    </label>
                    <div className="relative">
                      <input
                        type={isRevealed ? "text" : "password"}
                        value={gw.apiKey}
                        onChange={(e) =>
                          updateGateway(gw.id, (g) => ({
                            ...g,
                            apiKey: e.target.value,
                          }))
                        }
                        placeholder="Paste gateway API key"
                        className="w-full h-[38px] pl-3 pr-9 rounded-[5px] bg-[#F9FAFB] border border-slate-200 text-xs font-mono text-[#1E293B] focus:outline-none focus:border-[#1877F2]"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setRevealedKeys((prev) => ({
                            ...prev,
                            [gw.id]: !prev[gw.id],
                          }))
                        }
                        aria-label={isRevealed ? "Hide key" : "Show key"}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#1877F2] cursor-pointer"
                      >
                        {isRevealed ? (
                          <EyeOff className="w-3.5 h-3.5" />
                        ) : (
                          <Eye className="w-3.5 h-3.5" />
                        )}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-[#334155] mb-1">
                      Sender ID (Masking / Non-Masking)
                    </label>
                    <input
                      type="text"
                      value={gw.senderId}
                      onChange={(e) =>
                        updateGateway(gw.id, (g) => ({
                          ...g,
                          senderId: e.target.value,
                        }))
                      }
                      placeholder="e.g. CIRCUITPTBD"
                      className="w-full h-[38px] px-3 rounded-[5px] bg-[#F9FAFB] border border-slate-200 text-xs font-mono text-[#1E293B] focus:outline-none focus:border-[#1877F2]"
                    />
                  </div>
                </div>
              </div>

              <div className="px-4 py-3 bg-[#F8FAFC] border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] text-[#64748B]">
                  Last tested: <strong>{gw.lastTestedAt}</strong>
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleTestGateway(gw)}
                    disabled={gw.status === "Testing"}
                    className="h-[34px] px-3.5 rounded-full bg-white border border-[#CBD5E1] hover:border-[#1877F2] text-[#334155] text-xs font-bold flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                  >
                    <RefreshCw
                      className={`w-3.5 h-3.5 ${
                        gw.status === "Testing" ? "animate-spin" : ""
                      }`}
                    />
                    <span>Test</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSaveGateway(gw)}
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

      {/* OTP Policy & Test SMS Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* OTP Security Policy */}
        <div className="bg-white border border-[#CBD5E1] rounded-[6px] p-4 sm:p-5 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3">
            <div className="flex items-center gap-2">
              <KeyRound className="w-4 h-4 text-[#1877F2]" />
              <h2 className="text-sm font-extrabold text-[#0C3B79]">
                OTP Security &amp; Rate Limits
              </h2>
            </div>
            <button
              type="button"
              onClick={handleSaveOtpPolicy}
              className="h-[32px] px-4 rounded-full bg-[#1877F2] hover:bg-[#166FE5] text-white text-xs font-bold cursor-pointer"
            >
              Save Policy
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-bold text-[#334155] mb-1">
                OTP Code Length
              </label>
              <select
                value={otpLength}
                onChange={(e) => setOtpLength(Number(e.target.value) as 4 | 6)}
                className="w-full h-[38px] px-3 rounded-[5px] bg-[#F9FAFB] border border-slate-200 text-xs text-[#1E293B]"
              >
                <option value={4}>4 Digits</option>
                <option value={6}>6 Digits (Recommended)</option>
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-bold text-[#334155] mb-1">
                Expiry Time (seconds)
              </label>
              <input
                type="number"
                min={60}
                max={900}
                value={otpExpirySec}
                onChange={(e) =>
                  setOtpExpirySec(Math.max(60, Number(e.target.value) || 60))
                }
                className="w-full h-[38px] px-3 rounded-[5px] bg-[#F9FAFB] border border-slate-200 text-xs text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-[#334155] mb-1">
                Max Verification Attempts
              </label>
              <input
                type="number"
                min={3}
                max={10}
                value={maxAttempts}
                onChange={(e) =>
                  setMaxAttempts(
                    Math.min(10, Math.max(3, Number(e.target.value) || 3))
                  )
                }
                className="w-full h-[38px] px-3 rounded-[5px] bg-[#F9FAFB] border border-slate-200 text-xs text-[#1E293B]"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-[#334155] mb-1">
                Resend Cooldown (seconds)
              </label>
              <input
                type="number"
                min={30}
                max={300}
                value={resendCooldownSec}
                onChange={(e) =>
                  setResendCooldownSec(
                    Math.max(30, Number(e.target.value) || 30)
                  )
                }
                className="w-full h-[38px] px-3 rounded-[5px] bg-[#F9FAFB] border border-slate-200 text-xs text-[#1E293B]"
              />
            </div>
          </div>
        </div>

        {/* Send Test SMS */}
        <form
          onSubmit={handleSendTestSms}
          className="bg-white border border-[#CBD5E1] rounded-[6px] p-4 sm:p-5 shadow-xs space-y-4"
        >
          <div className="flex items-center gap-2 border-b border-gray-100 pb-3">
            <Send className="w-4 h-4 text-[#1877F2]" />
            <h2 className="text-sm font-extrabold text-[#0C3B79]">
              Send Test SMS (Simulated)
            </h2>
          </div>

          <div className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-[#334155] mb-1">
                  Recipient Phone (BD)
                </label>
                <input
                  type="text"
                  value={testPhone}
                  onChange={(e) => setTestPhone(e.target.value)}
                  placeholder="01XXXXXXXXX"
                  className="w-full h-[38px] px-3 rounded-[5px] bg-[#F9FAFB] border border-slate-200 text-xs font-mono text-[#1E293B]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-[#334155] mb-1">
                  Template
                </label>
                <select
                  value={testTemplateId}
                  onChange={(e) => setTestTemplateId(e.target.value)}
                  className="w-full h-[38px] px-3 rounded-[5px] bg-[#F9FAFB] border border-slate-200 text-xs text-[#1E293B]"
                >
                  {templates.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="p-2.5 rounded-[5px] bg-[#F8FAFC] border border-[#E2E8F0] text-[11px] text-[#475569]">
              {templates.find((t) => t.id === testTemplateId)?.body}
            </div>

            <button
              type="submit"
              disabled={testSending}
              className="h-[36px] px-5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
            >
              <Send className="w-3.5 h-3.5" />
              <span>{testSending ? "Sending..." : "Send Test SMS"}</span>
            </button>
          </div>
        </form>
      </div>

      {/* SMS Templates */}
      <div className="bg-white border border-[#CBD5E1] rounded-[6px] p-4 sm:p-5 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-100 pb-3">
          <div>
            <h2 className="text-sm font-extrabold text-[#0C3B79]">
              Automated SMS &amp; OTP Templates
            </h2>
            <div className="flex flex-wrap items-center gap-1.5 mt-1">
              <span className="text-[11px] text-[#64748B]">Variables:</span>
              {TEMPLATE_VARS.map((v) => (
                <code
                  key={v}
                  className="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 text-[10px] font-bold text-[#0C3B79]"
                >
                  {v}
                </code>
              ))}
            </div>
          </div>
          <button
            type="button"
            onClick={handleSaveTemplates}
            className="h-[34px] px-4 rounded-full bg-[#1877F2] hover:bg-[#166FE5] text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Save All Templates</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
          {templates.map((tpl) => (
            <div
              key={tpl.id}
              className="p-3.5 rounded-[6px] bg-[#F8FAFC] border border-[#E2E8F0] space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <div>
                  <div className="text-xs font-bold text-[#0C3B79]">
                    {tpl.name}
                  </div>
                  <div className="text-[10px] font-mono text-[#64748B]">
                    {tpl.eventKey}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    updateTemplate(tpl.id, (t) => ({
                      ...t,
                      enabled: !t.enabled,
                    }))
                  }
                  aria-label={`Toggle ${tpl.name}`}
                  className={`w-[44px] h-[22px] rounded-full p-0.5 transition-colors cursor-pointer ${
                    tpl.enabled ? "bg-[#25D366]" : "bg-[#9CA3AF]"
                  }`}
                >
                  <span
                    className={`block w-[18px] h-[18px] rounded-full bg-white shadow-xs transition-transform ${
                      tpl.enabled ? "translate-x-[22px]" : "translate-x-0"
                    }`}
                  />
                </button>
              </div>
              <textarea
                value={tpl.body}
                onChange={(e) =>
                  updateTemplate(tpl.id, (t) => ({ ...t, body: e.target.value }))
                }
                rows={2}
                className="w-full p-2.5 rounded-[5px] bg-white border border-[#CBD5E1] text-xs text-[#334155] focus:outline-none focus:border-[#1877F2] resize-none"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
