"use client";

import React, { useState } from "react";
import { Tag, CheckCircle2, AlertCircle, ArrowUpDown } from "lucide-react";
import { CouponDetailItem } from "@/types/couponAnalytics";

interface CouponDetailsTableProps {
  details: CouponDetailItem[];
  searchQuery: string;
}

export const CouponDetailsTable: React.FC<CouponDetailsTableProps> = ({
  details,
  searchQuery,
}) => {
  const [sortField, setSortField] = useState<keyof CouponDetailItem>("totalRedemptions");
  const [sortAsc, setSortAsc] = useState<boolean>(false);

  const filtered = details.filter((item) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      item.code.toLowerCase().includes(q) ||
      item.campaignName.toLowerCase().includes(q) ||
      item.type.toLowerCase().includes(q)
    );
  });

  const sorted = [...filtered].sort((a, b) => {
    const valA = a[sortField];
    const valB = b[sortField];
    if (typeof valA === "number" && typeof valB === "number") {
      return sortAsc ? valA - valB : valB - valA;
    }
    return sortAsc
      ? String(valA).localeCompare(String(valB))
      : String(valB).localeCompare(String(valA));
  });

  const handleSort = (field: keyof CouponDetailItem) => {
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(false);
    }
  };

  return (
    <div className="w-full max-w-[1080px] mx-auto mt-[40px] bg-white border border-slate-200 rounded-[5px] p-5 shadow-xs">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-4 border-b border-[#E2E8F0] gap-2">
        <div>
          <h3 className="font-bold text-base text-[#4D4D4D] flex items-center gap-2">
            <Tag size={18} className="text-[#1877F2]" />
            Coupon Redemption Breakdown
          </h3>
          <p className="text-xs text-[#808080] mt-0.5">
            Detailed performance log of all active and historical promotional vouchers
          </p>
        </div>
        <span className="text-xs font-semibold px-2.5 py-1 rounded bg-[#F9FAFB] text-[#4D4D4D] border border-[#E2E8F0]">
          Showing {sorted.length} Records
        </span>
      </div>

      {/* Table Content */}
      <div className="mt-4 overflow-x-auto">
        <table className="w-full text-left border-collapse text-xs">
          <thead>
            <tr className="bg-[#F9FAFB] border-b border-slate-200 text-[#4D4D4D] font-bold">
              <th className="py-2.5 px-3">Coupon Code</th>
              <th className="py-2.5 px-3">Campaign Name</th>
              <th className="py-2.5 px-3">Type</th>
              <th className="py-2.5 px-3">Discount</th>
              <th className="py-2.5 px-3">Min Spend</th>
              <th
                className="py-2.5 px-3 cursor-pointer hover:text-[#1877F2]"
                onClick={() => handleSort("totalRedemptions")}
              >
                <div className="flex items-center gap-1">
                  <span>Redemptions</span>
                  <ArrowUpDown size={12} />
                </div>
              </th>
              <th
                className="py-2.5 px-3 cursor-pointer hover:text-[#1877F2]"
                onClick={() => handleSort("totalDiscountGiven")}
              >
                <div className="flex items-center gap-1">
                  <span>Total Discount</span>
                  <ArrowUpDown size={12} />
                </div>
              </th>
              <th
                className="py-2.5 px-3 cursor-pointer hover:text-[#1877F2]"
                onClick={() => handleSort("totalRevenue")}
              >
                <div className="flex items-center gap-1">
                  <span>Order Revenue</span>
                  <ArrowUpDown size={12} />
                </div>
              </th>
              <th className="py-2.5 px-3">Expiry</th>
              <th className="py-2.5 px-3 text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E8F0]">
            {sorted.map((item) => (
              <tr
                key={item.id}
                className="hover:bg-[#F8FAFC] transition-colors text-[#585858]"
              >
                <td className="py-3 px-3 font-bold text-[#1877F2]">
                  <span className="px-2 py-0.5 rounded bg-[#1877F2]/10 border border-[#1877F2]/20 font-mono text-[11px]">
                    {item.code}
                  </span>
                </td>
                <td className="py-3 px-3 font-medium text-[#4D4D4D]">{item.campaignName}</td>
                <td className="py-3 px-3">{item.type}</td>
                <td className="py-3 px-3 font-semibold text-[#4D4D4D]">{item.discountRate}</td>
                <td className="py-3 px-3">৳{item.minSpend.toLocaleString()}</td>
                <td className="py-3 px-3 font-bold text-[#4D4D4D]">
                  {item.totalRedemptions.toLocaleString()}
                </td>
                <td className="py-3 px-3 font-semibold text-[#FF3300]">
                  ৳{item.totalDiscountGiven.toLocaleString()}
                </td>
                <td className="py-3 px-3 font-bold text-[#25D366]">
                  ৳{item.totalRevenue.toLocaleString()}
                </td>
                <td className="py-3 px-3 text-[#808080]">{item.expiryDate}</td>
                <td className="py-3 px-3 text-right">
                  {item.status === "Active" ? (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#E8FFEA] text-[#25D366]">
                      <CheckCircle2 size={10} />
                      Active
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#FFEAE8] text-[#FF3300]">
                      <AlertCircle size={10} />
                      Expired
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
