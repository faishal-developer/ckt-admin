"use client";

import React from "react";
import { SearchPillTabId } from "@/types/searchAnalytics";
import {
  MOCK_KEYWORD_ROWS,
  MOCK_USER_SUMMARY_ROWS,
} from "@/data/mockSearchAnalyticsData";

interface SearchSubViewsProps {
  activeTab: SearchPillTabId;
  searchQuery: string;
}

export const SearchSubViews: React.FC<SearchSubViewsProps> = ({
  activeTab,
  searchQuery,
}) => {
  const query = searchQuery.toLowerCase();

  // Filter keywords
  const filteredKeywords = MOCK_KEYWORD_ROWS.filter((k) => {
    const matchesSearch =
      k.keyword.toLowerCase().includes(query) ||
      k.category.toLowerCase().includes(query);

    if (activeTab === "top-match") {
      return matchesSearch && k.matchStatus === "match";
    }
    if (activeTab === "top-not-match") {
      return matchesSearch && k.matchStatus === "not-match";
    }
    return matchesSearch;
  });

  const filteredUsers = MOCK_USER_SUMMARY_ROWS.filter(
    (u) =>
      u.userName.toLowerCase().includes(query) ||
      u.userId.toLowerCase().includes(query) ||
      u.lastKeyword.toLowerCase().includes(query)
  );

  if (activeTab === "summary") {
    return (
      <div className="w-full bg-white rounded-[10px] border border-[#9CA3AF]/40 p-6 shadow-sm">
        <h3 className="text-base font-bold text-[#0C3B79] mb-4">
          Search Intelligence & Intent Summary
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 rounded-[8px] bg-[#F9FAFB] border border-[#E2EDF4]">
            <span className="text-xs text-[#808080] font-medium">Match Search Ratio</span>
            <div className="text-2xl font-bold text-[#1877F2] mt-1">74.1%</div>
            <p className="text-[11px] text-[#25D366] mt-0.5">High catalog alignment</p>
          </div>
          <div className="p-4 rounded-[8px] bg-[#F9FAFB] border border-[#E2EDF4]">
            <span className="text-xs text-[#808080] font-medium">Zero Results Rate</span>
            <div className="text-2xl font-bold text-[#FF3B30] mt-1">25.9%</div>
            <p className="text-[11px] text-[#808080] mt-0.5">750 missed buyer queries</p>
          </div>
          <div className="p-4 rounded-[8px] bg-[#F9FAFB] border border-[#E2EDF4]">
            <span className="text-xs text-[#808080] font-medium">Search Conversion Velocity</span>
            <div className="text-2xl font-bold text-[#1877F2] mt-1">6.50%</div>
            <p className="text-[11px] text-[#25D366] mt-0.5">+1.2% vs previous period</p>
          </div>
        </div>
      </div>
    );
  }

  if (activeTab === "user-summary") {
    return (
      <div className="w-full bg-white rounded-[10px] border border-[#9CA3AF]/40 p-5 shadow-sm overflow-x-auto">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-base font-bold text-[#0C3B79]">
            Active Customer Search Activity
          </h3>
          <span className="text-xs text-[#808080]">
            Showing {filteredUsers.length} user records
          </span>
        </div>

        <table className="w-full min-w-[700px] text-left border-collapse">
          <thead>
            <tr className="h-9 bg-[#F9FAFB] text-xs font-semibold text-[#4D4D4D] border-b border-[#E2EDF4]">
              <th className="px-4">User ID</th>
              <th className="px-4">Customer</th>
              <th className="px-4 text-center">Total Queries</th>
              <th className="px-4">Last Keyword</th>
              <th className="px-4 text-center">Matched</th>
              <th className="px-4 text-center">Conversion</th>
              <th className="px-4 text-right">Time</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map((u) => (
              <tr
                key={u.userId}
                className="h-12 border-b border-[#E2EDF4] text-xs hover:bg-gray-50/70 transition-colors"
              >
                <td className="px-4 font-mono font-medium text-[#1877F2]">
                  {u.userId}
                </td>
                <td className="px-4 font-semibold text-[#4D4D4D]">
                  {u.userName}
                </td>
                <td className="px-4 text-center font-bold text-[#4D4D4D]">
                  {u.queryCount}
                </td>
                <td className="px-4 text-[#4D4D4D] italic">{u.lastKeyword}</td>
                <td className="px-4 text-center font-semibold text-[#25D366]">
                  {u.matchedCount}
                </td>
                <td className="px-4 text-center">
                  <span
                    className={`inline-block px-2 py-0.5 rounded-full text-[10.5px] font-bold ${
                      u.converted
                        ? "bg-[#25D366]/15 text-[#25D366]"
                        : "bg-gray-100 text-[#808080]"
                    }`}
                  >
                    {u.converted ? "Converted" : "Browsing"}
                  </span>
                </td>
                <td className="px-4 text-right text-[#808080]">{u.timestamp}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  // All Keyword, Top Match, and Top Not Match views
  return (
    <div className="w-full bg-white rounded-[10px] border border-[#9CA3AF]/40 p-5 shadow-sm overflow-x-auto">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-base font-bold text-[#0C3B79] capitalize">
          {activeTab.replace("-", " ")} Catalog Breakdown
        </h3>
        <span className="text-xs text-[#808080]">
          {filteredKeywords.length} keywords identified
        </span>
      </div>

      <table className="w-full min-w-[760px] text-left border-collapse">
        <thead>
          <tr className="h-9 bg-[#F9FAFB] text-xs font-semibold text-[#4D4D4D] border-b border-[#E2EDF4]">
            <th className="px-4">Keyword Query</th>
            <th className="px-4">Category</th>
            <th className="px-4 text-center">Total Hits</th>
            <th className="px-4 text-center">Result Count</th>
            <th className="px-4 text-center">Conversion</th>
            <th className="px-4 text-center">Status</th>
            <th className="px-4 text-right">Last Search</th>
          </tr>
        </thead>
        <tbody>
          {filteredKeywords.map((k) => (
            <tr
              key={k.id}
              className="h-12 border-b border-[#E2EDF4] text-xs hover:bg-gray-50/70 transition-colors"
            >
              <td className="px-4 font-bold text-[#0C3B79]">{k.keyword}</td>
              <td className="px-4 text-[#808080] font-medium">{k.category}</td>
              <td className="px-4 text-center font-bold text-[#4D4D4D]">
                {k.hits}
              </td>
              <td className="px-4 text-center font-mono text-[#4D4D4D]">
                {k.resultsCount}
              </td>
              <td className="px-4 text-center font-bold text-[#1877F2]">
                {k.conversionRate}
              </td>
              <td className="px-4 text-center">
                <span
                  className={`inline-block px-2.5 py-0.5 rounded-full text-[10.5px] font-bold ${
                    k.matchStatus === "match"
                      ? "bg-[#25D366]/15 text-[#25D366]"
                      : "bg-[#FF3B30]/15 text-[#FF3B30]"
                  }`}
                >
                  {k.matchStatus === "match" ? "Match" : "Zero Results"}
                </span>
              </td>
              <td className="px-4 text-right text-[#808080]">{k.lastSearched}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
