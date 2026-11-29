"use client";

import React, { useState } from "react";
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
} from "lucide-react";
import { OrderRecord } from "./orderDetailsTypes";

interface OrderCardHeaderProps {
  order: OrderRecord;
  isSelected: boolean;
  onToggleSelect: (id: string) => void;
  onEdit: (order: OrderRecord) => void;
}

export function OrderCardHeader({
  order,
  isSelected,
  onToggleSelect,
  onEdit,
}: OrderCardHeaderProps) {
  const [copiedId, setCopiedId] = useState(false);

  const handleCopy = (text: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedId(true);
    setTimeout(() => setCopiedId(false), 1500);
  };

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
          className={`w-[24px] h-[24px] rounded-[5px] border border-[#4D4D4D] flex items-center justify-center transition-colors cursor-pointer ${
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
          <span className="font-medium text-sm text-[#4D4D4D]">
            {order.customerName}
          </span>
        </div>

        {/* Delivery Location */}
        <div className="flex items-center gap-1.5 pl-1">
          <div className="w-[25px] h-[25px] rounded-full border border-[#4D4D4D] flex items-center justify-center shrink-0">
            <MapPin className="w-3 h-3 text-[#4D4D4D]" />
          </div>
          <span className="text-xs text-[#4D4D4D]">{order.address}</span>
        </div>
      </div>

      {/* Right Group */}
      <div className="flex items-center flex-wrap gap-2.5">
        {/* Phone Number */}
        <div className="flex items-center gap-1.5">
          <div className="w-[25px] h-[25px] rounded-full border border-[#1877F2] text-[#007AFF] flex items-center justify-center shrink-0">
            <Phone className="w-3 h-3" />
          </div>
          <a
            href={`tel:${order.phone}`}
            onClick={(e) => e.stopPropagation()}
            className="text-xs font-medium text-[#4D4D4D] hover:text-[#1877F2] transition-colors"
          >
            {order.phone}
          </a>
        </div>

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
          href={`https://wa.me/88${order.phone}`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="w-[25px] h-[25px] rounded-full border border-[#00E510] text-[#00E510] flex items-center justify-center hover:bg-green-50 transition-colors"
          title="WhatsApp"
        >
          <MessageSquare className="w-3 h-3" />
        </a>

        {/* Order Timestamp */}
        <div className="flex items-center gap-1 text-xs text-[#4D4D4D] pl-1">
          <Clock className="w-4 h-4 text-[#4D4D4D] shrink-0" />
          <span>{order.timestamp}</span>
        </div>

        {/* More Actions Trigger */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onEdit(order);
          }}
          className="w-[20px] h-[20px] rounded-full border border-[#4D4D4D] flex items-center justify-center text-[#4D4D4D] hover:bg-gray-100 transition-colors"
        >
          <MoreVertical className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
}
