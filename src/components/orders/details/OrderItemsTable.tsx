"use client";

import React, { useState } from "react";
import { Plus, Minus, Trash2, Cpu } from "lucide-react";
import { SingleOrderItem } from "./singleOrderTypes";
import { AddProductModal } from "./AddProductModal";

interface OrderItemsTableProps {
  items: SingleOrderItem[];
  isEditMode: boolean;
  onUpdateQuantity: (itemId: string, newQuantity: number) => void;
  onRemoveItem: (itemId: string) => void;
  onAddProduct: (item: SingleOrderItem) => void;
}

export function OrderItemsTable({
  items,
  isEditMode,
  onUpdateQuantity,
  onRemoveItem,
  onAddProduct,
}: OrderItemsTableProps) {
  const [showAddModal, setShowAddModal] = useState(false);

  const handleDecrement = (item: SingleOrderItem) => {
    if (item.quantity <= 1) {
      if (confirm(`Remove "${item.title}" from this order?`)) {
        onRemoveItem(item.id);
      }
    } else {
      onUpdateQuantity(item.id, item.quantity - 1);
    }
  };

  const handleIncrement = (item: SingleOrderItem) => {
    onUpdateQuantity(item.id, item.quantity + 1);
  };

  const handleQuantityInputChange = (item: SingleOrderItem, valStr: string) => {
    const val = parseInt(valStr, 10);
    if (isNaN(val) || val <= 0) {
      if (confirm(`Remove "${item.title}" from this order?`)) {
        onRemoveItem(item.id);
      }
    } else {
      onUpdateQuantity(item.id, val);
    }
  };

  return (
    <div className="bg-white rounded-[5px] border border-[#E2E8F0] p-4 shadow-xs space-y-3">
      {/* Header & Add Button */}
      <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2.5">
        <div>
          <h3 className="text-sm font-bold text-[#4D4D4D]">
            Order Items & Quantity Adjustments
          </h3>
          <p className="text-[11px] text-[#64748B]">
            {isEditMode
              ? "Edit mode active: Modify quantities directly or add replacement items."
              : "Live items list: Click 'Edit Order' above to adjust customer quantities."}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowAddModal(true)}
          className="h-8 px-3 rounded-[5px] bg-[#1877F2] text-white font-bold text-xs hover:bg-[#1664D9] flex items-center gap-1.5 transition-colors shadow-2xs"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add Product</span>
        </button>
      </div>

      {/* Items Table */}
      <div className="overflow-x-auto pb-1">
        <table className="w-full min-w-[560px] text-left text-xs border-collapse">
          <thead>
            <tr className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-[11px] font-bold text-[#4D4D4D] uppercase tracking-wider">
              <th className="py-2.5 px-3">Product Description</th>
              <th className="py-2.5 px-3 text-center">Unit Price</th>
              <th className="py-2.5 px-3 text-center">Quantity</th>
              <th className="py-2.5 px-3 text-center">Discount</th>
              <th className="py-2.5 px-3 text-right">Line Total</th>
              {isEditMode && <th className="py-2.5 px-2 text-center w-10">Action</th>}
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E8F0]">
            {items.map((item) => (
              <tr key={item.id} className="hover:bg-slate-50/60 transition-colors">
                {/* Product Thumbnail & Details */}
                <td className="py-3 px-3">
                  <div className="flex items-center gap-3">
                    <div className="w-[50px] h-[50px] rounded-[5px] bg-[#F2F2F2] border border-slate-300 overflow-hidden flex items-center justify-center shrink-0">
                      {item.imageUrl ? (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={item.imageUrl}
                          alt={item.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <Cpu className="w-5 h-5 text-[#9CA3AF]" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="font-semibold text-[#4D4D4D] truncate max-w-xs sm:max-w-sm">
                        {item.title}
                      </p>
                      <p className="text-[11px] text-[#9CA3AF] truncate">
                        {item.variants}
                      </p>
                      <p className="text-[10px] text-[#9CA3AF]">
                        SKU: {item.sku} • {item.category}
                      </p>
                    </div>
                  </div>
                </td>

                {/* Unit Price */}
                <td className="py-3 px-3 text-center font-medium text-[#4D4D4D] whitespace-nowrap">
                  {item.unitPrice} Tk
                </td>

                {/* Interactive Quantity Control */}
                <td className="py-3 px-3">
                  <div className="flex items-center justify-center gap-1">
                    <button
                      type="button"
                      onClick={() => handleDecrement(item)}
                      className="w-7 h-7 rounded border border-slate-200 bg-white hover:bg-gray-100 flex items-center justify-center text-[#4D4D4D] transition-colors"
                      title="Decrease quantity"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <input
                      type="number"
                      min={1}
                      value={item.quantity}
                      onChange={(e) => handleQuantityInputChange(item, e.target.value)}
                      className="w-12 h-7 text-center font-bold border border-slate-200 rounded text-xs bg-white text-[#4D4D4D] focus:outline-none focus:border-[#1877F2]"
                    />
                    <button
                      type="button"
                      onClick={() => handleIncrement(item)}
                      className="w-7 h-7 rounded border border-slate-200 bg-white hover:bg-gray-100 flex items-center justify-center text-[#4D4D4D] transition-colors"
                      title="Increase quantity"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </td>

                {/* Item-Level Discount */}
                <td className="py-3 px-3 text-center text-gray-500 whitespace-nowrap">
                  {item.itemDiscountTk > 0 ? (
                    <span className="text-emerald-600 font-semibold">
                      -{item.itemDiscountTk} Tk
                    </span>
                  ) : (
                    <span>0 Tk</span>
                  )}
                </td>

                {/* Line Subtotal */}
                <td className="py-3 px-3 text-right font-bold text-[#0C3B79] whitespace-nowrap">
                  {(item.unitPrice * item.quantity - item.itemDiscountTk).toLocaleString()} Tk
                </td>

                {/* Action (when edit mode is active) */}
                {isEditMode && (
                  <td className="py-3 px-2 text-center">
                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.id)}
                      className="p-1 rounded text-rose-500 hover:bg-rose-50 transition-colors"
                      title="Remove product"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add Product Modal */}
      <AddProductModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onAddProduct={onAddProduct}
      />
    </div>
  );
}
