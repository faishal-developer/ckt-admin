"use client";

import React, { useState } from "react";
import { Check, Pencil, CheckCircle2, X } from "lucide-react";
import { StockProductItem, StockStatus } from "@/types/stockReport";

interface StockRowCardProps {
  item: StockProductItem;
  isSelected: boolean;
  onToggleSelect: (id: string) => void;
  onUpdateItem: (updated: StockProductItem) => void;
}

export const StockRowCard: React.FC<StockRowCardProps> = ({
  item,
  isSelected,
  onToggleSelect,
  onUpdateItem,
}) => {
  const [isEditingStock, setIsEditingStock] = useState(false);
  const [tempStock, setTempStock] = useState(item.stock.toString());

  const [isEditingPrice, setIsEditingPrice] = useState(false);
  const [tempPrice, setTempPrice] = useState(item.currentPrice.toString());
  const [tempOriginalPrice, setTempOriginalPrice] = useState(
    item.originalPrice.toString()
  );

  // Recalculate status and colors based on stock value
  const calculateStockStatus = (val: number): StockStatus => {
    if (val <= 0) return "stock-out";
    if (val <= 15) return "low-stock";
    return "in-stock";
  };

  const handleSaveStock = () => {
    const newStock = Math.max(0, parseInt(tempStock, 10) || 0);
    const newStatus = calculateStockStatus(newStock);
    onUpdateItem({
      ...item,
      stock: newStock,
      status: newStatus,
    });
    setIsEditingStock(false);
  };

  const handleSavePrice = () => {
    const newPrice = Math.max(0, parseFloat(tempPrice) || 0);
    const newOrig = Math.max(0, parseFloat(tempOriginalPrice) || 0);
    onUpdateItem({
      ...item,
      currentPrice: newPrice,
      originalPrice: newOrig,
    });
    setIsEditingPrice(false);
  };

  const handleToggleActive = () => {
    onUpdateItem({
      ...item,
      isActive: !item.isActive,
    });
  };

  // Status badge styling helper
  const getStatusBadge = (status: StockStatus) => {
    switch (status) {
      case "in-stock":
        return {
          label: "In Stock",
          pillClass: "bg-[#E8FFEA] text-[#25D366]",
          stockColor: "text-[#25D366]",
        };
      case "low-stock":
        return {
          label: "Low Stock",
          pillClass: "bg-[#DBE5FF] text-[#0059FF]",
          stockColor: "text-[#0059FF]",
        };
      case "stock-out":
        return {
          label: "Stock Out",
          pillClass: "bg-[#FFEAE8] text-[#FF3300]",
          stockColor: "text-[#FF3300]",
        };
    }
  };

  const statusInfo = getStatusBadge(item.status);

  return (
    <div
      className={`w-full max-w-[1080px] mx-auto min-h-[100px] rounded-[5px] bg-white border-[0.5px] px-4 py-2.5 transition-colors flex items-center ${
        isSelected
          ? "border-[#1877F2] ring-1 ring-[#1877F2]/20"
          : "border-[#E2E8F0] hover:border-[#1877F2]/60"
      }`}
    >
      <div className="w-full grid grid-cols-[34px_34px_65px_55px_minmax(280px,1fr)_110px_75px_95px_65px_70px_45px] items-center gap-3">
        {/* Col 1: Selection Checkbox (24.5px x 25.7px, border-[0.5px] border-[#777777]) */}
        <div className="flex items-center">
          <button
            type="button"
            onClick={() => onToggleSelect(item.id)}
            className={`w-[24.5px] h-[25.7px] rounded-[5px] border-[0.5px] border-[#777777] flex items-center justify-center transition-colors cursor-pointer ${
              isSelected ? "bg-[#1877F2] border-[#1877F2]" : "bg-white"
            }`}
            aria-label={`Select product ${item.pid}`}
          >
            {isSelected && <Check className="w-3.5 h-3.5 text-white stroke-[3]" />}
          </button>
        </div>

        {/* Col 2: SN badge (25px x 26px, rounded-[5px], bg-[#F1F4F7], "1" in #777777) */}
        <div className="flex items-center justify-center">
          <div className="w-[25px] h-[26px] rounded-[5px] bg-[#F1F4F7] flex items-center justify-center text-[12px] font-semibold text-[#777777]">
            {item.sn}
          </div>
        </div>

        {/* Col 3: P.ID ("#P2026", text-[15px] font-bold text-[#585858]) */}
        <div className="text-center text-[15px] font-bold text-[#585858]">
          {item.pid}
        </div>

        {/* Col 4: Image (Square placeholder 49px x 49px, rounded-[5px], bg-[#F1F4F7], border border-[#777777]) */}
        <div className="flex items-center justify-center">
          <div className="w-[49px] h-[49px] rounded-[5px] bg-[#F1F4F7] border border-[#777777] flex items-center justify-center overflow-hidden">
            <svg
              className="w-6 h-6 text-[#777777]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <polyline points="21 15 16 10 5 21" />
            </svg>
          </div>
        </div>

        {/* Col 5: Product Name Stack (4 lines, text-[11px]) */}
        <div className="space-y-0.5 min-w-0 pl-2">
          <h4 className="text-[11px] font-semibold text-[#585858] truncate">
            {item.name}
          </h4>
          <p className="text-[11px] text-[#BFBFBF] truncate">
            {item.description}
          </p>
          <p className="text-[11px] text-[#BFBFBF] truncate">{item.category}</p>
          <p className="text-[11px] text-[#BFBFBF] truncate">{item.sku}</p>
        </div>

        {/* Col 6: Price + Quick Edit */}
        <div className="flex items-center justify-center gap-1.5">
          {isEditingPrice ? (
            <div className="flex items-center gap-1">
              <input
                type="number"
                value={tempPrice}
                onChange={(e) => setTempPrice(e.target.value)}
                className="w-12 h-6 border border-[#1877F2] rounded px-1 text-xs font-bold text-[#585858]"
                title="Current Price"
              />
              <input
                type="number"
                value={tempOriginalPrice}
                onChange={(e) => setTempOriginalPrice(e.target.value)}
                className="w-12 h-6 border border-[#9CA3AF] rounded px-1 text-xs text-[#BFBFBF]"
                title="Original Price"
              />
              <button
                type="button"
                onClick={handleSavePrice}
                className="text-emerald-600 hover:text-emerald-700"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setIsEditingPrice(false)}
                className="text-rose-500 hover:text-rose-700"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-1 text-center">
              <span className="font-bold text-[#585858] text-sm">
                {item.currentPrice}
              </span>
              <span className="line-through text-[#BFBFBF] text-xs">
                {item.originalPrice}
              </span>
              <span className="text-[#BFBFBF] text-xs">৳</span>
              <button
                type="button"
                onClick={() => setIsEditingPrice(true)}
                className="w-[30px] h-[30px] rounded-full bg-[#F1F4F7] flex items-center justify-center text-[#BFBFBF] hover:text-[#1877F2] transition-colors cursor-pointer"
                title="Quick Edit Price"
              >
                <Pencil className="w-3 h-3" />
              </button>
            </div>
          )}
        </div>

        {/* Col 7: Stock Count + Quick Edit (Status-Colored) */}
        <div className="flex items-center justify-center gap-1">
          {isEditingStock ? (
            <div className="flex items-center gap-1">
              <input
                type="number"
                min={0}
                value={tempStock}
                onChange={(e) => setTempStock(e.target.value)}
                className="w-10 h-6 border border-[#1877F2] rounded px-1 text-xs font-bold text-center"
              />
              <button
                type="button"
                onClick={handleSaveStock}
                className="text-emerald-600 hover:text-emerald-700"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setIsEditingStock(false)}
                className="text-rose-500 hover:text-rose-700"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-1">
              <span className={`text-[16px] font-bold ${statusInfo.stockColor}`}>
                {item.stock}
              </span>
              <button
                type="button"
                onClick={() => {
                  setTempStock(item.stock.toString());
                  setIsEditingStock(true);
                }}
                className="w-[30px] h-[30px] rounded-full bg-[#F1F4F7] flex items-center justify-center text-[#BFBFBF] hover:text-[#1877F2] transition-colors cursor-pointer"
                title="Quick Edit Stock"
              >
                <Pencil className="w-3 h-3" />
              </button>
            </div>
          )}
        </div>

        {/* Col 8: Status Pill (w-[90px], h-[30px], rounded-full, centered text-[13px] font-semibold) */}
        <div className="flex items-center justify-center">
          <div
            className={`w-[90px] h-[30px] rounded-full flex items-center justify-center text-[13px] font-semibold ${statusInfo.pillClass}`}
          >
            {statusInfo.label}
          </div>
        </div>

        {/* Col 9: T-Sold ("125", text-[15px] font-bold text-[#585858]) */}
        <div className="text-center text-[15px] font-bold text-[#585858]">
          {item.tSold}
        </div>

        {/* Col 10: Action Toggle Switch (w-[60px], h-[30px], rounded-full, border border-[#777777]) */}
        <div className="flex items-center justify-center">
          <button
            type="button"
            onClick={handleToggleActive}
            className="w-[60px] h-[30px] rounded-full bg-white border-[0.5px] border-[#777777] p-[1.5px] flex items-center transition-colors cursor-pointer"
            aria-label="Toggle product status"
          >
            <div
              className={`w-[26px] h-[26px] rounded-full transition-transform shadow-inner ${
                item.isActive
                  ? "translate-x-[28px] bg-[#25D366]"
                  : "translate-x-0 bg-[#BFBFBF]"
              }`}
            />
          </button>
        </div>

        {/* Col 11: Edit Button (30px x 30px, rounded-full, bg-[#F1F4F7], pencil #777777) */}
        <div className="flex items-center justify-center">
          <button
            type="button"
            onClick={() => {
              setTempStock(item.stock.toString());
              setIsEditingStock(true);
            }}
            className="w-[30px] h-[30px] rounded-full bg-[#F1F4F7] flex items-center justify-center text-[#777777] hover:text-[#1877F2] hover:bg-[#E2EDF4] transition-colors cursor-pointer"
            title="Edit Item"
          >
            <Pencil className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
