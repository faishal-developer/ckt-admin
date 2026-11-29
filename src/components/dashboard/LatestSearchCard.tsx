"use client";

import React from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { LatestSearchItem } from "@/types/dashboard";
import { MOCK_LATEST_SEARCHES } from "@/data/mockActivityData";

interface LatestSearchCardProps {
  items?: LatestSearchItem[];
  isLoading?: boolean;
}

export const LatestSearchCard: React.FC<LatestSearchCardProps> = ({
  items = MOCK_LATEST_SEARCHES,
  isLoading = false,
}) => {
  return (
    <div className="w-full min-h-[380px] bg-white rounded-[5px] shadow-[0_2px_10px_rgba(0,0,0,0.06)] border border-[#E2E8F0] p-3 flex flex-col justify-between">
      {/* Card Header */}
      <div>
        <div className="px-1 py-1 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Search className="w-4 h-4 text-[#1877F2]" />
            <h3 className="text-[#1877F2] font-bold text-base leading-tight">
              Latest Search (Top 10)
            </h3>
          </div>
          <Link
            href="/dashboard/search-analytics"
            className="w-[100px] h-[25px] rounded-full bg-[#F1F4F7] border border-[#E2EDF4] text-[#4D4D4D] text-xs font-medium flex items-center justify-center hover:bg-[#E2EDF4] transition-colors"
          >
            View All
          </Link>
        </div>

        {/* Table Content */}
        <div className="w-full mt-2.5 overflow-x-auto">
          <table className="w-full text-xs text-[#4D4D4D] border-collapse">
            <thead>
              <tr className="h-[30px] bg-[#F1F4F7] border-y border-[#E2EDF4] font-semibold text-[#4D4D4D]">
                <th className="text-left pl-3 font-semibold">Keyword</th>
                <th className="text-center font-semibold w-24">Result</th>
                <th className="text-right pr-4 font-semibold w-24">Hits</th>
              </tr>
            </thead>
            <tbody>
              {isLoading
                ? Array.from({ length: 10 }).map((_, idx) => (
                    <tr
                      key={idx}
                      className="h-[30px] border-b border-[#E2EDF4] animate-pulse"
                    >
                      <td className="pl-3 py-1.5">
                        <div className="h-3 w-32 bg-gray-200 rounded" />
                      </td>
                      <td className="text-center py-1.5">
                        <div className="h-3 w-10 bg-gray-200 rounded mx-auto" />
                      </td>
                      <td className="text-right pr-4 py-1.5">
                        <div className="h-3 w-12 bg-gray-200 rounded ml-auto" />
                      </td>
                    </tr>
                  ))
                : items.slice(0, 10).map((row) => (
                    <tr
                      key={row.id}
                      className="h-[30px] border-b border-[#E2EDF4] hover:bg-slate-50 transition-colors"
                    >
                      <td className="pl-3 font-medium truncate max-w-[200px]">
                        <Link
                          href={`/dashboard/search-analytics?q=${encodeURIComponent(
                            row.keyword
                          )}`}
                          className="hover:text-[#1877F2] transition-colors hover:underline"
                        >
                          {row.keyword}
                        </Link>
                      </td>
                      <td className="text-center font-medium text-[#666666]">
                        {row.resultCount}
                      </td>
                      <td className="text-right pr-4 font-bold text-[#1877F2]">
                        {row.hits.toLocaleString()}
                      </td>
                    </tr>
                  ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Footer subtle summary note */}
      <div className="px-2 pt-2 text-[11px] text-[#808080] flex items-center justify-between border-t border-[#F1F4F7]">
        <span>Aggregated across all storefront search sessions</span>
        <span className="font-semibold text-[#1877F2]">Realtime Hit Feed</span>
      </div>
    </div>
  );
};
