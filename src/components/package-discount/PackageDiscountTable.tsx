"use client";

import React from "react";
import { Check, Minus, Eye, Cpu } from "lucide-react";
import { PackageDiscountRow } from "./types";

interface PackageDiscountTableProps {
  rows: PackageDiscountRow[];
  selectedIds: Set<string>;
  onToggleSelect: (id: string) => void;
  onToggleSelectAll: () => void;
  onInspect: (pkg: PackageDiscountRow) => void;
}

export const PackageDiscountTable: React.FC<PackageDiscountTableProps> = ({
  rows,
  selectedIds,
  onToggleSelect,
  onToggleSelectAll,
  onInspect,
}) => {
  const allSelected = rows.length > 0 && rows.every((r) => selectedIds.has(r.id));
  const someSelected = rows.some((r) => selectedIds.has(r.id)) && !allSelected;

  return (
    <div className="w-full max-w-[1080px] mx-auto mt-[20px] overflow-x-auto">
      <div className="min-w-[1040px]">
        {/* Table Header Bar */}
        <div className="w-full h-[42px] rounded-[2px] bg-[#F9FAFB] border border-[#9CA3AF] px-[20px] flex items-center justify-between text-[13px] font-bold text-[#4D4D4D]">
          {/* Col 1: Master Checkbox */}
          <div className="w-[35px] flex items-center">
            <button
              type="button"
              onClick={onToggleSelectAll}
              className="w-[24.5px] h-[25.7px] rounded-[4.75px] bg-white border-[0.5px] border-[#4D4D4D] flex items-center justify-center cursor-pointer transition-colors"
              aria-label="Select all packages"
            >
              {allSelected ? (
                <Check className="w-4 h-4 text-[#1877F2]" strokeWidth={3} />
              ) : someSelected ? (
                <Minus className="w-4 h-4 text-[#1877F2]" strokeWidth={3} />
              ) : null}
            </button>
          </div>

          {/* Col 2: SN */}
          <div className="w-[40px] text-center">SN</div>

          {/* Col 3: Package ID */}
          <div className="w-[130px] pl-1">Package ID</div>

          {/* Col 4: Package Name */}
          <div className="w-[190px] pl-1">Package Name</div>

          {/* Col 5: Img */}
          <div className="w-[165px] text-center">Img</div>

          {/* Col 6: Type Performa */}
          <div className="w-[135px] text-center">Type Performa</div>

          {/* Col 7: Discount Status */}
          <div className="w-[260px] pl-2">Discount Status</div>

          {/* Col 8: Action */}
          <div className="w-[45px] text-center">Action</div>
        </div>

        {/* Table Row Cards */}
        {rows.length === 0 ? (
          <div className="mt-[10px] w-full h-[100px] rounded-[5px] bg-white border-2 border-dashed border-[#E2E8F0] flex items-center justify-center text-sm text-[#808080]">
            No packages found matching the selected criteria.
          </div>
        ) : (
          rows.map((row) => {
            const isSelected = selectedIds.has(row.id);
            const totalProducts = row.bundleCount;

            return (
              <div
                key={row.id}
                className={`w-full h-[70px] rounded-[5px] bg-white border-2 px-[20px] flex items-center justify-between mt-[10px] transition-colors ${
                  isSelected
                    ? "border-[#1877F2] bg-[#F4F8FB]/30"
                    : "border-[#E2E8F0] hover:border-[#1877F2]/50"
                }`}
              >
                {/* Col 1: Row Checkbox */}
                <div className="w-[35px] flex items-center">
                  <button
                    type="button"
                    onClick={() => onToggleSelect(row.id)}
                    className="w-[24px] h-[25.2px] rounded-[4.5px] bg-white border border-[#4D4D4D] flex items-center justify-center cursor-pointer transition-colors"
                    aria-label={`Select package ${row.packageName}`}
                  >
                    {isSelected && (
                      <Check className="w-3.5 h-3.5 text-[#1877F2]" strokeWidth={3} />
                    )}
                  </button>
                </div>

                {/* Col 2: SN Badge */}
                <div className="w-[40px] flex items-center justify-center">
                  <div className="w-[25px] h-[26.2px] rounded-[5px] bg-[#F1F4F7] flex items-center justify-center font-bold text-[13px] text-[#4D4D4D]">
                    {row.sn}
                  </div>
                </div>

                {/* Col 3: Package ID & Product Bundle Count */}
                <div className="w-[130px] flex items-center justify-between pr-3">
                  <span className="text-[14px] font-bold text-[#4D4D4D]">
                    {row.packageCode}
                  </span>
                  <div className="w-[30px] h-[20px] rounded-[10px] bg-[#DBE5FF] text-[12px] font-bold text-[#0059FF] flex items-center justify-center shadow-xs">
                    {row.bundleCount}
                  </div>
                </div>

                {/* Col 4: Package Name & Bundled Summary */}
                <div className="w-[190px] pr-2">
                  <div className="text-[13px] font-semibold text-[#4D4D4D] truncate">
                    {row.packageName}
                  </div>
                  <div className="text-[12px] text-[#4D4D4D] truncate mt-0.5">
                    {row.bundleSummary}
                  </div>
                </div>

                {/* Col 5: Bundled Product Thumbnail Strip */}
                <div className="w-[165px] flex items-center gap-[6px]">
                  {/* Thumbnails logic: 2 or 3 items show images. > 3 items show 2 images + overflow badge */}
                  {totalProducts <= 3 ? (
                    row.bundledProducts.slice(0, 3).map((prod, idx) => (
                      <div
                        key={prod.id || idx}
                        className="w-[49px] h-[49px] rounded-[4.5px] bg-[#F2F2F2] border border-[#4D4D4D] flex items-center justify-center text-[#808080] shrink-0"
                        title={prod.name}
                      >
                        <Cpu className="w-5 h-5 text-[#808080]" strokeWidth={1.5} />
                      </div>
                    ))
                  ) : (
                    <>
                      {row.bundledProducts.slice(0, 2).map((prod, idx) => (
                        <div
                          key={prod.id || idx}
                          className="w-[49px] h-[49px] rounded-[4.5px] bg-[#F2F2F2] border border-[#4D4D4D] flex items-center justify-center text-[#808080] shrink-0"
                          title={prod.name}
                        >
                          <Cpu className="w-5 h-5 text-[#808080]" strokeWidth={1.5} />
                        </div>
                      ))}
                      {/* Slot 3: Overflow Counter Badge (+1 for 4, +2 for 5, etc.) */}
                      <div className="w-[49px] h-[49px] rounded-[4.5px] bg-[#F2F2F2] border border-[#4D4D4D] flex items-center justify-center text-[14px] font-bold text-[#AAAAAA] shrink-0">
                        +{totalProducts - 2}
                      </div>
                    </>
                  )}
                </div>

                {/* Col 6: Type Performa */}
                <div className="w-[135px] flex items-center gap-[15px] justify-center">
                  <div className="w-[65px] h-[30px] rounded-full bg-[#DBE5FF] text-[12px] font-bold text-[#0059FF] flex items-center justify-center shadow-xs">
                    {row.discountTypeLabel}
                  </div>
                  <span className="text-[14px] font-bold text-[#4D4D4D]">
                    {row.discountValue}
                  </span>
                </div>

                {/* Col 7: Discount Status & Pricing */}
                <div className="w-[260px] flex items-center justify-between px-1">
                  {/* Regular Price */}
                  <div className="text-[14px] font-bold text-[#FF3300]">
                    {row.regularPrice}{" "}
                    <span className="text-[14px] font-normal text-[#BFBFBF]">৳</span>
                  </div>

                  {/* Package Price */}
                  <div className="text-[14px] font-bold text-[#4D4D4D]">
                    {row.packagePrice.toLocaleString()}{" "}
                    <span className="text-[14px] font-normal text-[#BFBFBF]">৳</span>
                  </div>

                  {/* Status Badge Pill */}
                  <div
                    className={`w-[100px] h-[30px] rounded-full text-[12px] font-bold flex items-center justify-center shadow-xs ${
                      row.isActive
                        ? "bg-[#E8FFEA] text-[#25D366]"
                        : "bg-[#FFEAE8] text-[#FF3300]"
                    }`}
                  >
                    {row.isActive ? "Active" : "Inactive"}
                  </div>
                </div>

                {/* Col 8: Action Trigger */}
                <div className="w-[45px] flex items-center justify-center">
                  <button
                    type="button"
                    onClick={() => onInspect(row)}
                    className="w-[40px] h-[30px] rounded-full bg-[#E8FFEA] text-[#25D366] flex items-center justify-center hover:brightness-95 transition-all shadow-xs cursor-pointer"
                    title="View Package Details"
                  >
                    <Eye className="w-4 h-4 text-[#25D366]" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
