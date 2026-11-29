"use client";

import React, { useState, useMemo } from "react";
import { MessageSquare, Check } from "lucide-react";
import { KeywordSearchLogRow } from "@/types/searchAnalytics";
import {
  MOCK_ALL_KEYWORD_ROWS,
  MOCK_ALL_KEYWORD_SUMMARY,
} from "@/data/mockKeywordLogData";
import { KeywordPopupMessageModal } from "./KeywordPopupMessageModal";
import { AllKeywordSummaryFooter } from "./AllKeywordSummaryFooter";
import { AllKeywordPaginationBar } from "./AllKeywordPaginationBar";

interface AllKeywordTableProps {
  searchQuery?: string;
  sortOption?: string;
}

export const AllKeywordTable: React.FC<AllKeywordTableProps> = ({
  searchQuery = "",
  sortOption = "latest",
}) => {
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(6);
  const [activeModalRow, setActiveModalRow] =
    useState<KeywordSearchLogRow | null>(null);

  // 1. Filter and sort rows
  const filteredAndSortedRows = useMemo(() => {
    let list = [...MOCK_ALL_KEYWORD_ROWS];

    // Filter by search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter(
        (r) =>
          r.keyword.toLowerCase().includes(q) ||
          r.user.toLowerCase().includes(q) ||
          r.status.toLowerCase().includes(q)
      );
    }

    // Sort
    switch (sortOption) {
      case "result-desc":
        list.sort((a, b) => b.resultCount - a.resultCount);
        break;
      case "result-asc":
        list.sort((a, b) => a.resultCount - b.resultCount);
        break;
      case "match-first":
        list.sort((a, b) => {
          if (a.status === b.status) return 0;
          return a.status === "Match" ? -1 : 1;
        });
        break;
      case "not-match-first":
        list.sort((a, b) => {
          if (a.status === b.status) return 0;
          return a.status === "Not Match" ? -1 : 1;
        });
        break;
      case "alpha-asc":
        list.sort((a, b) => a.keyword.localeCompare(b.keyword));
        break;
      case "latest":
      default:
        list.sort((a, b) => b.sn - a.sn);
        break;
    }

    return list;
  }, [searchQuery, sortOption]);

  // 2. Pagination calculation
  const totalRecords = filteredAndSortedRows.length;
  const totalPages = Math.max(1, Math.ceil(totalRecords / pageSize));
  const validCurrentPage = Math.min(currentPage, totalPages);

  const paginatedRows = useMemo(() => {
    const startIndex = (validCurrentPage - 1) * pageSize;
    return filteredAndSortedRows.slice(startIndex, startIndex + pageSize);
  }, [filteredAndSortedRows, validCurrentPage, pageSize]);

  // 3. Selection Handlers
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

  // 4. CSV Export
  const handleExportCsv = () => {
    const headers = [
      "SN",
      "Time",
      "Date",
      "User",
      "Keyword",
      "Status",
      "Result Count",
      "Popup Message",
    ];
    const rowsToExport =
      selectedIds.size > 0
        ? filteredAndSortedRows.filter((r) => selectedIds.has(r.id))
        : filteredAndSortedRows;

    const csvLines = [
      headers.join(","),
      ...rowsToExport.map((r) =>
        [
          r.sn,
          `"${r.time}"`,
          `"${r.date}"`,
          `"${r.user}"`,
          `"${r.keyword.replace(/"/g, '""')}"`,
          `"${r.status}"`,
          r.resultCount,
          `"${(r.popupMessage || "").replace(/"/g, '""')}"`,
        ].join(",")
      ),
    ];

    const blob = new Blob([csvLines.join("\n")], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `search-analytics-keywords-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="w-full space-y-4">
      {/* Scrollable Container with standard 8-column grid */}
      <div className="w-full overflow-x-auto rounded-[5px] bg-white border border-[#9CA3AF]/40 shadow-xs">
        <div className="min-w-[980px]">
          {/* 1. Header Bar */}
          <div className="h-[42px] bg-[#F9FAFB] border-b border-[#E2EDF4] grid grid-cols-[44px_56px_130px_130px_1fr_140px_130px_110px] items-center px-3 text-xs font-semibold text-[#4D4D4D] select-none">
            {/* Master Checkbox */}
            <div className="flex items-center justify-center">
              <button
                type="button"
                onClick={handleToggleSelectAll}
                className={`size-4 rounded-[3px] border flex items-center justify-center transition-colors cursor-pointer ${
                  isAllPageSelected
                    ? "bg-[#1877F2] border-[#1877F2] text-white"
                    : isPartiallySelected
                    ? "bg-[#1877F2]/20 border-[#1877F2]"
                    : "bg-white border-[#AAAAAA] hover:border-[#1877F2]"
                }`}
                aria-label="Select all rows on page"
              >
                {isAllPageSelected && <Check className="size-3 stroke-[3]" />}
                {isPartiallySelected && (
                  <span className="w-2 h-0.5 bg-[#1877F2] rounded" />
                )}
              </button>
            </div>
            <div className="text-center font-bold">SN</div>
            <div>Date Time</div>
            <div>User ID</div>
            <div>Keyword</div>
            <div className="text-center">Result</div>
            <div className="text-center">Status</div>
            <div className="text-center">Popup Message</div>
          </div>

          {/* 2. Table Rows */}
          <div className="divide-y divide-[#E2EDF4]">
            {paginatedRows.length === 0 ? (
              <div className="h-32 flex flex-col items-center justify-center text-xs text-[#808080]">
                No keyword search records match your criteria.
              </div>
            ) : (
              paginatedRows.map((row) => {
                const isSelected = selectedIds.has(row.id);
                const isMatch = row.status === "Match";

                return (
                  <div
                    key={row.id}
                    className={`h-[48px] grid grid-cols-[44px_56px_130px_130px_1fr_140px_130px_110px] items-center px-3 text-xs text-[#4D4D4D] transition-colors ${
                      isSelected ? "bg-[#1877F2]/5" : "hover:bg-gray-50/70"
                    }`}
                  >
                    {/* Checkbox */}
                    <div className="flex items-center justify-center">
                      <button
                        type="button"
                        onClick={() => handleToggleRow(row.id)}
                        className={`size-4 rounded-[3px] border flex items-center justify-center transition-colors cursor-pointer ${
                          isSelected
                            ? "bg-[#1877F2] border-[#1877F2] text-white"
                            : "bg-white border-[#AAAAAA] hover:border-[#1877F2]"
                        }`}
                        aria-label={`Select row ${row.sn}`}
                      >
                        {isSelected && <Check className="size-3 stroke-[3]" />}
                      </button>
                    </div>

                    {/* SN Badge */}
                    <div className="flex items-center justify-center">
                      <span className="size-6 rounded-[3px] bg-[#F1F4F7] flex items-center justify-center text-xs font-semibold text-[#4D4D4D]">
                        {row.sn}
                      </span>
                    </div>

                    {/* Stacked Date Time */}
                    <div className="leading-tight">
                      <div className="font-medium text-[#4D4D4D]">{row.time}</div>
                      <div className="text-[11px] text-[#808080]">{row.date}</div>
                    </div>

                    {/* User ID */}
                    <div className="font-medium text-[#4D4D4D] truncate pr-2">
                      {row.user}
                    </div>

                    {/* Clickable Keyword */}
                    <div className="truncate pr-2">
                      <button
                        type="button"
                        onClick={() => setActiveModalRow(row)}
                        className="text-[#1877F2] font-semibold hover:underline cursor-pointer text-left truncate"
                        title={row.keyword}
                      >
                        {row.keyword}
                      </button>
                    </div>

                    {/* Result Count */}
                    <div className="text-center font-bold text-[#4D4D4D]">
                      {row.resultCount}
                    </div>

                    {/* Status Badge */}
                    <div className="flex items-center justify-center">
                      <span
                        className={`inline-flex items-center px-2 py-0.5 rounded-[3px] text-[11px] font-semibold border ${
                          isMatch
                            ? "bg-[#E8FFEA] text-[#25D366] border-[#25D366]"
                            : "bg-[#FFEAE8] text-[#FF3300] border-[#FF3300]"
                        }`}
                      >
                        {row.status}
                      </span>
                    </div>

                    {/* Popup Message Action Button */}
                    <div className="flex items-center justify-center">
                      <button
                        type="button"
                        onClick={() => setActiveModalRow(row)}
                        className="h-6 px-2 rounded-[3px] bg-white border border-[#9CA3AF]/60 text-[#4D4D4D] hover:text-[#1877F2] hover:border-[#1877F2] text-[11px] font-medium flex items-center gap-1 shadow-2xs transition-colors cursor-pointer"
                        title="View & Edit Popup Message"
                      >
                        <MessageSquare className="size-3 text-[#1877F2]" />
                        <span className="hidden sm:inline">Message</span>
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>

      {/* Section 3: Table Summary Footer Card */}
      <AllKeywordSummaryFooter summary={MOCK_ALL_KEYWORD_SUMMARY} />

      {/* Section 4: Bottom Pagination Bar */}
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

      {/* Popup Message Action Modal */}
      {activeModalRow && (
        <KeywordPopupMessageModal
          row={activeModalRow}
          onClose={() => setActiveModalRow(null)}
          onSave={() => {
            setActiveModalRow(null);
          }}
        />
      )}
    </div>
  );
};
