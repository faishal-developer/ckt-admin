"use client";

import React, { useState } from "react";
import { AdminShell } from "@/components/layout/AdminShell";
import { SearchAnalyticsHero } from "@/components/search-analytics/SearchAnalyticsHero";
import { SearchAnalyticsToolbar } from "@/components/search-analytics/SearchAnalyticsToolbar";
import { SearchSplineChart } from "@/components/search-analytics/SearchSplineChart";
import { AllKeywordTable } from "@/components/search-analytics/AllKeywordTable";
import { SearchSubViews } from "@/components/search-analytics/SearchSubViews";
import { SearchPillTabId } from "@/types/searchAnalytics";

export default function SearchAnalyticsPage() {
  const [activeTab, setActiveTab] = useState<SearchPillTabId>("all-keyword");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeSort, setActiveSort] = useState("latest");

  const handleTabChange = (newTab: SearchPillTabId) => {
    setActiveTab(newTab);
    if (newTab === "all-keyword") {
      setActiveSort("latest");
    } else {
      setActiveSort("hits-desc");
    }
  };

  return (
    <AdminShell>
      <div className="w-full max-w-[1080px] mx-auto py-6 space-y-5">
        {/* Section 1: Hero KPI Banner Card */}
        <SearchAnalyticsHero />

        {/* Section 2: Search, Sort & Analytics View Switcher Card */}
        <SearchAnalyticsToolbar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          activeTab={activeTab}
          onTabChange={handleTabChange}
          activeSort={activeSort}
          onSortChange={setActiveSort}
        />

        {/* Section 3 & 4: Active View Rendering */}
        {activeTab === "time-graph" ? (
          <SearchSplineChart />
        ) : activeTab === "all-keyword" ? (
          <AllKeywordTable
            searchQuery={searchQuery}
            sortOption={activeSort}
          />
        ) : (
          <SearchSubViews activeTab={activeTab} searchQuery={searchQuery} />
        )}
      </div>
    </AdminShell>
  );
}
