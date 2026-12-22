"use client";

import React from "react";
import { useRouter } from "next/navigation";
import {
  CreditCard,
  BadgeCheck,
  Banknote,
  Truck,
  Eye,
  Printer,
  Share2,
  SquarePen,
} from "lucide-react";
import { OrderRecord } from "./orderDetailsTypes";
import { OrderCardHeader } from "./OrderCardHeader";
import { OrderCardFinancialBar } from "./OrderCardFinancialBar";
import { OrderProductRow } from "./OrderProductRow";

interface OrderCardProps {
  order: OrderRecord;
  isSelected: boolean;
  onToggleSelect: (id: string) => void;
  onView: (order: OrderRecord) => void;
  onPrint: (order: OrderRecord) => void;
  onShare: (order: OrderRecord) => void;
  onEdit: (order: OrderRecord) => void;
}

export function OrderCard({
  order,
  isSelected,
  onToggleSelect,
  onView,
  onPrint,
  onShare,
  onEdit,
}: OrderCardProps) {
  const router = useRouter();

  // Order status badge styling
  const getStatusBadgeClass = () => {
    switch (order.status) {
      case "Approved":
        return "bg-[#22B573] text-white";
      case "Processing":
        return "bg-[#1877F2] text-white";
      case "Pending":
        return "bg-amber-500 text-white";
      case "Cancel":
        return "bg-red-500 text-white";
      case "Delivered":
        return "bg-emerald-600 text-white";
      case "On Hold":
        return "bg-purple-600 text-white";
      case "Shipped":
        return "bg-blue-600 text-white";
      default:
        return "bg-gray-600 text-white";
    }
  };

  // Payment status badge styling
  const getPaymentBadge = () => {
    const isPartial = order.paymentStatus.type === "Partial";
    const isPaid = order.paymentStatus.type === "Paid";
    const isCOD = order.paymentStatus.type === "Full COD";

    if (isPartial) {
      return (
        <span className="h-[30px] rounded-full px-3.5 text-xs font-semibold border border-[#FF00FF] text-[#FF00FF] flex items-center gap-1.5 bg-white">
          <CreditCard className="w-3.5 h-3.5" />
          {order.paymentStatus.formattedText}
        </span>
      );
    }
    if (isPaid) {
      return (
        <span className="h-[30px] rounded-full px-3.5 text-xs font-semibold border border-[#22B573] text-[#22B573] flex items-center gap-1.5 bg-white">
          <BadgeCheck className="w-3.5 h-3.5" />
          {order.paymentStatus.formattedText}
        </span>
      );
    }
    if (isCOD) {
      return (
        <span className="h-[30px] rounded-full px-3.5 text-xs font-semibold border border-slate-300 text-[#4D4D4D] flex items-center gap-1.5 bg-white">
          <Banknote className="w-3.5 h-3.5" />
          {order.paymentStatus.formattedText}
        </span>
      );
    }
    return (
      <span className="h-[30px] rounded-full px-3.5 text-xs font-semibold border border-[#007AFF] text-[#007AFF] flex items-center gap-1.5 bg-white">
        <Truck className="w-3.5 h-3.5" />
        {order.paymentStatus.formattedText}
      </span>
    );
  };

  return (
    <div
      onClick={() => router.push(`/orders/${order.orderNumber}`)}
      className="bg-white border-2 border-[#E2E8F0] rounded-[4px] p-4 shadow-xs space-y-3 transition-all hover:border-[#1877F2]/60 hover:shadow-md cursor-pointer"
    >
      {/* Band A: Top Customer & Metadata Header */}
      <OrderCardHeader
        order={order}
        isSelected={isSelected}
        onToggleSelect={onToggleSelect}
        onEdit={onEdit}
      />

      {/* Band B: Middle Financial & Tracking Bar */}
      <OrderCardFinancialBar order={order} />

      {/* Band C: Bottom Product Line Items & Order Actions Area */}
      <div className="flex flex-col lg:flex-row justify-between gap-4 pt-1">
        {/* Left Column: Stacked Product Line Items */}
        <div className="space-y-2 flex-1">
          {order.items.map((item, idx) => (
            <OrderProductRow key={item.id} item={item} index={idx} />
          ))}
        </div>

        {/* Right Column: Status Badges, Grand Total & Actions */}
        <div className="flex items-center gap-3 self-start lg:self-center flex-wrap shrink-0">
          {/* Order Status Pill */}
          <div className={`h-[30px] rounded-full px-4 text-xs font-semibold flex items-center justify-center ${getStatusBadgeClass()}`}>
            {order.status}
          </div>

          {/* Payment Status Pill */}
          {getPaymentBadge()}

          {/* Grand Total Display */}
          <span className="text-xl font-bold text-[#4D4D4D] px-1">
            {order.grandTotalTk}৳
          </span>

          {/* 4 Action Icon Buttons */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onView(order);
              }}
              className="w-[30px] h-[30px] rounded-[5px] bg-[#F9FAFB] border border-gray-200 text-[#4D4D4D] hover:bg-gray-100 flex items-center justify-center transition-colors cursor-pointer"
              title="View Order"
            >
              <Eye className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onPrint(order);
              }}
              className="w-[30px] h-[30px] rounded-[5px] bg-[#F9FAFB] border border-gray-200 text-[#4D4D4D] hover:bg-gray-100 flex items-center justify-center transition-colors cursor-pointer"
              title="Print Invoice"
            >
              <Printer className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onShare(order);
              }}
              className="w-[30px] h-[30px] rounded-[5px] bg-[#F9FAFB] border border-gray-200 text-[#4D4D4D] hover:bg-gray-100 flex items-center justify-center transition-colors cursor-pointer"
              title="Share / Tracking"
            >
              <Share2 className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onEdit(order);
              }}
              className="w-[30px] h-[30px] rounded-[5px] bg-[#F9FAFB] border border-gray-200 text-[#4D4D4D] hover:bg-gray-100 flex items-center justify-center transition-colors cursor-pointer"
              title="Edit Order"
            >
              <SquarePen className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
