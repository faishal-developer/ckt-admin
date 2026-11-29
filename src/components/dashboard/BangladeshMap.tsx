"use client";

import React, { useState, useMemo } from "react";
import { DivisionOrderStat } from "@/types/dashboard";
import {
  BANGLADESH_GEOJSON,
  normalizeDivisionId,
  normalizeDistrictId,
  MANUAL_CENTROID_OFFSETS,
  RegionMetricInfo,
  getMapProjection,
} from "@/utils/bangladeshMapUtils";
import { Plus, Minus, RotateCcw } from "lucide-react";
import { MapTeardropPin } from "./MapTeardropPin";
import { MapTooltip, MapTooltipData } from "./MapTooltip";

interface BangladeshMapProps {
  divisions: DivisionOrderStat[];
  viewMode: "divisions" | "districts";
  selectedDivisionId: string | null;
  hoveredRegionId: string | null;
  onSelectDivision: (divisionId: string | null) => void;
  onHoverRegion: (regionId: string | null) => void;
}

export const BangladeshMap: React.FC<BangladeshMapProps> = ({
  divisions,
  viewMode,
  selectedDivisionId,
  hoveredRegionId,
  onSelectDivision,
  onHoverRegion,
}) => {
  const [zoomLevel, setZoomLevel] = useState<number>(1);
  const [tooltipState, setTooltipState] = useState<MapTooltipData | null>(null);

  // Quick lookup caches for divisions & districts
  const { divisionMap, districtMap } = useMemo(() => {
    const dMap = new Map<string, DivisionOrderStat>();
    const distMap = new Map<
      string,
      { district: DivisionOrderStat["districts"][0]; parentDivision: DivisionOrderStat }
    >();

    divisions.forEach((div) => {
      dMap.set(div.id, div);
      div.districts.forEach((dist) => {
        distMap.set(dist.id, { district: dist, parentDivision: div });
      });
    });

    return { divisionMap: dMap, districtMap: distMap };
  }, [divisions]);

  // Compute projection and path generator
  const { pathGenerator } = useMemo(() => {
    return getMapProjection(selectedDivisionId, zoomLevel);
  }, [selectedDivisionId, zoomLevel]);

  // Compute centroids and pin markers based on active view mode
  const pinItems = useMemo<RegionMetricInfo[]>(() => {
    const pins: RegionMetricInfo[] = [];

    if (viewMode === "divisions") {
      // 8 Division Centroid Pins
      divisions.forEach((div) => {
        // Collect all district features belonging to this division
        const divFeatures = BANGLADESH_GEOJSON.features.filter(
          (f) => normalizeDivisionId(String(f.properties?.ADM1_EN ?? "")) === div.id
        );

        if (divFeatures.length > 0) {
          // Compute geometric centroid of the division's central feature
          const centralFeature =
            divFeatures.find((f) =>
              normalizeDistrictId(String(f.properties?.ADM2_EN ?? "")).includes(div.id.replace("div-", ""))
            ) ?? divFeatures[Math.floor(divFeatures.length / 2)];

          const centroid = pathGenerator.centroid(centralFeature);
          const offset = MANUAL_CENTROID_OFFSETS[div.id] ?? [0, 0];

          if (!isNaN(centroid[0]) && !isNaN(centroid[1])) {
            pins.push({
              id: div.id,
              name: div.name,
              divisionId: div.id,
              divisionName: div.name,
              orderCount: div.orderCount,
              percentage: div.percentage,
              centroid: [centroid[0] + offset[0], centroid[1] + offset[1]],
              isDivision: true,
            });
          }
        }
      });
    } else {
      // Districts Mode: Pins for districts nationwide or in selected division
      BANGLADESH_GEOJSON.features.forEach((feature) => {
        const distId = normalizeDistrictId(String(feature.properties?.ADM2_EN ?? ""));
        const divId = normalizeDivisionId(String(feature.properties?.ADM1_EN ?? ""));

        if (!selectedDivisionId || selectedDivisionId === divId) {
          const distInfo = districtMap.get(distId);
          const centroid = pathGenerator.centroid(feature);
          const offset = MANUAL_CENTROID_OFFSETS[distId] ?? [0, 0];

          if (!isNaN(centroid[0]) && !isNaN(centroid[1])) {
            pins.push({
              id: distId,
              name: String(feature.properties?.ADM2_EN ?? ""),
              divisionId: divId,
              divisionName: divisionMap.get(divId)?.name ?? "",
              orderCount: distInfo?.district.orderCount ?? 0,
              percentage: distInfo?.district.percentage ?? 0,
              centroid: [centroid[0] + offset[0], centroid[1] + offset[1]],
              isDivision: false,
            });
          }
        }
      });
    }

    return pins;
  }, [
    viewMode,
    selectedDivisionId,
    divisions,
    divisionMap,
    districtMap,
    pathGenerator,
  ]);

  const handleReset = () => {
    onSelectDivision(null);
    setZoomLevel(1);
    setTooltipState(null);
  };

  return (
    <div className="w-full max-w-[504px] mx-auto relative select-none">
      {/* 1. Map Floating Quick Controls (Top-Right inside Frame) */}
      <div className="absolute top-4 right-4 z-20 flex items-center gap-1 bg-white/95 backdrop-blur-xs border border-[#E2EDF4] rounded-[6px] shadow-sm p-1">
        <button
          type="button"
          onClick={() => setZoomLevel((z) => Math.min(z + 0.3, 2.5))}
          title="Zoom In"
          aria-label="Zoom In"
          className="w-6 h-6 rounded flex items-center justify-center text-[#4D4D4D] hover:bg-[#F1F4F7] hover:text-[#1877F2] transition-colors cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
        </button>
        <button
          type="button"
          onClick={() => setZoomLevel((z) => Math.max(z - 0.3, 0.8))}
          title="Zoom Out"
          aria-label="Zoom Out"
          className="w-6 h-6 rounded flex items-center justify-center text-[#4D4D4D] hover:bg-[#F1F4F7] hover:text-[#1877F2] transition-colors cursor-pointer"
        >
          <Minus className="w-3.5 h-3.5 stroke-[2.5]" />
        </button>
        <div className="w-[1px] h-3.5 bg-[#E2EDF4] mx-0.5" />
        <button
          type="button"
          onClick={handleReset}
          title="Reset Map View"
          aria-label="Reset Map View"
          className="w-6 h-6 rounded flex items-center justify-center text-[#4D4D4D] hover:bg-[#F1F4F7] hover:text-[#1877F2] transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3 h-3 stroke-[2.5]" />
        </button>
      </div>

      {/* 2. Top-Left Context Badge */}
      <div className="absolute top-4 left-4 z-20 flex items-center gap-1.5 bg-white/90 backdrop-blur-xs border border-[#E2EDF4] rounded-[6px] px-2.5 py-1 text-[11px] font-bold text-[#1877F2] shadow-2xs">
        <span className="w-2 h-2 rounded-full bg-[#1877F2] animate-pulse" />
        <span>
          {selectedDivisionId
            ? divisionMap.get(selectedDivisionId)?.name ?? "Division View"
            : viewMode === "districts"
            ? "Nationwide Districts (64)"
            : "Bangladesh (8 Divisions)"}
        </span>
      </div>

      {/* 3. Main SVG Canvas matching exact 504 x 601 Figma Frame */}
      <svg
        width="504"
        height="601"
        viewBox="0 0 504 601"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto drop-shadow-[0px_1px_2px_rgba(0,0,0,0.25)] rounded-[10px] overflow-hidden"
      >
        <defs>
          {/* Strict Clipping to match Figma rx=9 inner frame */}
          <clipPath id="bd-map-clip">
            <rect x="3" y="2" width="498" height="595" rx="9" />
          </clipPath>

          {/* Waterway / River System Patterns */}
          <pattern id="water-lines" width="20" height="20" patternUnits="userSpaceOnUse">
            <path
              d="M0 10 Q5 7, 10 10 T20 10"
              fill="none"
              stroke="#D6E7F5"
              strokeWidth="0.75"
              strokeOpacity="0.6"
            />
          </pattern>
        </defs>

        {/* Canvas Background Rect */}
        <rect x="2" y="1" width="500" height="597" rx="10" fill="#F4F8FB" />

        {/* Clipped Map Content */}
        <g clipPath="url(#bd-map-clip)">
          {/* Subtle Water Texture in Bay of Bengal */}
          <rect x="3" y="440" width="498" height="157" fill="url(#water-lines)" opacity="0.4" />

          {/* Bay of Bengal Stylized Wave Line & Label */}
          <path
            d="M 50 545 Q 160 535, 270 545 T 450 545"
            stroke="#C0DCF0"
            strokeWidth="1"
            strokeDasharray="4 4"
            fill="none"
          />
          <text
            x="250"
            y="575"
            textAnchor="middle"
            fill="#7CAFD8"
            fontSize="10"
            fontWeight="bold"
            letterSpacing="0.15em"
            className="select-none pointer-events-none"
          >
            BAY OF BENGAL
          </text>

          {/* District & Division Polygons */}
          <g id="districts-layer">
            {BANGLADESH_GEOJSON.features.map((feature, idx) => {
              const distId = normalizeDistrictId(String(feature.properties?.ADM2_EN ?? ""));
              const divId = normalizeDivisionId(String(feature.properties?.ADM1_EN ?? ""));

              const distInfo = districtMap.get(distId);

              const hasOrders = (distInfo?.district.orderCount ?? 0) > 0;
              const isDivisionSelected = selectedDivisionId === divId;
              const isHovered =
                hoveredRegionId === distId ||
                (hoveredRegionId === divId && viewMode === "divisions");

              const pathString = pathGenerator(feature);
              if (!pathString) return null;

              // Compute fill color
              let fillColor = hasOrders ? "#D6E7F5" : "#E4EFF7";
              if (isDivisionSelected) fillColor = "rgba(24, 119, 242, 0.22)";
              if (isHovered) fillColor = "#BAE6FD";

              return (
                <path
                  key={`${String(feature.properties?.ADM2_EN ?? "")}-${idx}`}
                  d={pathString}
                  fill={fillColor}
                  stroke={isDivisionSelected ? "#1877F2" : isHovered ? "#1877F2" : "#FFFFFF"}
                  strokeWidth={isDivisionSelected ? 1.5 : 0.75}
                  className="transition-colors duration-200 cursor-pointer"
                  onMouseEnter={() => {
                    const targetId = viewMode === "districts" ? distId : divId;
                    onHoverRegion(targetId);

                    const centroid = pathGenerator.centroid(feature);
                    setTooltipState({
                      name: String(feature.properties?.ADM2_EN ?? ""),
                      parentName: String(feature.properties?.ADM1_EN ?? ""),
                      orderCount: distInfo?.district.orderCount ?? 0,
                      percentage: distInfo?.district.percentage ?? 0,
                      x: !isNaN(centroid[0]) ? centroid[0] : 250,
                      y: !isNaN(centroid[1]) ? centroid[1] : 300,
                    });
                  }}
                  onMouseLeave={() => {
                    onHoverRegion(null);
                    setTooltipState(null);
                  }}
                  onClick={() => {
                    onSelectDivision(selectedDivisionId === divId ? null : divId);
                  }}
                />
              );
            })}
          </g>

          {/* Teardrop Map Pins (23px x 30px) */}
          <g id="pins-layer">
            {pinItems.map((pin) => {
              const isHovered =
                hoveredRegionId === pin.id ||
                hoveredRegionId === pin.divisionId;
              const isSelected = selectedDivisionId === pin.divisionId;

              return (
                <MapTeardropPin
                  key={pin.id}
                  pin={pin}
                  isHovered={isHovered}
                  isSelected={isSelected}
                  onHover={onHoverRegion}
                  onSelect={(id) => onSelectDivision(id ? id : null)}
                  onShowTooltip={(p) =>
                    setTooltipState({
                      name: p.name,
                      parentName: p.isDivision ? undefined : p.divisionName,
                      orderCount: p.orderCount,
                      percentage: p.percentage,
                      x: p.centroid[0],
                      y: p.centroid[1],
                    })
                  }
                  onHideTooltip={() => setTooltipState(null)}
                />
              );
            })}
          </g>
        </g>

        {/* Inner Border Rect matching exact Figma styling */}
        <rect
          x="3"
          y="2"
          width="498"
          height="595"
          rx="9"
          stroke="#46BCEC"
          strokeWidth="2"
          fill="none"
          className="pointer-events-none"
        />
      </svg>

      {/* 4. Edge-Aware Floating Tooltip */}
      {tooltipState && <MapTooltip data={tooltipState} />}
    </div>
  );
};
