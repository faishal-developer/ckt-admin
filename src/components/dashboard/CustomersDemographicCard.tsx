"use client";

import React, { useState, useMemo } from "react";
import { ChevronDown, MapPin } from "lucide-react";
import { DivisionOrderStat } from "@/types/dashboard";
import {
  MOCK_DHAKA_CITY_ORDERS,
  MOCK_DIVISION_ORDERS,
} from "@/data/mockActivityData";
import { BangladeshMap } from "@/components/dashboard/BangladeshMap";

interface CustomersDemographicCardProps {
  divisions?: DivisionOrderStat[];
  isLoading?: boolean;
}

export const CustomersDemographicCard: React.FC<
  CustomersDemographicCardProps
> = ({ divisions = MOCK_DIVISION_ORDERS, isLoading = false }) => {
  const [viewMode, setViewMode] = useState<"divisions" | "districts">(
    "divisions"
  );
  const [selectedDivisionId, setSelectedDivisionId] = useState<string | null>(
    null
  );
  const [hoveredRegionId, setHoveredRegionId] = useState<string | null>(null);

  const [expandedDivisions, setExpandedDivisions] = useState<
    Record<string, boolean>
  >({
    "div-dhaka": true, // Default expanded for Dhaka Division
  });
  const [isDhakaCityExpanded, setIsDhakaCityExpanded] = useState(false);

  const toggleDivisionExpand = (id: string) => {
    setExpandedDivisions((prev) => {
      const isCurrentlyExpanded = !!prev[id];
      const nextState = { ...prev, [id]: !isCurrentlyExpanded };

      // Synchronize map zoom state with accordion toggle
      if (!isCurrentlyExpanded) {
        setSelectedDivisionId(id);
      } else if (selectedDivisionId === id) {
        setSelectedDivisionId(null);
      }

      return nextState;
    });
  };

  const handleSelectDivisionFromMap = (divId: string | null) => {
    setSelectedDivisionId(divId);
    if (divId) {
      setExpandedDivisions((prev) => ({ ...prev, [divId]: true }));
    }
  };

  // Flattened all districts for the "Districts" view mode
  const allFlatDistricts = useMemo(() => {
    const list: Array<{
      id: string;
      name: string;
      orderCount: number;
      percentage: number;
      divisionId: string;
      divisionName: string;
    }> = [];

    divisions.forEach((div) => {
      div.districts.forEach((dist) => {
        list.push({
          ...dist,
          divisionId: div.id,
          divisionName: div.name,
        });
      });
    });

    return list.sort((a, b) => b.orderCount - a.orderCount);
  }, [divisions]);

  return (
    <div className="w-full min-h-[1030px] bg-white rounded-[5px] shadow-[0_2px_10px_rgba(0,0,0,0.06)] border border-[#E2E8F0] p-4 sm:p-5 flex flex-col justify-between">
      <div>
        {/* Card Header & View Toggle */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
          <div>
            <div className="flex items-center gap-2">
              <MapPin className="w-5 h-5 text-[#1877F2]" />
              <h2 className="text-[20px] text-xl font-bold text-[#1877F2] leading-tight">
                Customers Demographic
              </h2>
            </div>
            <p className="text-[14px] text-sm font-normal text-[#667099] mt-1">
              Number of Customer base on Location
            </p>
          </div>

          {/* Quick Pill Switcher (Divisions | Districts) */}
          <div className="inline-flex items-center rounded-full bg-[#F1F4F7] border border-[#E2EDF4] p-1 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => {
                setViewMode("divisions");
                setSelectedDivisionId(null);
              }}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                viewMode === "divisions"
                  ? "bg-[#1877F2] text-white shadow-2xs"
                  : "text-[#667099] hover:text-[#1877F2]"
              }`}
            >
              Divisions
            </button>
            <button
              type="button"
              onClick={() => {
                setViewMode("districts");
                setSelectedDivisionId(null);
              }}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                viewMode === "districts"
                  ? "bg-[#1877F2] text-white shadow-2xs"
                  : "text-[#667099] hover:text-[#1877F2]"
              }`}
            >
              Districts
            </button>
          </div>
        </div>

        {/* Section B: Geographically Accurate Interactive Bangladesh Map */}
        <div className="w-full flex justify-center">
          <BangladeshMap
            divisions={divisions}
            viewMode={viewMode}
            selectedDivisionId={selectedDivisionId}
            hoveredRegionId={hoveredRegionId}
            onSelectDivision={handleSelectDivisionFromMap}
            onHoverRegion={setHoveredRegionId}
          />
        </div>

        {/* Section C: Breakdown List */}
        <div className="mt-8">
          <div className="flex items-center justify-between pb-2 mb-3 border-b border-[#E2EDF4] text-xs font-semibold text-[#808080]">
            <span>
              {viewMode === "divisions" ? "Administrative Division" : "District Hub"}
            </span>
            <div className="flex items-center gap-6">
              <span className="w-10 text-right">Orders</span>
              <span className="w-[100px] text-center">Volume Share</span>
              <span className="w-11 text-right">Ratio</span>
            </div>
          </div>

          {isLoading ? (
            <div className="space-y-3 py-4 animate-pulse">
              {Array.from({ length: 8 }).map((_, idx) => (
                <div key={idx} className="h-10 bg-gray-100 rounded" />
              ))}
            </div>
          ) : viewMode === "divisions" ? (
            /* 1. Division Accordion View */
            <div className="space-y-1">
              {/*
                Dhaka City Metro Rollup (displayed before Dhaka Division).
                TODO (Backend Direction): See docs/DHAKA_CITY_BACKEND_DIRECTION.md.
                Backend should auto-classify user-selected upazila/thana/ward into
                `is_dhaka_city` (DNCC/DSCC) vs outside-city upazilas (Savar, Keraniganj,
                Dhamrai, Nawabganj, Dohar). Do NOT implement DB/API here yet.
              */}
              <div
                className={`rounded-[5px] transition-all duration-150 ${
                  hoveredRegionId === "dist-dhaka"
                    ? "bg-[#BAE6FD]/20"
                    : ""
                }`}
              >
                <div
                  className="min-h-[40px] py-1.5 px-2 flex items-center justify-between gap-3 hover:bg-[#F8FAFC] rounded cursor-pointer transition-colors"
                  onClick={() => setIsDhakaCityExpanded((prev) => !prev)}
                  onMouseEnter={() => setHoveredRegionId("dist-dhaka")}
                  onMouseLeave={() => setHoveredRegionId(null)}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <button
                      type="button"
                      aria-label={`Toggle ${MOCK_DHAKA_CITY_ORDERS.name}`}
                      aria-expanded={isDhakaCityExpanded}
                      className="w-[20px] h-[20px] rounded-full bg-[#F1F4F7] flex items-center justify-center shrink-0 transition-transform duration-200"
                    >
                      <ChevronDown
                        className={`w-[11px] h-[11px] text-[#1877F2] stroke-[2.5] transition-transform duration-200 ${
                          isDhakaCityExpanded ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    <span className="text-[14px] text-sm font-medium text-[#4D4D4D] truncate">
                      {MOCK_DHAKA_CITY_ORDERS.name}
                    </span>
                    <span className="px-1.5 py-0.5 rounded-[3px] bg-[#E8F1FD] text-[#1877F2] text-[10px] font-semibold shrink-0">
                      DNCC · DSCC
                    </span>
                  </div>

                  <div className="flex items-center gap-6 shrink-0">
                    <span className="w-10 text-right text-[13px] font-bold text-[#1877F2]">
                      {MOCK_DHAKA_CITY_ORDERS.orderCount}
                    </span>

                    <div className="w-[100px] h-[10px] rounded-[5px] bg-[#F2F2F2] overflow-hidden shrink-0">
                      <div
                        className="h-full rounded-[5px] bg-[#1877F2] transition-all duration-300"
                        style={{
                          width: `${Math.min(
                            MOCK_DHAKA_CITY_ORDERS.percentage * 2,
                            100
                          )}%`,
                        }}
                      />
                    </div>

                    <span className="w-11 text-right text-[13px] font-bold text-[#1877F2]">
                      {MOCK_DHAKA_CITY_ORDERS.percentage}%
                    </span>
                  </div>
                </div>

                {isDhakaCityExpanded && (
                  <div className="pl-9 pr-2 py-2.5 my-1 space-y-2 bg-[#F8FAFC]/70 rounded-md border-l-2 border-[#1877F2]/40 animate-in fade-in duration-150">
                    {MOCK_DHAKA_CITY_ORDERS.districts.map((zone) => (
                      <div
                        key={zone.id}
                        className="flex items-center justify-between gap-3 text-xs p-1 rounded hover:bg-[#1877F2]/10 transition-colors"
                      >
                        <span className="text-xs text-[#4D4D4D] font-medium truncate">
                          {zone.name}
                        </span>

                        <div className="flex items-center gap-6 shrink-0">
                          <span className="w-10 text-right text-xs font-semibold text-[#1877F2]">
                            {zone.orderCount}
                          </span>

                          <div className="w-[100px] h-[8px] rounded-[4px] bg-[#F2F2F2] overflow-hidden shrink-0">
                            <div
                              className="h-full rounded-[4px] bg-[#1877F2] transition-all duration-300"
                              style={{
                                width: `${Math.min(
                                  (zone.orderCount /
                                    MOCK_DHAKA_CITY_ORDERS.orderCount) *
                                    100,
                                  100
                                )}%`,
                              }}
                            />
                          </div>

                          <span className="w-11 text-right text-xs font-semibold text-[#1877F2]">
                            {zone.percentage}%
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {divisions.map((division) => {
                const isExpanded = !!expandedDivisions[division.id];
                const isSelected = selectedDivisionId === division.id;
                const isHovered = hoveredRegionId === division.id;

                return (
                  <div
                    key={division.id}
                    className={`rounded-[5px] transition-all duration-150 ${
                      isSelected
                        ? "bg-[#1877F2]/[0.05] ring-1 ring-[#1877F2]/30"
                        : isHovered
                        ? "bg-[#BAE6FD]/20"
                        : ""
                    }`}
                  >
                    {/* Division Primary Row (40px cadence) */}
                    <div
                      className="min-h-[40px] py-1.5 px-2 flex items-center justify-between gap-3 hover:bg-[#F8FAFC] rounded cursor-pointer transition-colors"
                      onClick={() => toggleDivisionExpand(division.id)}
                      onMouseEnter={() => setHoveredRegionId(division.id)}
                      onMouseLeave={() => setHoveredRegionId(null)}
                    >
                      {/* Left: Expand Trigger + Name */}
                      <div className="flex items-center gap-2.5 min-w-0">
                        <button
                          type="button"
                          aria-label={`Toggle ${division.name}`}
                          aria-expanded={isExpanded}
                          className="w-[20px] h-[20px] rounded-full bg-[#F1F4F7] flex items-center justify-center shrink-0 transition-transform duration-200"
                        >
                          <ChevronDown
                            className={`w-[11px] h-[11px] text-[#1877F2] stroke-[2.5] transition-transform duration-200 ${
                              isExpanded ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                        <span className="text-[14px] text-sm font-medium text-[#4D4D4D] truncate">
                          {division.name}
                        </span>
                      </div>

                      {/* Right: Metrics + Progress Bar */}
                      <div className="flex items-center gap-6 shrink-0">
                        <span className="w-10 text-right text-[13px] font-bold text-[#1877F2]">
                          {division.orderCount}
                        </span>

                        <div className="w-[100px] h-[10px] rounded-[5px] bg-[#F2F2F2] overflow-hidden shrink-0">
                          <div
                            className="h-full rounded-[5px] bg-[#1877F2] transition-all duration-300"
                            style={{
                              width: `${Math.min(division.percentage * 2, 100)}%`,
                            }}
                          />
                        </div>

                        <span className="w-11 text-right text-[13px] font-bold text-[#1877F2]">
                          {division.percentage}%
                        </span>
                      </div>
                    </div>

                    {/* District Accordion Sub-Panel */}
                    {isExpanded && (
                      <div className="pl-9 pr-2 py-2.5 my-1 space-y-2 bg-[#F8FAFC]/70 rounded-md border-l-2 border-[#1877F2]/40 animate-in fade-in duration-150">
                        {division.districts.map((district) => {
                          const isDistrictHovered = hoveredRegionId === district.id;
                          return (
                            <div
                              key={district.id}
                              onMouseEnter={() => setHoveredRegionId(district.id)}
                              onMouseLeave={() => setHoveredRegionId(null)}
                              className={`flex items-center justify-between gap-3 text-xs p-1 rounded transition-colors ${
                                isDistrictHovered ? "bg-[#1877F2]/10" : ""
                              }`}
                            >
                              <span className="text-xs text-[#4D4D4D] font-medium truncate">
                                {district.name}
                              </span>

                              <div className="flex items-center gap-6 shrink-0">
                                <span className="w-10 text-right text-xs font-semibold text-[#1877F2]">
                                  {district.orderCount}
                                </span>

                                <div className="w-[100px] h-[8px] rounded-[4px] bg-[#F2F2F2] overflow-hidden shrink-0">
                                  <div
                                    className="h-full rounded-[4px] bg-[#1877F2] transition-all duration-300"
                                    style={{
                                      width: `${Math.min(
                                        (district.orderCount / division.orderCount) *
                                          100,
                                        100
                                      )}%`,
                                    }}
                                  />
                                </div>

                                <span className="w-11 text-right text-xs font-semibold text-[#1877F2]">
                                  {district.percentage}%
                                </span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            /* 2. Flat Sorted Districts View */
            <div className="space-y-1.5 max-h-[460px] overflow-y-auto pr-1">
              {allFlatDistricts.map((dist, idx) => {
                const isHovered = hoveredRegionId === dist.id;
                return (
                  <div
                    key={dist.id}
                    onMouseEnter={() => setHoveredRegionId(dist.id)}
                    onMouseLeave={() => setHoveredRegionId(null)}
                    className={`min-h-[38px] px-2 py-1.5 flex items-center justify-between gap-3 rounded border-b border-[#F1F4F7] transition-colors ${
                      isHovered ? "bg-[#1877F2]/10" : "hover:bg-[#F8FAFC]"
                    }`}
                  >
                    <div className="flex items-center gap-2 truncate">
                      <span className="w-5 text-[11px] font-semibold text-[#808080]">
                        #{idx + 1}
                      </span>
                      <span className="text-[13px] font-medium text-[#4D4D4D] truncate">
                        {dist.name}
                      </span>
                      <span className="text-[10px] text-[#808080] hidden sm:inline">
                        ({dist.divisionName.replace(" Division", "")})
                      </span>
                    </div>

                    <div className="flex items-center gap-6 shrink-0">
                      <span className="w-10 text-right text-[13px] font-bold text-[#1877F2]">
                        {dist.orderCount}
                      </span>

                      <div className="w-[100px] h-[8px] rounded-[4px] bg-[#F2F2F2] overflow-hidden shrink-0">
                        <div
                          className="h-full rounded-[4px] bg-[#1877F2] transition-all duration-300"
                          style={{
                            width: `${Math.min(dist.percentage * 3.5, 100)}%`,
                          }}
                        />
                      </div>

                      <span className="w-11 text-right text-[13px] font-bold text-[#1877F2]">
                        {dist.percentage}%
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Card Footer Summary */}
      <div className="mt-6 pt-3 border-t border-[#F1F4F7] flex items-center justify-between text-xs text-[#667099]">
        <span>Coverage: 64 Districts across 8 Divisions</span>
        <span className="font-semibold text-[#1877F2]">
          Total Nationwide Orders: 225
        </span>
      </div>
    </div>
  );
};
