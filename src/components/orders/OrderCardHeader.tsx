"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  ShoppingBag,
  Copy,
  Check,
  User,
  MapPin,
  Phone,
  MessageCircle,
  MessageSquare,
  Clock,
  MoreVertical,
  Star,
  AlertTriangle,
  Ban,
  Package,
  CircleDashed,
  SquarePen,
} from "lucide-react";
import { CustomerTag, OrderRecord } from "./orderDetailsTypes";

const CUSTOMER_TAG_OPTIONS: Array<{
  value: CustomerTag;
  label: string;
  description?: string;
  badgeClass: string;
  dotClass: string;
}> = [
  {
    value: "Unassigned",
    label: "Unassigned",
    badgeClass: "bg-slate-100 text-slate-600 border-slate-200",
    dotClass: "bg-slate-400",
  },
  {
    value: "Important",
    label: "Important",
    badgeClass: "bg-amber-50 text-amber-700 border-amber-200",
    dotClass: "bg-amber-500",
  },
  {
    value: "Fraud",
    label: "Fraud",
    badgeClass: "bg-orange-50 text-orange-700 border-orange-200",
    dotClass: "bg-orange-500",
  },
  {
    value: "Banned",
    label: "Banned",
    description: "Can never login",
    badgeClass: "bg-red-50 text-red-700 border-red-200",
    dotClass: "bg-red-600",
  },
  {
    value: "Paikari Buyer",
    label: "Paikari Buyer",
    badgeClass: "bg-indigo-50 text-indigo-700 border-indigo-200",
    dotClass: "bg-indigo-600",
  },
];

const TAG_ICON: Record<CustomerTag, React.ReactNode> = {
  Unassigned: <CircleDashed className="w-3.5 h-3.5 text-slate-400" />,
  Important: <Star className="w-3.5 h-3.5 text-amber-500" />,
  Fraud: <AlertTriangle className="w-3.5 h-3.5 text-orange-500" />,
  Banned: <Ban className="w-3.5 h-3.5 text-red-600" />,
  "Paikari Buyer": <Package className="w-3.5 h-3.5 text-indigo-600" />,
};

interface OrderCardHeaderProps {
  order: OrderRecord;
  isSelected: boolean;
  onToggleSelect: (id: string) => void;
  onEdit: (order: OrderRecord) => void;
  onCustomerTagChange?: (orderId: string, tag: CustomerTag) => void;
}

