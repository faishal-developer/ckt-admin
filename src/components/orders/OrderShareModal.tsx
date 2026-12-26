"use client";

import React, { useState } from "react";
import { X, Copy, Check, Truck, Mail } from "lucide-react";
import { OrderRecord } from "./orderDetailsTypes";

interface OrderShareModalProps {
  order: OrderRecord | null;
  onClose: () => void;
}

export function OrderShareModal({ order, onClose }: OrderShareModalProps) {
  const [copied, setCopied] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [shareHint, setShareHint] = useState<string | null>(null);

  if (!order) return null;

  const trackingUrl = `https://track.circuitpointbd.com/orders/${order.orderNumber}?cid=${order.consignmentId.replace("#", "")}`;
  const shareText = `Track your Circuit Point BD order ${order.orderNumber} (Consignment: ${order.consignmentId}): ${trackingUrl}`;
  const encodedUrl = encodeURIComponent(trackingUrl);
  const encodedText = encodeURIComponent(shareText);
  const encodedShortText = encodeURIComponent(
    `Track your Circuit Point BD order ${order.orderNumber} (${order.consignmentId})`
  );

  const handleCopyLink = () => {
    navigator.clipboard?.writeText(trackingUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCopyValue = (field: string, value: string) => {
    navigator.clipboard?.writeText(value);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 1500);
  };

  const handleCopyAndOpen = (platform: string, url: string) => {
    navigator.clipboard?.writeText(shareText);
    setShareHint(`Tracking message copied for ${platform}. Paste it to share.`);
    setTimeout(() => setShareHint(null), 3500);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-black/40 backdrop-blur-2xs flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md bg-white rounded-lg shadow-xl border border-slate-200 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="px-5 py-3.5 bg-[#F8FAFC] border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-[#E8F1FD] flex items-center justify-center">
              <Truck className="w-4 h-4 text-[#1877F2]" />
            </div>
            <h3 className="text-[15px] font-bold text-[#0C3B79]">
              Consignment &amp; Tracking Link
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded-full text-slate-500 hover:bg-slate-200 transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 space-y-4 text-xs text-[#4D4D4D]">
          {/* Half & Half: Consignment Tracking ID | Order ID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-semibold text-[#64748B] mb-1">
                Consignment Tracking ID
              </label>
              <div className="p-2.5 rounded-[6px] bg-slate-50 border border-slate-200 flex items-center justify-between gap-2 font-bold text-[#1877F2]">
                <span className="truncate">{order.consignmentId}</span>
                <button
                  type="button"
                  onClick={() => handleCopyValue("cid", order.consignmentId)}
                  className="text-slate-400 hover:text-[#1877F2] transition-colors shrink-0 cursor-pointer"
                  title="Copy Consignment ID"
                >
                  {copiedField === "cid" ? (
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-semibold text-[#64748B] mb-1">
                Order ID
              </label>
              <div className="p-2.5 rounded-[6px] bg-slate-50 border border-slate-200 flex items-center justify-between gap-2 font-bold text-[#0C3B79]">
                <span className="truncate">{order.orderNumber}</span>
                <button
                  type="button"
                  onClick={() => handleCopyValue("order", order.orderNumber)}
                  className="text-slate-400 hover:text-[#1877F2] transition-colors shrink-0 cursor-pointer"
                  title="Copy Order ID"
                >
                  {copiedField === "order" ? (
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between text-[11px]">
            <span className="text-slate-500">
              Customer: <strong className="text-[#334155]">{order.customerName}</strong>
            </span>
            <span className="font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200/70 px-2 py-0.5 rounded-full">
              Active Courier
            </span>
          </div>

          {/* Shareable Tracking URL */}
          <div>
            <label className="block text-[11px] font-semibold text-[#64748B] mb-1">
              Shareable Customer Tracking URL
            </label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                readOnly
                value={trackingUrl}
                className="w-full h-9 px-3 rounded-[6px] border border-slate-200 text-xs bg-slate-50 text-slate-600 focus:outline-none"
              />
              <button
                type="button"
                onClick={handleCopyLink}
                className="h-9 px-3.5 rounded-[6px] bg-[#1877F2] text-white font-bold text-xs hover:bg-[#1664D9] flex items-center gap-1.5 shrink-0 cursor-pointer transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
          </div>

          <p className="text-[11px] text-slate-500 leading-relaxed">
            Customers can follow live delivery updates and courier dispatch stages via this tracking link.
          </p>

          {/* Social Share Icons */}
          <div className="pt-3 border-t border-slate-100 space-y-2.5">
            <span className="block text-[11px] font-semibold text-[#64748B] uppercase tracking-wide">
              Share via
            </span>
            <div className="flex items-center justify-between gap-2 flex-wrap">
              {/* WhatsApp */}
              <a
                href={`https://wa.me/?text=${encodedText}`}
                target="_blank"
                rel="noopener noreferrer"
                title="Share on WhatsApp"
                aria-label="Share on WhatsApp"
                className="flex flex-col items-center gap-1 group"
              >
                <span className="w-9 h-9 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-xs group-hover:scale-110 transition-transform">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2zm5.82 14.12c-.24.68-1.41 1.31-1.95 1.39-.5.07-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.38-.14-.19-1.18-1.57-1.18-2.99s.75-2.12 1.01-2.41c.27-.29.58-.36.77-.36h.56c.18 0 .42-.07.66.5.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.19-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.13.59.17.29.74 1.22 1.59 1.98 1.09.97 2.01 1.27 2.3 1.42.29.14.46.12.63-.07.17-.19.72-.84.91-1.13.19-.29.39-.24.65-.14.27.1 1.69.8 1.98.94.29.14.48.22.55.34.07.12.07.69-.17 1.37z" />
                  </svg>
                </span>
                <span className="text-[10px] text-slate-500">WhatsApp</span>
              </a>

              {/* Facebook */}
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                title="Share on Facebook"
                aria-label="Share on Facebook"
                className="flex flex-col items-center gap-1 group"
              >
                <span className="w-9 h-9 rounded-full bg-[#1877F2] text-white flex items-center justify-center shadow-xs group-hover:scale-110 transition-transform">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.6V4.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H7.6v3h2.7v8h3.2z" />
                  </svg>
                </span>
                <span className="text-[10px] text-slate-500">Facebook</span>
              </a>

              {/* Instagram */}
              <button
                type="button"
                onClick={() => handleCopyAndOpen("Instagram", "https://www.instagram.com/")}
                title="Copy & Share on Instagram"
                aria-label="Share on Instagram"
                className="flex flex-col items-center gap-1 group cursor-pointer"
              >
                <span className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white flex items-center justify-center shadow-xs group-hover:scale-110 transition-transform">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 2.2c3.2 0 3.6 0 4.8.1 1.2.1 1.8.2 2.2.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.4 1.1.4 2.2.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 1.2-.2 1.8-.4 2.2-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1.1.4-2.2.4-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-1.2-.1-1.8-.2-2.2-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.4-1.1-.4-2.2-.1-1.3-.1-1.6-.1-4.8s0-3.6.1-4.8c.1-1.2.2-1.8.4-2.2.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1.1-.4 2.2-.4 1.2-.1 1.6-.1 4.8-.1M12 0C8.7 0 8.3 0 7.1.1 5.8.1 4.9.3 4.1.6c-.8.3-1.5.7-2.2 1.4C1.2 2.6.8 3.3.5 4.1.2 4.9.1 5.8 0 7.1 0 8.3 0 8.7 0 12s0 3.7.1 4.9c.1 1.3.2 2.2.5 2.9.3.8.7 1.5 1.4 2.2.7.7 1.4 1.1 2.2 1.4.8.3 1.6.5 2.9.5 1.2.1 1.6.1 4.9.1s3.7 0 4.9-.1c1.3-.1 2.2-.2 2.9-.5.8-.3 1.5-.7 2.2-1.4.7-.7 1.1-1.4 1.4-2.2.3-.8.5-1.6.5-2.9.1-1.2.1-1.6.1-4.9s0-3.7-.1-4.9c-.1-1.3-.2-2.2-.5-2.9-.3-.8-.7-1.5-1.4-2.2-.7-.7-1.4-1.1-2.2-1.4-.8-.3-1.6-.5-2.9-.5C15.7 0 15.3 0 12 0zm0 5.8a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4zm0 10.2a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.8a1.4 1.4 0 1 0 0 2.9 1.4 1.4 0 0 0 0-2.9z" />
                  </svg>
                </span>
                <span className="text-[10px] text-slate-500">Instagram</span>
              </button>

              {/* TikTok */}
              <button
                type="button"
                onClick={() => handleCopyAndOpen("TikTok", "https://www.tiktok.com/")}
                title="Copy & Share on TikTok"
                aria-label="Share on TikTok"
                className="flex flex-col items-center gap-1 group cursor-pointer"
              >
                <span className="w-9 h-9 rounded-full bg-[#111827] text-white flex items-center justify-center shadow-xs group-hover:scale-110 transition-transform">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                  </svg>
                </span>
                <span className="text-[10px] text-slate-500">TikTok</span>
              </button>

              {/* Telegram */}
              <a
                href={`https://t.me/share/url?url=${encodedUrl}&text=${encodedShortText}`}
                target="_blank"
                rel="noopener noreferrer"
                title="Share on Telegram"
                aria-label="Share on Telegram"
                className="flex flex-col items-center gap-1 group"
              >
                <span className="w-9 h-9 rounded-full bg-[#229ED9] text-white flex items-center justify-center shadow-xs group-hover:scale-110 transition-transform">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M11.94 2C6.45 2 2 6.45 2 11.94s4.45 9.94 9.94 9.94 9.94-4.45 9.94-9.94S17.43 2 11.94 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 0 0-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z" />
                  </svg>
                </span>
                <span className="text-[10px] text-slate-500">Telegram</span>
              </a>

              {/* Email */}
              <a
                href={`mailto:?subject=${encodeURIComponent(`Order Tracking: ${order.orderNumber}`)}&body=${encodedText}`}
                title="Share via Email"
                aria-label="Share via Email"
                className="flex flex-col items-center gap-1 group"
              >
                <span className="w-9 h-9 rounded-full bg-slate-600 text-white flex items-center justify-center shadow-xs group-hover:scale-110 transition-transform">
                  <Mail className="w-4 h-4" />
                </span>
                <span className="text-[10px] text-slate-500">Email</span>
              </a>
            </div>
            {shareHint && (
              <p className="text-[11px] font-medium text-[#1877F2] bg-blue-50 border border-blue-100 rounded px-2.5 py-1.5">
                {shareHint}
              </p>
            )}
          </div>

          <div className="pt-1 flex justify-end">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-1.5 rounded-[6px] bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-[#4D4D4D] transition-colors cursor-pointer"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
