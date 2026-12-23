"use client";

import React, { useState } from "react";
import { Check, Eye, X, Search } from "lucide-react";
import { SearchPillTabId } from "@/types/searchAnalytics";
import {
  MOCK_KEYWORD_ROWS,
  MOCK_USER_SUMMARY_ROWS,
} from "@/data/mockSearchAnalyticsData";
import { AllKeywordPaginationBar } from "./AllKeywordPaginationBar";

interface SearchSummaryRow {
  id: string;
  keyword: string;
  category: string;
  userCount: number;
  hits: number;
  status: "Match" | "Not Match";
  resultCount: number;
  conversionRate: string;
  lastSearched: string;
  suggestedAction: string;
}

const SUMMARY_KEYWORD_ROWS: SearchSummaryRow[] = [
  {
    id: "sum-1",
    keyword: "Head Phone",
    category: "Audio",
    userCount: 24,
    hits: 36,
    status: "Match",
    resultCount: 27,
    conversionRate: "11.4%",
    lastSearched: "5 mins ago",
    suggestedAction: "Keep trending wireless headsets pinned at top of search results.",
  },
  {
    id: "sum-2",
    keyword: "Hard Phone",
    category: "Audio",
    userCount: 19,
    hits: 28,
    status: "Not Match",
    resultCount: 0,
    conversionRate: "0.0%",
    lastSearched: "12 mins ago",
    suggestedAction: "Add fuzzy typo alias redirecting 'Hard Phone' to 'Head Phone'.",
  },
  {
    id: "sum-3",
    keyword: "Water proof Head Phone",
    category: "Audio",
    userCount: 16,
    hits: 24,
    status: "Not Match",
    resultCount: 0,
    conversionRate: "0.0%",
    lastSearched: "18 mins ago",
    suggestedAction: "Tag IPX7 headsets with waterproof attributes and synonyms.",
  },
  {
    id: "sum-4",
    keyword: "Neck Band",
    category: "Audio",
    userCount: 62,
    hits: 93,
    status: "Match",
    resultCount: 206,
    conversionRate: "9.2%",
    lastSearched: "22 mins ago",
    suggestedAction: "Promote fast-charging neckbands in search suggestion cards.",
  },
  ...MOCK_KEYWORD_ROWS.map((k, idx) => ({
    id: `sum-kw-${k.id}`,
    keyword: k.keyword,
    category: k.category,
    userCount: Math.max(8, Math.round(k.hits * 0.45) - (idx % 5)),
    hits: k.hits,
    status: (k.matchStatus === "match" ? "Match" : "Not Match") as
      | "Match"
      | "Not Match",
    resultCount: k.resultsCount,
    conversionRate: k.conversionRate,
    lastSearched: k.lastSearched,
    suggestedAction:
      k.matchStatus === "match"
        ? "Monitor click-through velocity and keep product stock replenished."
        : "Zero matching inventory — consider adding synonyms or restocking.",
  })),
];

interface SearchSubViewsProps {
  activeTab: SearchPillTabId;
  searchQuery: string;
}