export function OrderCardHeader({
  order,
  isSelected,
  onToggleSelect,
  onEdit,
  onCustomerTagChange,
}: OrderCardHeaderProps) {
  const [copiedId, setCopiedId] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [localTag, setLocalTag] = useState<CustomerTag>(
    order.customerTag || "Unassigned"
  );
  const menuRef = useRef<HTMLDivElement>(null);

  const activeTag = order.customerTag ?? localTag;
  const activeTagMeta = CUSTOMER_TAG_OPTIONS.find((t) => t.value === activeTag);

  useEffect(() => {
    if (!menuOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, [menuOpen]);

  const handleSelectTag = (tag: CustomerTag) => {
    setLocalTag(tag);
    onCustomerTagChange?.(order.id, tag);
    setMenuOpen(false);
  };

  const handleCopy = (text: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedId(true);
    setTimeout(() => setCopiedId(false), 1500);
  };

  const dialPhone = order.phone.replace(/[^\d+]/g, "");
  const waDigits = order.phone.replace(/\D/g, "");
  const waNumber = waDigits.startsWith("880")
    ? waDigits
    : waDigits.startsWith("0")
    ? `88${waDigits}`
    : waDigits;

  return (
    <div className="flex justify-between items-center flex-wrap gap-3">
      {/* Left Group */}
      <div className="flex items-center flex-wrap gap-2.5">
        {/* Bulk Select Checkbox */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleSelect(order.id);
          }}
          className={`w-[24px] h-[24px] rounded-[5px] border border-slate-300 flex items-center justify-center transition-colors cursor-pointer ${
            isSelected ? "bg-[#1877F2] border-[#1877F2] text-white" : "bg-white"
          }`}
        >
          {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
        </button>

        {/* Order Source & ID */}
        <div className="flex items-center gap-1 text-sm">
          <ShoppingBag className="w-4 h-4 text-[#ABABAB]" />
          <Link
            href={`/orders/${order.orderNumber}`}
            onClick={(e) => e.stopPropagation()}
            className="font-bold text-[#4D4D4D] hover:text-[#1877F2] hover:underline transition-colors"
            title="View order details"
          >
            {order.orderNumber}
          </Link>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleCopy(order.orderNumber);
            }}
            className="p-1 text-[#A8A7A7] hover:text-[#4D4D4D] transition-colors"
            title="Copy Order ID"
          >
            {copiedId ? <Check className="w-3.5 h-3.5 text-green-600" /> : <Copy className="w-3.5 h-3.5" />}
          </button>
        </div>

        {/* Customer Info */}
        <div className="flex items-center gap-2 pl-1">
          <div className="w-[30px] h-[30px] rounded-full bg-[#1877F2] text-white flex items-center justify-center shrink-0">
            <User className="w-4 h-4" />
          </div>
          <div className="flex flex-col items-start justify-center leading-tight">
            <span className="font-medium text-sm text-[#4D4D4D]">
              {order.customerName}
            </span>
            {activeTagMeta && (
              <span
                className={`mt-0.5 inline-flex items-center gap-1 px-1.5 py-[1px] rounded-full border text-[10px] font-semibold leading-tight ${activeTagMeta.badgeClass}`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${activeTagMeta.dotClass}`} />
                {activeTagMeta.label}
              </span>
            )}
          </div>
        </div>

        {/* Delivery Location */}
        <div className="flex items-center gap-1.5 pl-1">
          <div className="w-[25px] h-[25px] rounded-full border border-slate-300 flex items-center justify-center shrink-0">
            <MapPin className="w-3 h-3 text-[#4D4D4D]" />
          </div>
          <span className="text-xs text-[#4D4D4D]">{order.address}</span>
        </div>
      </div>

      {/* Right Group */}
      <div className="flex items-center flex-wrap gap-2.5">
        {/* Phone Number (Icon + Text both open dialer) */}
        <a
          href={`tel:${dialPhone}`}
          onClick={(e) => e.stopPropagation()}
          className="flex items-center gap-1.5 group"
          title={`Call ${order.phone}`}
        >
          <div className="w-[25px] h-[25px] rounded-full border border-[#1877F2] text-[#007AFF] flex items-center justify-center shrink-0 group-hover:bg-blue-50 transition-colors">
            <Phone className="w-3 h-3" />
          </div>
          <span className="text-xs font-medium text-[#4D4D4D] group-hover:text-[#1877F2] transition-colors">
            {order.phone}
          </span>
        </a>

        {/* Quick Contact Badges */}
        <a
          href={`https://m.me/`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="w-[25px] h-[25px] rounded-full border border-[#1877F2] text-[#1877F2] flex items-center justify-center hover:bg-blue-50 transition-colors"
          title="Messenger"
        >
          <MessageCircle className="w-3 h-3" />
        </a>

        <a
          href={`https://wa.me/${waNumber}`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="w-[25px] h-[25px] rounded-full border border-[#00E510] text-[#00E510] flex items-center justify-center hover:bg-green-50 transition-colors"
          title={`Chat on WhatsApp (${order.phone})`}
        >
          <MessageSquare className="w-3 h-3" />
        </a>

        {/* Order Timestamp (extra gap separated from contact buttons) */}
        <div className="flex items-center gap-1.5 text-xs text-[#4D4D4D] ml-3 pl-4 border-l border-slate-200">
          <Clock className="w-4 h-4 text-[#4D4D4D] shrink-0" />
          <span>{order.timestamp}</span>
        </div>

        {/* More Actions Trigger (Set User Type) */}
        <div className="relative" ref={menuRef}>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setMenuOpen((prev) => !prev);
            }}
            aria-label="Set customer type and more actions"
            className="w-[20px] h-[20px] rounded-full border border-slate-300 flex items-center justify-center text-[#4D4D4D] hover:bg-gray-100 transition-colors cursor-pointer"
          >
            <MoreVertical className="w-3 h-3" />
          </button>

          {menuOpen && (
            <div
              onClick={(e) => e.stopPropagation()}
              className="absolute right-0 top-[28px] w-52 bg-white rounded-lg border border-slate-200 shadow-xl py-1.5 z-50 animate-in fade-in zoom-in-95 duration-100"
            >
              <div className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Set User Type
              </div>
              {CUSTOMER_TAG_OPTIONS.map((opt) => {
                const isActive = activeTag === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => handleSelectTag(opt.value)}
                    className={`w-full px-3 py-2 text-left flex items-center justify-between gap-2 text-xs transition-colors cursor-pointer ${
                      isActive
                        ? "bg-blue-50/70 text-[#0C3B79] font-semibold"
                        : "text-[#4D4D4D] hover:bg-slate-50"
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      {TAG_ICON[opt.value]}
                      <div className="min-w-0">
                        <div className="leading-tight truncate">{opt.label}</div>
                        {opt.description && (
                          <div className="text-[10px] font-normal text-red-500 leading-tight">
                            {opt.description}
                          </div>
                        )}
                      </div>
                    </div>
                    {isActive && <Check className="w-3.5 h-3.5 text-[#1877F2] shrink-0" />}
                  </button>
                );
              })}

              <div className="my-1 border-t border-slate-100" />
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onEdit(order);
                }}
                className="w-full px-3 py-1.5 text-left flex items-center gap-2 text-xs text-[#4D4D4D] hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <SquarePen className="w-3.5 h-3.5 text-slate-500" />
                <span>Quick Edit Status</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
