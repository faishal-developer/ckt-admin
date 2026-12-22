"use client";

import React, { useState, useMemo, useCallback } from "react";
import {
  EngagementFilterTabId,
  EngagementTimeframe,
  EngagementSeriesVisibility,
} from "@/types/engagementAnalytics";
import { getEngagementTimeSeries } from "@/services/engagementAnalyticsService";
import { getSplinePath, getAreaPath } from "./splineMath";
import { EngagementChartDefs } from "./EngagementChartDefs";
import { EngagementChartTooltip } from "./EngagementChartTooltip";

interface EngagementSplineChartProps {
  activeFilterTab: EngagementFilterTabId;
}

export const EngagementSplineChart: React.FC<EngagementSplineChartProps> = ({
  activeFilterTab,
}) => {
  const [timeframe, setTimeframe] = useState<EngagementTimeframe>("Monthly");
  const [visibleSeries, setVisibleSeries] = useState<EngagementSeriesVisibility>({
    uniqueVisitor: true,
    totalOrder: true,
    loveLikeCount: true,
  });
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  // Active time-series dataset
  const data = useMemo(
    () => getEngagementTimeSeries(timeframe, activeFilterTab),
    [timeframe, activeFilterTab]
  );

  // Geometry dimensions
  const svgWidth = 1000;
  const svgHeight = 360;
  const padLeft = 45;
  const padRight = 30;
  const padTop = 25;
  const padBottom = 40;
  const plotWidth = svgWidth - padLeft - padRight;
  const plotHeight = svgHeight - padTop - padBottom;
  const baselineY = svgHeight - padBottom;

  // Y-axis levels: 10 to 100 in increments of 10
  const yTicks = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];

  const getX = useCallback(
    (idx: number) => {
      if (data.length <= 1) return padLeft + plotWidth / 2;
      return padLeft + (idx / (data.length - 1)) * plotWidth;
    },
    [data.length, padLeft, plotWidth]
  );

  const getY = useCallback(
    (val: number) => {
      // Clamped between 10 and 100
      const clamped = Math.max(10, Math.min(100, val));
      const fraction = (clamped - 10) / (100 - 10);
      return baselineY - fraction * plotHeight;
    },
    [baselineY, plotHeight]
  );

  const visitorPoints = useMemo<[number, number][]>(
    () => data.map((d, i) => [getX(i), getY(d.uniqueVisitor)]),
    [data, getX, getY]
  );

  const orderPoints = useMemo<[number, number][]>(
    () => data.map((d, i) => [getX(i), getY(d.totalOrder)]),
    [data, getX, getY]
  );

  const lovePoints = useMemo<[number, number][]>(
    () => data.map((d, i) => [getX(i), getY(d.loveLikeCount)]),
    [data, getX, getY]
  );

  const toggleSeries = (key: keyof EngagementSeriesVisibility) => {
    setVisibleSeries((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const timeframes: EngagementTimeframe[] = ["Daily", "Weekly", "Monthly"];

  return (
    <div className="w-full bg-[#14141C] rounded-[10px] p-6 sm:p-7 text-white shadow-[0px_1px_2px_rgba(0,0,0,0.25)] border border-white/5">
      {/* Chart Heading */}
      <div className="mb-3">
        <h2 className="text-[20px] font-medium text-white tracking-wide">
          Sales Analytics
        </h2>
      </div>

      {/* Top Controls Row */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-white/10">
        {/* Left Legend (3 Interactive Checkbox Toggles) */}
        <div className="flex flex-wrap items-center justify-center gap-5">
          {/* Unique Visitor (Purple) */}
          <label
            className={`inline-flex items-center gap-2 text-xs font-semibold cursor-pointer select-none transition-opacity ${
              visibleSeries.uniqueVisitor ? "opacity-100" : "opacity-55 hover:opacity-80"
            }`}
          >
            <input
              type="checkbox"
              checked={visibleSeries.uniqueVisitor}
              onChange={() => toggleSeries("uniqueVisitor")}
              className="sr-only"
            />
            <span
              className="w-3.5 h-3.5 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors"
              style={{
                borderColor: "#8979FF",
                backgroundColor: visibleSeries.uniqueVisitor ? "#8979FF" : "transparent",
              }}
            >
              {visibleSeries.uniqueVisitor && (
                <svg viewBox="0 0 12 12" className="w-2.5 h-2.5 text-[#14141C]" fill="none">
                  <path d="M2.5 6.2L5 8.7L9.5 3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </span>
            <span className="text-white">Unique Visitor</span>
          </label>

          {/* Total Order (Coral/Salmon) */}
          <label
            className={`inline-flex items-center gap-2 text-xs font-semibold cursor-pointer select-none transition-opacity ${
              visibleSeries.totalOrder ? "opacity-100" : "opacity-55 hover:opacity-80"
            }`}
          >
            <input
              type="checkbox"
              checked={visibleSeries.totalOrder}
              onChange={() => toggleSeries("totalOrder")}
              className="sr-only"
            />
            <span
              className="w-3.5 h-3.5 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors"
              style={{
                borderColor: "#FF928A",
                backgroundColor: visibleSeries.totalOrder ? "#FF928A" : "transparent",
              }}
            >
              {visibleSeries.totalOrder && (
                <svg viewBox="0 0 12 12" className="w-2.5 h-2.5 text-[#14141C]" fill="none">
                  <path d="M2.5 6.2L5 8.7L9.5 3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </span>
            <span className="text-white">Total Order</span>
          </label>

          {/* Love Like Count (Cyan) */}
          <label
            className={`inline-flex items-center gap-2 text-xs font-semibold cursor-pointer select-none transition-opacity ${
              visibleSeries.loveLikeCount ? "opacity-100" : "opacity-55 hover:opacity-80"
            }`}
          >
            <input
              type="checkbox"
              checked={visibleSeries.loveLikeCount}
              onChange={() => toggleSeries("loveLikeCount")}
              className="sr-only"
            />
            <span
              className="w-3.5 h-3.5 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors"
              style={{
                borderColor: "#3CC3DF",
                backgroundColor: visibleSeries.loveLikeCount ? "#3CC3DF" : "transparent",
              }}
            >
              {visibleSeries.loveLikeCount && (
                <svg viewBox="0 0 12 12" className="w-2.5 h-2.5 text-[#14141C]" fill="none">
                  <path d="M2.5 6.2L5 8.7L9.5 3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </span>
            <span className="text-white">Love Like Count</span>
          </label>
        </div>

        {/* Right Timeframe Selector */}
        <div className="flex items-center gap-2">
          {timeframes.map((tf) => {
            const isActive = timeframe === tf;
            return (
              <button
                key={tf}
                type="button"
                onClick={() => setTimeframe(tf)}
                className={`px-3 py-1.5 rounded-[4px] text-xs font-medium transition-colors cursor-pointer ${
                  isActive
                    ? "bg-[#29292C] text-white font-semibold shadow-xs"
                    : "text-[#898989] hover:text-white"
                }`}
              >
                {tf}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Spline Area Chart Canvas */}
      <div className="relative mt-5 w-full overflow-x-auto select-none">
        <svg
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
          className="w-full h-auto min-w-[700px]"
          onMouseLeave={() => setHoveredIdx(null)}
        >
          {/* Defs for Glow Filters and Area Gradients */}
          <EngagementChartDefs />

          {/* Horizontal Gridlines & Y-Axis Labels (10 to 100) */}
          {yTicks.map((val) => {
            const y = getY(val);
            return (
              <g key={val}>
                <line
                  x1={padLeft}
                  y1={y}
                  x2={svgWidth - padRight}
                  y2={y}
                  stroke="rgba(217, 217, 255, 0.25)"
                  strokeDasharray="2 2"
                  strokeWidth="0.75"
                />
                <text
                  x={padLeft - 10}
                  y={y + 4}
                  textAnchor="end"
                  fill="rgba(255, 255, 255, 0.8)"
                  fontSize="12"
                  fontWeight="500"
                >
                  {val}
                </text>
              </g>
            );
          })}

          {/* Vertical Gridlines & X-Axis Labels */}
          {data.map((d, i) => {
            const x = getX(i);
            return (
              <g key={i}>
                <line
                  x1={x}
                  y1={padTop}
                  x2={x}
                  y2={baselineY}
                  stroke="rgba(217, 217, 255, 0.25)"
                  strokeDasharray="2 2"
                  strokeWidth="0.75"
                />
                <text
                  x={x}
                  y={baselineY + 22}
                  textAnchor="middle"
                  fill="rgba(255, 255, 255, 0.8)"
                  fontSize="12"
                  fontWeight="500"
                >
                  {d.label}
                </text>
              </g>
            );
          })}

          {/* Spline Area Fills */}
          {visibleSeries.loveLikeCount && (
            <path d={getAreaPath(lovePoints, baselineY)} fill="url(#grad-cyan)" />
          )}
          {visibleSeries.totalOrder && (
            <path d={getAreaPath(orderPoints, baselineY)} fill="url(#grad-coral)" />
          )}
          {visibleSeries.uniqueVisitor && (
            <path d={getAreaPath(visitorPoints, baselineY)} fill="url(#grad-purple)" />
          )}

          {/* Spline Stroke Curves */}
          {visibleSeries.loveLikeCount && (
            <path
              d={getSplinePath(lovePoints)}
              fill="none"
              stroke="#3CC3DF"
              strokeWidth="2"
              filter="url(#glow-cyan)"
            />
          )}
          {visibleSeries.totalOrder && (
            <path
              d={getSplinePath(orderPoints)}
              fill="none"
              stroke="#FF928A"
              strokeWidth="2"
              filter="url(#glow-coral)"
            />
          )}
          {visibleSeries.uniqueVisitor && (
            <path
              d={getSplinePath(visitorPoints)}
              fill="none"
              stroke="#8979FF"
              strokeWidth="2"
              filter="url(#glow-purple)"
            />
          )}

          {/* Circular Data Point Markers */}
          {data.map((_, i) => {
            const x = getX(i);
            const isHov = hoveredIdx === i;
            return (
              <g key={i}>
                {visibleSeries.loveLikeCount && (
                  <circle
                    cx={x}
                    cy={lovePoints[i][1]}
                    r={isHov ? 5 : 3.5}
                    fill="#1A1F26"
                    stroke="#3CC3DF"
                    strokeWidth="2"
                  />
                )}
                {visibleSeries.totalOrder && (
                  <circle
                    cx={x}
                    cy={orderPoints[i][1]}
                    r={isHov ? 5 : 3.5}
                    fill="#1A1F26"
                    stroke="#FF928A"
                    strokeWidth="2"
                  />
                )}
                {visibleSeries.uniqueVisitor && (
                  <circle
                    cx={x}
                    cy={visitorPoints[i][1]}
                    r={isHov ? 5 : 3.5}
                    fill="#1A1F26"
                    stroke="#8979FF"
                    strokeWidth="2"
                  />
                )}

                {/* Hover Hitbox for Cursor Interaction */}
                <rect
                  x={x - (plotWidth / data.length) / 2}
                  y={padTop}
                  width={plotWidth / data.length}
                  height={plotHeight}
                  fill="transparent"
                  className="cursor-pointer"
                  onMouseEnter={() => setHoveredIdx(i)}
                />
              </g>
            );
          })}

          {/* Active Hover Crosshair Line */}
          {hoveredIdx !== null && (
            <line
              x1={getX(hoveredIdx)}
              y1={padTop}
              x2={getX(hoveredIdx)}
              y2={baselineY}
              stroke="#FFFFFF"
              strokeWidth="1.25"
              strokeDasharray="3 3"
              opacity="0.8"
            />
          )}
        </svg>

        {/* Hover Tooltip Overlay */}
        {hoveredIdx !== null && (
          <EngagementChartTooltip
            point={data[hoveredIdx]}
            xPos={getX(hoveredIdx)}
            svgWidth={svgWidth}
          />
        )}
      </div>
    </div>
  );
};
