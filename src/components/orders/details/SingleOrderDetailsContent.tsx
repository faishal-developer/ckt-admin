"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import {
  SingleOrderItem,
  PaymentTransaction,
  AdminNoteInfo,
  SingleOrderDetailRecord,
} from "./singleOrderTypes";
import { INITIAL_SINGLE_ORDER } from "./singleOrderMockData";
import { SingleOrderTopHeader } from "./SingleOrderTopHeader";
import { OrderItemsTable } from "./OrderItemsTable";
import { FinancialStatementCard } from "./FinancialStatementCard";
import { OrderSummaryDiscountsCard } from "./OrderSummaryDiscountsCard";
import { CustomerAdminNotesCard } from "./CustomerAdminNotesCard";
import { OrderTimelineCard } from "./OrderTimelineCard";
import { DeliveryLocationMapCard } from "./DeliveryLocationMapCard";

interface SingleOrderDetailsContentProps {
  initialOrderId?: string;
}

export const SingleOrderDetailsContent: React.FC<SingleOrderDetailsContentProps> = ({
  initialOrderId,
}) => {
  const [order, setOrder] = useState<SingleOrderDetailRecord>(() => ({
    ...INITIAL_SINGLE_ORDER,
    orderId: initialOrderId || INITIAL_SINGLE_ORDER.orderId,
  }));

  const [isEditMode, setIsEditMode] = useState<boolean>(false);

  // Live Financial Recalculations
  const productSubtotal = useMemo(() => {
    return order.items.reduce(
      (sum, it) => sum + (it.unitPrice * it.quantity - it.itemDiscountTk),
      0
    );
  }, [order.items]);

  const totalDiscount = useMemo(() => {
    const d = order.discounts;
    return (
      d.couponDiscountTk +
      d.freeDeliveryTk +
      d.flashSaleTk +
      d.packageDiscountTk +
      d.coinDiscountTk +
      d.loyaltyDiscountTk +
      d.adminDiscountTk
    );
  }, [order.discounts]);

  const grandTotal = useMemo(() => {
    return Math.max(0, productSubtotal + order.deliveryCharge - totalDiscount);
  }, [productSubtotal, order.deliveryCharge, totalDiscount]);

  // Handlers for Items
  const handleUpdateQuantity = (itemId: string, newQty: number) => {
    setOrder((prev) => ({
      ...prev,
      items: prev.items.map((it) =>
        it.id === itemId ? { ...it, quantity: Math.max(1, newQty) } : it
      ),
    }));
  };

  const handleRemoveItem = (itemId: string) => {
    setOrder((prev) => ({
      ...prev,
      items: prev.items.filter((it) => it.id !== itemId),
    }));
  };

  const handleAddProduct = (item: SingleOrderItem) => {
    setOrder((prev) => {
      const existing = prev.items.find((it) => it.sku === item.sku);
      if (existing) {
        return {
          ...prev,
          items: prev.items.map((it) =>
            it.id === existing.id ? { ...it, quantity: it.quantity + 1 } : it
          ),
        };
      }
      return {
        ...prev,
        items: [...prev.items, item],
      };
    });
  };

  // Handlers for Discounts
  const handleUpdateAdminDiscount = (amount: number) => {
    setOrder((prev) => ({
      ...prev,
      discounts: {
        ...prev.discounts,
        adminDiscountTk: Math.max(0, amount),
      },
    }));
  };

  // Handlers for Payments
  const handleAddPayment = (payment: PaymentTransaction) => {
    setOrder((prev) => ({
      ...prev,
      payments: [payment, ...prev.payments],
    }));
  };

  // Handlers for Notes & Status & Timeline
  const handleAddAdminNote = (noteText: string) => {
    const newNote: AdminNoteInfo = {
      author: "Admin (Current)",
      timestamp: "Just now",
      note: noteText,
    };
    setOrder((prev) => ({
      ...prev,
      adminNotes: [newNote, ...prev.adminNotes],
    }));
  };

  const handleToggleTimelineStep = (stepId: string) => {
    setOrder((prev) => ({
      ...prev,
      timeline: prev.timeline.map((step) =>
        step.id === stepId
          ? {
              ...step,
              completed: !step.completed,
              active: !step.completed,
              time: !step.completed ? "Just now" : undefined,
            }
          : step
      ),
    }));
  };

  const handleStatusChange = (newStatus: SingleOrderDetailRecord["status"]) => {
    setOrder((prev) => ({ ...prev, status: newStatus }));
  };

  return (
    <div className="w-full max-w-[1100px] mx-auto space-y-5 pb-12 font-sans">
      {/* Back Navigation Breadcrumb */}
      <div className="flex items-center justify-between">
        <Link
          href="/orders"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1877F2] hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Orders</span>
        </Link>
        <div className="text-xs text-[#64748B]">
          Admin / Orders / <span className="text-[#000000] font-medium">{order.orderId}</span>
        </div>
      </div>

      {/* Top Header Bar */}
      <SingleOrderTopHeader
        orderId={order.orderId}
        customerId={order.customerId}
        orderTimestamp={order.orderTimestamp}
        status={order.status}
        isEditMode={isEditMode}
        onToggleEditMode={() => setIsEditMode((prev) => !prev)}
        onStatusChange={handleStatusChange}
      />

      {/* Asymmetric 2-Column Desktop Grid Layout */}
      <div className="flex flex-col lg:flex-row gap-5 items-start">
        {/* Left Column (~75% Width) */}
        <div className="w-full lg:w-[73%] flex-1 space-y-5">
          {/* Main Order Items Table */}
          <OrderItemsTable
            items={order.items}
            isEditMode={isEditMode}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onAddProduct={handleAddProduct}
          />

          {/* Lower Left Container: Financial Statement & Order Summary side-by-side */}
          <div className="bg-[#F1F4F7] rounded-[5px] p-4 border border-[#E2E8F0]">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Card 1: Financial Statement / Transaction History */}
              <FinancialStatementCard
                productSubtotal={productSubtotal}
                deliveryCharge={order.deliveryCharge}
                totalDiscount={totalDiscount}
                grandTotal={grandTotal}
                payments={order.payments}
                onAddPayment={handleAddPayment}
              />

              {/* Card 2: Order Summary & Itemized Discounts */}
              <OrderSummaryDiscountsCard
                productSubtotal={productSubtotal}
                deliveryCharge={order.deliveryCharge}
                discounts={order.discounts}
                totalDiscount={totalDiscount}
                grandTotal={grandTotal}
                isEditMode={isEditMode}
                onUpdateAdminDiscount={handleUpdateAdminDiscount}
              />
            </div>
          </div>
        </div>

        {/* Right Sidebar Column (~25% Width, 3 Stacked Cards) */}
        <div className="w-full lg:w-[27%] shrink-0 space-y-4">
          {/* Card 1: Customer Note & Admin Note */}
          <CustomerAdminNotesCard
            customerNote={order.customerNote}
            adminNotes={order.adminNotes}
            onAddAdminNote={handleAddAdminNote}
          />

          {/* Card 2: Order Timeline (Vertical Stepper) */}
          <OrderTimelineCard
            timeline={order.timeline}
            onToggleStep={handleToggleTimelineStep}
          />

          {/* Card 3: Delivery Location Map */}
          <DeliveryLocationMapCard
            location={order.deliveryLocation}
            queryParam={order.googleMapQuery}
            recipientName={order.customerName}
            recipientPhone={order.customerPhone}
          />
        </div>
      </div>
    </div>
  );
};
