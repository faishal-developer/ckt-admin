"use client";

import React from "react";
import Link from "next/link";
import { X, Printer, ShoppingBag, MapPin, Phone, Package, ExternalLink } from "lucide-react";
import { OrderRecord } from "./orderDetailsTypes";

interface OrderDetailsModalProps {
  order: OrderRecord | null;
  onClose: () => void;
  onPrint: (order: OrderRecord) => void;
}

export function OrderDetailsModal({ order, onClose, onPrint }: OrderDetailsModalProps) {
  if (!order) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/40 backdrop-blur-2xs flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-white rounded-lg shadow-xl border border-gray-200 overflow-hidden animate-in fade-in zoom-in-95 duration-150">
        {/* Modal Header */}
        <div className="px-6 py-4 bg-[#F8FAFC] border-b border-gray-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#1877F2]" />
            <h3 className="text-base font-bold text-[#0C3B79]">
              Order Details — {order.orderNumber}
            </h3>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-blue-100 text-[#1877F2] font-semibold">
              {order.status}
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-gray-500 hover:bg-gray-200 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-5 text-xs text-[#4D4D4D]">
          {/* Customer & Address Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#F9FAFB] p-4 rounded-lg border border-gray-200">
            <div className="space-y-1.5">
              <span className="font-bold text-[#0C3B79] block text-sm">
                Customer Information
              </span>
              <p className="font-semibold text-[#4D4D4D]">{order.customerName}</p>
              <p className="flex items-center gap-1.5 text-gray-600">
                <Phone className="w-3.5 h-3.5" /> {order.phone}
              </p>
              <p className="flex items-center gap-1.5 text-gray-600">
                <MapPin className="w-3.5 h-3.5" /> {order.address}
              </p>
            </div>

            <div className="space-y-1.5">
              <span className="font-bold text-[#0C3B79] block text-sm">
                Shipping & Consignment
              </span>
              <p>Tracking Code: <strong className="text-[#1877F2]">{order.consignmentId}</strong></p>
              <p>Order Date: {order.timestamp}</p>
              <p>Payment: <strong className="text-[#0C3B79]">{order.paymentStatus.formattedText}</strong></p>
            </div>
          </div>

          {/* Line Items Table */}
          <div>
            <h4 className="font-bold text-[#0C3B79] mb-2.5 flex items-center gap-1.5 text-sm">
              <Package className="w-4 h-4 text-[#1877F2]" /> Ordered Products
            </h4>
            <div className="border border-gray-200 rounded-lg overflow-hidden">
              <table className="w-full text-left">
                <thead className="bg-[#F8FAFC] border-b border-gray-200 text-[11px] font-bold text-gray-600">
                  <tr>
                    <th className="py-2.5 px-3">Item</th>
                    <th className="py-2.5 px-3 text-center">Unit Price</th>
                    <th className="py-2.5 px-3 text-center">Qty</th>
                    <th className="py-2.5 px-3 text-right">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {order.items.map((item) => (
                    <tr key={item.id} className="hover:bg-gray-50/50">
                      <td className="py-2.5 px-3">
                        <div className="font-semibold text-[#4D4D4D]">{item.title}</div>
                        <div className="text-[11px] text-gray-500">{item.variants}</div>
                      </td>
                      <td className="py-2.5 px-3 text-center">{item.unitPrice}৳</td>
                      <td className="py-2.5 px-3 text-center font-bold text-[#0059FF]">{item.quantity}</td>
                      <td className="py-2.5 px-3 text-right font-bold text-[#4D4D4D]">{item.lineTotal}৳</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Totals Summary */}
          <div className="pt-2 border-t border-gray-200 flex justify-end">
            <div className="w-64 space-y-1.5 text-xs">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span className="font-semibold">{order.subtotalTk}৳</span>
              </div>
              <div className="flex justify-between text-emerald-600">
                <span>Discount:</span>
                <span className="font-semibold">-{order.discountTk}৳</span>
              </div>
              <div className="flex justify-between text-sm font-bold text-[#0C3B79] pt-1.5 border-t border-gray-200">
                <span>Grand Total:</span>
                <span>{order.grandTotalTk}৳</span>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3 bg-[#F8FAFC] border-t border-gray-200 flex items-center justify-between">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded text-xs font-semibold text-gray-600 hover:bg-gray-200"
          >
            Close
          </button>
          <div className="flex items-center gap-2">
            <Link
              href={`/orders/${order.orderNumber}`}
              className="px-3.5 py-2 rounded bg-white border border-[#CBD5E1] text-[#0C3B79] text-xs font-semibold hover:bg-gray-50 flex items-center gap-1.5 transition-colors"
            >
              <span>Full Details</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
            <button
              type="button"
              onClick={() => onPrint(order)}
              className="px-4 py-2 rounded bg-[#1877F2] text-white text-xs font-bold hover:bg-[#1664D9] flex items-center gap-1.5 transition-colors"
            >
              <Printer className="w-3.5 h-3.5" /> Print Invoice
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