export const SearchSubViews: React.FC<SearchSubViewsProps> = ({
  activeTab,
  searchQuery,
}) => {
  const query = searchQuery.toLowerCase().trim();
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(6);
  const [activeSummaryRow, setActiveSummaryRow] =
    useState<SearchSummaryRow | null>(null);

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

  const filteredSummaryRows = !query
    ? SUMMARY_KEYWORD_ROWS
    : SUMMARY_KEYWORD_ROWS.filter(
        (r) =>
          r.keyword.toLowerCase().includes(query) ||
          r.category.toLowerCase().includes(query) ||
          r.status.toLowerCase().includes(query)
      );

  const summaryTotals = filteredSummaryRows.reduce(
    (acc, r) => {
      acc.totalKeyword += 1;
      acc.totalUser += r.userCount;
      acc.totalHit += r.hits;
      if (r.status === "Match") {
        acc.totalMatch += 1;
      } else {
        acc.totalNotMatch += 1;
      }
      acc.totalResultCount += r.resultCount;
      return acc;
    },
    {
      totalKeyword: 0,
      totalUser: 0,
      totalHit: 0,
      totalMatch: 0,
      totalNotMatch: 0,
      totalResultCount: 0,
    }
  );

  if (activeTab === "summary") {
    const totalRecords = filteredSummaryRows.length;
    const totalPages = Math.max(1, Math.ceil(totalRecords / pageSize));
    const validCurrentPage = Math.min(currentPage, totalPages);
    const startIndex = (validCurrentPage - 1) * pageSize;
    const paginatedRows = filteredSummaryRows.slice(
      startIndex,
      startIndex + pageSize
    );

    const isAllPageSelected =
      paginatedRows.length > 0 &&
      paginatedRows.every((r) => selectedIds.has(r.id));
    const isPartiallySelected =
      paginatedRows.some((r) => selectedIds.has(r.id)) && !isAllPageSelected;

    const handleToggleSelectAll = () => {
      const next = new Set(selectedIds);
      if (isAllPageSelected) {
        paginatedRows.forEach((r) => next.delete(r.id));
      } else {
        paginatedRows.forEach((r) => next.add(r.id));
      }
      setSelectedIds(next);
    };

    const handleToggleRow = (id: string) => {
      const next = new Set(selectedIds);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      setSelectedIds(next);
    };

    const handleExportCsv = () => {
      const headers = [
        "SN",
        "Keyword",
        "User",
        "Hit",
        "Status",
        "Result Count",
      ];
      const rowsToExport =
        selectedIds.size > 0
          ? filteredSummaryRows.filter((r) => selectedIds.has(r.id))
          : filteredSummaryRows;
      const csvLines = [
        headers.join(","),
        ...rowsToExport.map((r, i) =>
          [
            i + 1,
            `"${r.keyword.replace(/"/g, '""')}"`,
            r.userCount,
            r.hits,
            `"${r.status}"`,
            r.resultCount,
          ].join(",")
        ),
      ];
      const blob = new Blob([csvLines.join("\n")], {
        type: "text/csv;charset=utf-8;",
      });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `search-analytics-summary-${new Date().toISOString().slice(0, 10)}.csv`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    };

    return (
      <div className="w-full space-y-3">
        {/* Scrollable table matching Figma Summary SVG */}
        <div className="w-full overflow-x-auto pb-1">
          <div className="min-w-[880px] space-y-0 divide-y divide-slate-200">
            {/* Header Strip */}
            <div className="h-[44px] bg-[#F9FAFB] border border-slate-200 rounded-[4px] grid grid-cols-[54px_60px_1fr_95px_100px_140px_125px_100px] items-center px-3 text-xs font-semibold text-[#4D4D4D] select-none">
              <div className="flex items-center justify-center">
                <button
                  type="button"
                  onClick={handleToggleSelectAll}
                  className={`size-[22px] rounded-[5px] border flex items-center justify-center transition-colors cursor-pointer ${
                    isAllPageSelected
                      ? "bg-[#1877F2] border-[#1877F2] text-white"
                      : isPartiallySelected
                      ? "bg-[#1877F2]/15 border-[#1877F2]"
                      : "bg-white border-slate-300 hover:border-[#1877F2]"
                  }`}
                  aria-label="Select all summary rows on page"
                >
                  {isAllPageSelected && <Check className="size-3.5 stroke-[3]" />}
                  {isPartiallySelected && (
                    <span className="w-2.5 h-0.5 bg-[#1877F2] rounded" />
                  )}
                </button>
              </div>
              <div className="text-center font-bold">SN</div>
              <div className="px-2">Keyword</div>
              <div className="text-center">User</div>
              <div className="text-center">Hit</div>
              <div className="text-center">Status</div>
              <div className="text-center">Result Count</div>
              <div className="text-center">View</div>
            </div>

            {/* Row Cards */}
            {paginatedRows.length === 0 ? (
              <div className="h-32 bg-white border border-slate-200 rounded-[5px] flex items-center justify-center text-xs text-[#808080]">
                No summary keyword records match your search.
              </div>
            ) : (
              paginatedRows.map((row, idx) => {
                const sn = startIndex + idx + 1;
                const isSelected = selectedIds.has(row.id);
                const isMatch = row.status === "Match";

                return (
                  <div
                    key={row.id}
                    className={`h-[70px] rounded-[5px] border shadow-xs grid grid-cols-[54px_60px_1fr_95px_100px_140px_125px_100px] items-center px-3 text-xs transition-colors ${
                      isSelected
                        ? "bg-[#1877F2]/5 border-[#1877F2]/40"
                        : "bg-white border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    {/* Checkbox */}
                    <div className="flex items-center justify-center">
                      <button
                        type="button"
                        onClick={() => handleToggleRow(row.id)}
                        className={`size-[24px] rounded-[5px] border flex items-center justify-center transition-colors cursor-pointer ${
                          isSelected
                            ? "bg-[#1877F2] border-[#1877F2] text-white"
                            : "bg-white border-slate-300 hover:border-[#1877F2]"
                        }`}
                        aria-label={`Select row ${sn}`}
                      >
                        {isSelected && <Check className="size-3.5 stroke-[3]" />}
                      </button>
                    </div>

                    {/* SN Badge */}
                    <div className="flex items-center justify-center">
                      <span className="w-[25px] h-[26px] rounded-[5px] bg-[#F1F4F7] flex items-center justify-center text-xs font-semibold text-[#4D4D4D]">
                        {sn}
                      </span>
                    </div>

                    {/* Keyword */}
                    <div className="px-2 min-w-0">
                      <button
                        type="button"
                        onClick={() => setActiveSummaryRow(row)}
                        className="text-sm font-bold text-[#1877F2] hover:underline text-left truncate block max-w-full cursor-pointer"
                        title={row.keyword}
                      >
                        {row.keyword}
                      </button>
                    </div>

                    {/* User Count */}
                    <div className="text-center text-sm font-semibold text-[#4D4D4D]">
                      {row.userCount}
                    </div>

                    {/* Hit Pill */}
                    <div className="flex items-center justify-center">
                      <span className="inline-flex items-center justify-center min-w-[46px] h-[28px] px-3 rounded-full bg-[#DBE5FF] text-[#1877F2] text-xs font-bold">
                        {row.hits}
                      </span>
                    </div>

                    {/* Status Pill */}
                    <div className="flex items-center justify-center">
                      <span
                        className={`inline-flex items-center justify-center min-w-[88px] h-[28px] px-3 rounded-full text-xs font-semibold border ${
                          isMatch
                            ? "bg-[#E8FFEA] text-[#25D366] border-[#25D366]/30"
                            : "bg-[#FFEAE8] text-[#FF3300] border-[#FF3300]/30"
                        }`}
                      >
                        {row.status}
                      </span>
                    </div>

                    {/* Result Count */}
                    <div className="text-center text-sm font-bold text-[#4D4D4D]">
                      {row.resultCount}
                    </div>

                    {/* View Action */}
                    <div className="flex items-center justify-center">
                      <button
                        type="button"
                        onClick={() => setActiveSummaryRow(row)}
                        className="h-[32px] px-3 rounded-full bg-[#F1F4F7] hover:bg-[#E2EDF4] border border-slate-200/70 text-[#4D4D4D] hover:text-[#1877F2] text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                        aria-label={`View summary details for ${row.keyword}`}
                      >
                        <Eye className="size-3.5" />
                        <span>View</span>
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Bottom Summary Footer Bar (matching Figma SVG white 101x34 value boxes) */}
        <div className="w-full min-h-[90px] rounded-[5px] bg-[#F9FAFB] border border-slate-200 shadow-xs px-4 sm:px-5 py-3.5 select-none">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* Group 1: Total Keyword */}
            <div className="space-y-2">
              <div className="text-xs font-semibold text-[#0C3B79] flex items-center justify-between px-1">
                <span>Total Keyword</span>
                <span className="text-[11px] font-normal text-[#808080]">
                  Keywords · Users · Hits
                </span>
              </div>
              <div className="border-t border-slate-200 pt-2.5 grid grid-cols-3 gap-2.5 justify-items-center sm:justify-items-start">
                <div className="flex flex-col items-center gap-1">
                  <div className="w-[101px] h-[34px] rounded-[5px] bg-white border border-slate-200 shadow-2xs flex items-center justify-center text-sm font-bold text-[#1877F2]">
                    {summaryTotals.totalKeyword.toLocaleString()}
                  </div>
                  <span className="text-[10.5px] font-medium text-[#808080]">
                    Keywords
                  </span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <div className="w-[101px] h-[34px] rounded-[5px] bg-white border border-slate-200 shadow-2xs flex items-center justify-center text-sm font-bold text-[#4D4D4D]">
                    {summaryTotals.totalUser.toLocaleString()}
                  </div>
                  <span className="text-[10.5px] font-medium text-[#808080]">
                    Total Users
                  </span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <div className="w-[101px] h-[34px] rounded-[5px] bg-white border border-slate-200 shadow-2xs flex items-center justify-center text-sm font-bold text-[#4D4D4D]">
                    {summaryTotals.totalHit.toLocaleString()}
                  </div>
                  <span className="text-[10.5px] font-medium text-[#808080]">
                    Total Hits
                  </span>
                </div>
              </div>
            </div>

            {/* Group 2: Result Count */}
            <div className="space-y-2 lg:border-l lg:border-slate-200 lg:pl-4">
              <div className="text-xs font-semibold text-[#0C3B79] flex items-center justify-between px-1">
                <span>Result Count</span>
                <span className="text-[11px] font-normal text-[#808080]">
                  Match · Not Match · Total Results
                </span>
              </div>
              <div className="border-t border-slate-200 pt-2.5 grid grid-cols-3 gap-2.5 justify-items-center sm:justify-items-start">
                <div className="flex flex-col items-center gap-1">
                  <div className="w-[101px] h-[34px] rounded-[5px] bg-white border border-slate-200 shadow-2xs flex items-center justify-center text-sm font-bold text-[#25D366]">
                    {summaryTotals.totalMatch.toLocaleString()}
                  </div>
                  <span className="text-[10.5px] font-medium text-[#808080]">
                    Match
                  </span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <div className="w-[101px] h-[34px] rounded-[5px] bg-white border border-slate-200 shadow-2xs flex items-center justify-center text-sm font-bold text-[#FF3300]">
                    {summaryTotals.totalNotMatch.toLocaleString()}
                  </div>
                  <span className="text-[10.5px] font-medium text-[#808080]">
                    Not Match
                  </span>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <div className="w-[101px] h-[34px] rounded-[5px] bg-white border border-slate-200 shadow-2xs flex items-center justify-center text-sm font-bold text-[#4D4D4D]">
                    {summaryTotals.totalResultCount.toLocaleString()}
                  </div>
                  <span className="text-[10.5px] font-medium text-[#808080]">
                    Results
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Common Pagination Bar */}
        <AllKeywordPaginationBar
          currentPage={validCurrentPage}
          totalPages={totalPages}
          pageSize={pageSize}
          totalRecords={totalRecords}
          selectedCount={selectedIds.size}
          onPageChange={setCurrentPage}
          onPageSizeChange={(newSize) => {
            setPageSize(newSize);
            setCurrentPage(1);
          }}
          onExportCsv={handleExportCsv}
        />

        {/* Quick View Keyword Summary Modal */}
        {activeSummaryRow && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="summary-modal-title"
          >
            <div className="w-full max-w-md bg-white rounded-[8px] border border-slate-200 shadow-xl overflow-hidden">
              <div className="flex items-center justify-between px-5 py-3.5 bg-[#0C3B79] text-white">
                <div className="flex items-center gap-2 min-w-0">
                  <Search className="size-4 shrink-0" />
                  <h4
                    id="summary-modal-title"
                    className="text-sm font-bold truncate"
                  >
                    Keyword Summary: {activeSummaryRow.keyword}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveSummaryRow(null)}
                  className="size-7 rounded-full hover:bg-white/15 flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Close keyword summary modal"
                >
                  <X className="size-4" />
                </button>
              </div>
              <div className="p-5 space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 rounded-[6px] bg-[#F9FAFB] border border-slate-200">
                    <span className="text-[11px] text-[#808080]">Users</span>
                    <div className="text-lg font-bold text-[#4D4D4D]">
                      {activeSummaryRow.userCount}
                    </div>
                  </div>
                  <div className="p-3 rounded-[6px] bg-[#DBE5FF]/40 border border-slate-200">
                    <span className="text-[11px] text-[#1877F2]">Total Hits</span>
                    <div className="text-lg font-bold text-[#1877F2]">
                      {activeSummaryRow.hits}
                    </div>
                  </div>
                  <div className="p-3 rounded-[6px] bg-[#F9FAFB] border border-slate-200">
                    <span className="text-[11px] text-[#808080]">Result Count</span>
                    <div className="text-lg font-bold text-[#4D4D4D]">
                      {activeSummaryRow.resultCount}
                    </div>
                  </div>
                  <div className="p-3 rounded-[6px] bg-[#F9FAFB] border border-slate-200">
                    <span className="text-[11px] text-[#808080]">Conversion</span>
                    <div className="text-lg font-bold text-[#1877F2]">
                      {activeSummaryRow.conversionRate}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between text-xs border-t border-slate-200 pt-3">
                  <span className="text-[#808080]">
                    Category:{" "}
                    <strong className="text-[#4D4D4D]">
                      {activeSummaryRow.category}
                    </strong>
                  </span>
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${
                      activeSummaryRow.status === "Match"
                        ? "bg-[#E8FFEA] text-[#25D366] border-[#25D366]/30"
                        : "bg-[#FFEAE8] text-[#FF3300] border-[#FF3300]/30"
                    }`}
                  >
                    {activeSummaryRow.status}
                  </span>
                </div>

                <div className="p-3 rounded-[6px] bg-[#F9FAFB] border border-slate-200 text-xs">
                  <div className="font-semibold text-[#0C3B79] mb-1">
                    Recommended Action
                  </div>
                  <p className="text-[#4D4D4D] leading-relaxed">
                    {activeSummaryRow.suggestedAction}
                  </p>
                  <div className="text-[11px] text-[#808080] mt-2">
                    Last searched: {activeSummaryRow.lastSearched}
                  </div>
                </div>

                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => setActiveSummaryRow(null)}
                    className="h-8 px-4 rounded-[5px] bg-[#1877F2] hover:bg-[#1565D8] text-white text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  if (activeTab === "user-summary") {
    return (
      <div className="w-full bg-white rounded-[10px] border border-slate-200/40 p-5 shadow-sm overflow-x-auto">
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
    <div className="w-full bg-white rounded-[10px] border border-slate-200/40 p-5 shadow-sm overflow-x-auto">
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
