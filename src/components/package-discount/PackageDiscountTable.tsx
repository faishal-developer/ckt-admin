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

const GRID_COLS =
  "grid grid-cols-[32px_38px_118px_minmax(150px,1.2fr)_152px_74px_66px_82px_86px_88px_46px] items-center gap-1.5";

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
    <div className="w-full mx-auto mt-3 overflow-x-auto">
      <div className="w-full min-w-[1020px] border border-slate-200 rounded-[5px] bg-white overflow-hidden divide-y divide-slate-200">
        {/* Table Header Bar */}
        <div
          className={`w-full h-[42px] bg-[#F9FAFB] px-3 ${GRID_COLS} text-[13px] font-bold text-[#4D4D4D] select-none`}
        >
          {/* Col 1: Master Checkbox */}
          <div className="flex items-center justify-center">
            <button
              type="button"
              onClick={onToggleSelectAll}
              className="w-[24px] h-[24px] rounded-[4.75px] bg-white border border-slate-200 flex items-center justify-center cursor-pointer transition-colors"
              aria-label="Select all packages"
            >
              {allSelected ? (
                <Check className="w-3.5 h-3.5 text-[#1877F2]" strokeWidth={3} />
              ) : someSelected ? (
                <Minus className="w-3.5 h-3.5 text-[#1877F2]" strokeWidth={3} />
              ) : null}
            </button>
          </div>

          {/* Col 2: SN */}
          <div className="text-center">SN</div>

          {/* Col 3: Package ID */}
          <div>Package ID</div>

          {/* Col 4: Package Name */}
          <div>Package Name</div>

          {/* Col 5: Products / Images */}
          <div>Img</div>

          {/* Col 6: Type */}
          <div className="text-center">Type</div>

          {/* Col 7: Value */}
          <div className="text-center">Value</div>

          {/* Col 8: Regular Price */}
          <div className="text-center">Regular</div>

          {/* Col 9: Package Price */}
          <div className="text-center">Package</div>

          {/* Col 10: Status */}
          <div className="text-center">Status</div>

          {/* Col 11: Action */}
          <div className="text-center">Action</div>
        </div>

        {/* Table Rows */}
        {rows.length === 0 ? (
          <div className="w-full h-[100px] bg-white flex items-center justify-center text-sm text-[#808080]">
            No packages found matching the selected criteria.
          </div>
        ) : (
          rows.map((row) => {
            const isSelected = selectedIds.has(row.id);
            const totalProducts = row.bundleCount;

            return (
              <div
                key={row.id}
                className={`w-full min-h-[68px] px-3 py-2 ${GRID_COLS} transition-colors ${
                  isSelected ? "bg-[#F4F8FB]/70" : "bg-white hover:bg-slate-50/60"
                }`}
              >
                {/* Col 1: Row Checkbox */}
                <div className="flex items-center justify-center">
                  <button
                    type="button"
                    onClick={() => onToggleSelect(row.id)}
                    className="w-[24px] h-[24px] rounded-[4.5px] bg-white border border-slate-300 flex items-center justify-center cursor-pointer transition-colors"
                    aria-label={`Select package ${row.packageName}`}
                  >
                    {isSelected && (
                      <Check className="w-3.5 h-3.5 text-[#1877F2]" strokeWidth={3} />
                    )}
                  </button>
                </div>

                {/* Col 2: SN Badge */}
                <div className="flex items-center justify-center">
                  <div className="w-[25px] h-[26px] rounded-[5px] bg-[#F1F4F7] flex items-center justify-center font-bold text-[13px] text-[#4D4D4D]">
                    {row.sn}
                  </div>
                </div>

                {/* Col 3: Package ID & Product Bundle Count */}
                <div className="flex items-center gap-2 min-w-0">
                  <span className="text-[14px] font-bold text-[#4D4D4D] truncate">
                    {row.packageCode}
                  </span>
                  <div className="px-2 h-[20px] rounded-[10px] bg-[#DBE5FF] text-[12px] font-bold text-[#0059FF] flex items-center justify-center shrink-0">
                    {row.bundleCount}
                  </div>
                </div>

                {/* Col 4: Package Name & Bundled Summary */}
                <div className="min-w-0 pr-2">
                  <div className="text-[13px] font-semibold text-[#4D4D4D] truncate">
                    {row.packageName}
                  </div>
                  <div className="text-[12px] text-[#808080] truncate mt-0.5">
                    {row.bundleSummary}
                  </div>
                </div>

                {/* Col 5: Bundled Product Thumbnail Strip */}
                <div className="flex items-center gap-[6px]">
                  {totalProducts <= 3 ? (
                    row.bundledProducts.slice(0, 3).map((prod, idx) => (
                      <div
                        key={prod.id || idx}
                        className="w-[44px] h-[44px] rounded-[4.5px] bg-[#F2F2F2] border border-slate-300 flex items-center justify-center text-[#808080] shrink-0"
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
                          className="w-[44px] h-[44px] rounded-[4.5px] bg-[#F2F2F2] border border-slate-300 flex items-center justify-center text-[#808080] shrink-0"
                          title={prod.name}
                        >
                          <Cpu className="w-5 h-5 text-[#808080]" strokeWidth={1.5} />
                        </div>
                      ))}
                      <div className="w-[44px] h-[44px] rounded-[4.5px] bg-[#F2F2F2] border border-slate-300 flex items-center justify-center text-[13px] font-bold text-[#AAAAAA] shrink-0">
                        +{totalProducts - 2}
                      </div>
                    </>
                  )}
                </div>

                {/* Col 6: Type */}
                <div className="flex items-center justify-center">
                  <div className="px-2.5 h-[26px] rounded-full bg-[#DBE5FF] text-[12px] font-bold text-[#0059FF] flex items-center justify-center whitespace-nowrap">
                    {row.discountTypeLabel}
                  </div>
                </div>

                {/* Col 7: Value */}
                <div className="text-center text-[13px] font-bold text-[#4D4D4D] whitespace-nowrap">
                  {row.discountValue}
                </div>

                {/* Col 8: Regular Price */}
                <div className="text-center text-[13px] font-bold text-[#FF3300] whitespace-nowrap">
                  {row.regularPrice.toLocaleString()}{" "}
                  <span className="font-normal text-[#BFBFBF]">৳</span>
                </div>

                {/* Col 9: Package Price */}
                <div className="text-center text-[13px] font-bold text-[#4D4D4D] whitespace-nowrap">
                  {row.packagePrice.toLocaleString()}{" "}
                  <span className="font-normal text-[#BFBFBF]">৳</span>
                </div>

                {/* Col 10: Status Badge Pill */}
                <div className="flex items-center justify-center">
                  <div
                    className={`w-[82px] h-[26px] rounded-full text-[12px] font-bold flex items-center justify-center ${
                      row.isActive
                        ? "bg-[#E8FFEA] text-[#25D366]"
                        : "bg-[#FFEAE8] text-[#FF3300]"
                    }`}
                  >
                    {row.isActive ? "Active" : "Inactive"}
                  </div>
                </div>

                {/* Col 11: Action Trigger */}
                <div className="flex items-center justify-center">
                  <button
                    type="button"
                    onClick={() => onInspect(row)}
                    className="w-[36px] h-[28px] rounded-full bg-[#E8FFEA] text-[#25D366] flex items-center justify-center hover:brightness-95 transition-all cursor-pointer"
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
