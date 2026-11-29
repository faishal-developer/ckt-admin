"use client";

import React from "react";
import {
  FileText,
  Truck,
  Tag,
  Zap,
  Coins,
  Crown,
  ShieldAlert,
} from "lucide-react";
import { OrderDiscounts } from "./singleOrderTypes";

interface OrderSummaryDiscountsCardProps {
  productSubtotal: number;
  deliveryCharge: number;
  discounts: OrderDiscounts;
  isEditMode: boolean;
  onUpdateAdminDiscount: (amount: number) => void;
  totalDiscount: number;
  grandTotal: number;
}

export function OrderSummaryDiscountsCard({
  productSubtotal,
  deliveryCharge,
  discounts,
  isEditMode,
  onUpdateAdminDiscount,
  totalDiscount,
  grandTotal,
}: OrderSummaryDiscountsCardProps) {
  return (
    <div className="bg-white rounded-[5px] border border-[#E2E8F0] p-4 shadow-xs space-y-3.5 flex flex-col justify-between">
      <div>
        {/* Card Header */}
        <div className="border-b border-[#E2E8F0] pb-2.5">
          <h3 className="text-sm font-bold text-[#4D4D4D]">
            Order Summary
          </h3>
        </div>

        {/* Detailed Breakdown Rows */}
        <div className="mt-3 space-y-1.5 text-xs text-[#4D4D4D]">
          {/* Product Subtotal */}
          <div className="flex items-center justify-between p-2 rounded-[4px] border border-[#E2E8F0]">
            <div className="flex items-center gap-2">
              <FileText className="w-3.5 h-3.5 text-gray-500" />
              <span>Product Subtotal:</span>
            </div>
            <span className="font-bold">{productSubtotal.toLocaleString()} Tk</span>
          </div>

          {/* Delivery Charge */}
          <div className="flex items-center justify-between p-2 rounded-[4px] border border-[#E2E8F0]">
            <div className="flex items-center gap-2">
              <Truck className="w-3.5 h-3.5 text-[#1877F2]" />
              <span>Delivery Charge:</span>
            </div>
            <span className="font-bold">{deliveryCharge.toLocaleString()} Tk</span>
          </div>

          {/* Itemized Applied Customer Discounts */}
          {/* 1. Coupon Discount */}
          <div className="flex items-center justify-between p-2 rounded-[4px] border border-[#E2E8F0] bg-rose-50/20">
            <div className="flex items-center gap-2 text-rose-600 font-medium">
              <Tag className="w-3.5 h-3.5" />
              <span>Coupon Discount ({discounts.couponCode}):</span>
            </div>
            <span className="font-bold text-rose-600">-{discounts.couponDiscountTk} Tk</span>
          </div>

          {/* 2. Free Delivery Discount */}
          <div className="flex items-center justify-between p-2 rounded-[4px] border border-[#E2E8F0] bg-rose-50/20">
            <div className="flex items-center gap-2 text-rose-600 font-medium">
              <Truck className="w-3.5 h-3.5" />
              <span>Free Delivery:</span>
            </div>
            <span className="font-bold text-rose-600">-{discounts.freeDeliveryTk} Tk</span>
          </div>

          {/* 3. Flash Sale Discount */}
          <div className="flex items-center justify-between p-2 rounded-[4px] border border-[#E2E8F0] bg-rose-50/20">
            <div className="flex items-center gap-2 text-rose-600 font-medium">
              <Zap className="w-3.5 h-3.5" />
              <span>Flash Sale:</span>
            </div>
            <span className="font-bold text-rose-600">-{discounts.flashSaleTk} Tk</span>
          </div>

          {/* 4. Package Discount */}
          <div className="flex items-center justify-between p-2 rounded-[4px] border border-[#E2E8F0] bg-rose-50/20">
            <div className="flex items-center gap-2 text-rose-600 font-medium">
              <Zap className="w-3.5 h-3.5" />
              <span>Package Discount:</span>
            </div>
            <span className="font-bold text-rose-600">-{discounts.packageDiscountTk} Tk</span>
          </div>

          {/* 5. Coin Discount */}
          <div className="flex items-center justify-between p-2 rounded-[4px] border border-[#E2E8F0] bg-rose-50/20">
            <div className="flex items-center gap-2 text-rose-600 font-medium">
              <Coins className="w-3.5 h-3.5" />
              <span>Coin Discount:</span>
            </div>
            <span className="font-bold text-rose-600">-{discounts.coinDiscountTk} Tk</span>
          </div>

          {/* 6. Loyalty Customer Discount */}
          <div className="flex items-center justify-between p-2 rounded-[4px] border border-[#E2E8F0] bg-rose-50/20">
            <div className="flex items-center gap-2 text-rose-600 font-medium">
              <Crown className="w-3.5 h-3.5" />
              <span>Loyalty Customer Discount:</span>
            </div>
            <span className="font-bold text-rose-600">-{discounts.loyaltyDiscountTk} Tk</span>
          </div>

          {/* 7. Admin Discount (Editable when Edit Mode is active) */}
          <div className="flex items-center justify-between p-2 rounded-[4px] border border-[#E2E8F0] bg-amber-50/20">
            <div className="flex items-center gap-2 text-amber-700 font-medium">
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>Admin Discount:</span>
            </div>
            {isEditMode ? (
              <div className="flex items-center gap-1">
                <input
                  type="number"
                  min={0}
                  value={discounts.adminDiscountTk}
                  onChange={(e) => onUpdateAdminDiscount(Math.max(0, parseInt(e.target.value, 10) || 0))}
                  className="w-16 h-6 px-1 text-right font-bold border border-amber-300 rounded text-xs bg-white text-amber-800 focus:outline-none focus:border-[#1877F2]"
                />
                <span className="font-bold text-amber-700">Tk</span>
              </div>
            ) : (
              <span className="font-bold text-amber-700">
                {discounts.adminDiscountTk > 0 ? `-${discounts.adminDiscountTk} Tk` : "0 Tk"}
              </span>
            )}
          </div>
        </div>

        {/* Right-Aligned Total Discount Summary */}
        <div className="mt-2.5 pt-2 border-t border-[#E2E8F0] flex justify-end">
          <span className="text-xs font-bold text-rose-600">
            Total Discount: -{totalDiscount.toLocaleString()} Tk
          </span>
        </div>
      </div>

      {/* Final Grand Total Row (Bottom) */}
      <div className="pt-2 border-t border-[#E2E8F0]">
        <div className="flex items-center justify-between p-2.5 rounded-[4px] bg-slate-50/60 border border-[#E2E8F0] text-xs">
          <div className="flex items-center gap-2 text-[#0C3B79] font-bold">
            <Zap className="w-4 h-4 text-amber-500 fill-amber-500" />
            <span className="text-sm">Grand Total:</span>
          </div>
          <span className="font-black text-base text-[#0C3B79]">
            {grandTotal.toLocaleString()} Tk
          </span>
        </div>
      </div>
    </div>
  );
}
