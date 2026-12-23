"use client";

import React, { useState, useMemo, useCallback } from "react";
import {
  EngagementFilterTabId,
  EngagementTimeframe,
  EngagementSeriesVisibility,
  EngagementSplinePoint,
} from "@/types/engagementAnalytics";
import { getEngagementTimeSeries } from "@/services/engagementAnalyticsService";
import { getSplinePath, getAreaPath } from "./splineMath";
import { EngagementChartTooltip } from "./EngagementChartTooltip";

type SeriesKey = keyof EngagementSeriesVisibility;

const SERIES_CONFIG: Array<{
  key: SeriesKey;
  label: string;
  color: string;
  gradId: string;
}> = [
  { key: "uniqueVisitor", label: "Unique Visitor", color: "#8979FF", gradId: "eng-grad-visitor" },
  { key: "totalOrder", label: "Total Order", color: "#25D366", gradId: "eng-grad-order" },
  { key: "loveLikeCount", label: "Love / Like", color: "#FF928A", gradId: "eng-grad-love" },
  { key: "questionCount", label: "Question", color: "#3CC3DF", gradId: "eng-grad-question" },
  { key: "ratingCount", label: "Rating / Star", color: "#F59E0B", gradId: "eng-grad-rating" },
  { key: "reviewCount", label: "Review", color: "#A78BFA", gradId: "eng-grad-review" },
  { key: "shareCallCount", label: "Share / Call", color: "#38BDF8", gradId: "eng-grad-share" },
  { key: "messageCount", label: "Message", color: "#FB7185", gradId: "eng-grad-message" },
];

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
    questionCount: true,
    ratingCount: true,
    reviewCount: true,
    shareCallCount: true,
    messageCount: true,
  });
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const data: EngagementSplinePoint[] = useMemo(
    () => getEngagementTimeSeries(timeframe, activeFilterTab),
    [timeframe, activeFilterTab]
  );

  const svgWidth = 1000;
  const svgHeight = 380;
  const padLeft = 45;
  const padRight = 30;
  const padTop = 25;
  const padBottom = 40;
  const plotWidth = svgWidth - padLeft - padRight;
  const plotHeight = svgHeight - padTop - padBottom;
  const baselineY = svgHeight - padBottom;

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
      const clamped = Math.max(10, Math.min(100, val));
      const fraction = (clamped - 10) / (100 - 10);
      return baselineY - fraction * plotHeight;
    },
    [baselineY, plotHeight]
  );

  const seriesPoints = useMemo(() => {
    const map = {} as Record<SeriesKey, [number, number][]>;
    SERIES_CONFIG.forEach((s) => {
      map[s.key] = data.map((d, i) => [getX(i), getY(d[s.key])]);
    });
    return map;
  }, [data, getX, getY]);

  const toggleSeries = (key: SeriesKey) => {
    setVisibleSeries((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const timeframes: EngagementTimeframe[] = ["Daily", "Weekly", "Monthly"];

  return (
    <div className="w-full bg-[#14141C] rounded-[10px] p-6 sm:p-7 text-white shadow-[0px_1px_2px_rgba(0,0,0,0.25)] border border-white/5">
      {/* Chart Heading */}
      <div className="mb-3">
        <h2 className="text-[20px] font-medium text-white tracking-wide">
          Customer Engagement Analytics
        </h2>
      </div>

      {/* Controls Row */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/10">
        {/* Interactive Circular Checkbox Legend (8 Series) */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          {SERIES_CONFIG.map((s) => {
            const isVis = visibleSeries[s.key];
            return (
              <label
                key={s.key}
                className={`inline-flex items-center gap-2 text-xs font-semibold cursor-pointer select-none transition-opacity ${
                  isVis ? "opacity-100" : "opacity-55 hover:opacity-80"
                }`}
              >
                <input
                  type="checkbox"
                  checked={isVis}
                  onChange={() => toggleSeries(s.key)}
                  className="sr-only"
                />
                <span
                  className="w-3.5 h-3.5 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors"
                  style={{
                    borderColor: s.color,
                    backgroundColor: isVis ? s.color : "transparent",
                  }}
                >
                  {isVis && (
                    <svg
                      viewBox="0 0 12 12"
                      className="w-2.5 h-2.5 text-[#14141C]"
                      fill="none"
                    >
                      <path
                        d="M2.5 6.2L5 8.7L9.5 3.5"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </span>
                <span className="text-white">{s.label}</span>
              </label>
            );
          })}
        </div>

        {/* Right Timeframe Switcher */}
        <div className="flex items-center gap-2 bg-[#1A1F26]/70 p-1 rounded-[6px]">
          {timeframes.map((tf) => (
            <button
              key={tf}
              type="button"
              onClick={() => {
                setTimeframe(tf);
                setHoveredIdx(null);
              }}
              className={`text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                timeframe === tf
                  ? "px-4 py-1.5 rounded-[4px] bg-[#29292C] text-white font-semibold shadow-inner"
                  : "px-2 py-1.5 text-[#898989] hover:text-white"
              }`}
            >
              {tf}
            </button>
          ))}
        </div>
      </div>

      {/* Responsive Spline Canvas */}
      <div className="relative mt-4 w-full overflow-x-auto select-none">
        <svg
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
          className="w-full h-auto min-w-[700px]"
          onMouseLeave={() => setHoveredIdx(null)}
        >
          <defs>
            {SERIES_CONFIG.map((s) => (
              <linearGradient
                key={s.gradId}
                id={s.gradId}
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0%" stopColor={s.color} stopOpacity="0.20" />
                <stop offset="100%" stopColor={s.color} stopOpacity="0.01" />
              </linearGradient>
            ))}
          </defs>

          {/* Horizontal Grid & Y-Axis Ticks */}
          {yTicks.map((tick) => {
            const y = getY(tick);
            return (
              <g key={tick}>
                <line
                  x1={padLeft}
                  y1={y}
                  x2={svgWidth - padRight}
                  y2={y}
                  stroke="rgba(217, 217, 255, 0.16)"
                  strokeDasharray="2 2"
                  strokeWidth="0.75"
                />
                <text
                  x={padLeft - 10}
                  y={y + 4}
                  textAnchor="end"
                  fill="#898989"
                  fontSize="11"
                  fontWeight="500"
                >
                  {tick}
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
                  stroke="rgba(217, 217, 255, 0.16)"
                  strokeDasharray="2 2"
                  strokeWidth="0.75"
                />
                <text
                  x={x}
                  y={baselineY + 22}
                  textAnchor="middle"
                  fill={hoveredIdx === i ? "#FFFFFF" : "#898989"}
                  fontSize="11"
                  fontWeight={hoveredIdx === i ? "bold" : "500"}
                >
                  {d.label}
                </text>
              </g>
            );
          })}

          {/* Area Fills */}
          {SERIES_CONFIG.map(
            (s) =>
              visibleSeries[s.key] && (
                <path
                  key={`area-${s.key}`}
                  d={getAreaPath(seriesPoints[s.key], baselineY)}
                  fill={`url(#${s.gradId})`}
                />
              )
          )}

          {/* Spline Lines */}
          {SERIES_CONFIG.map(
            (s) =>
              visibleSeries[s.key] && (
                <path
                  key={`line-${s.key}`}
                  d={getSplinePath(seriesPoints[s.key])}
                  fill="none"
                  stroke={s.color}
                  strokeWidth="2"
                />
              )
          )}

          {/* Circular Data Point Markers & Hover Hitboxes */}
          {data.map((_, i) => {
            const x = getX(i);
            const isHov = hoveredIdx === i;
            return (
              <g key={i}>
                {SERIES_CONFIG.map(
                  (s) =>
                    visibleSeries[s.key] && (
                      <circle
                        key={`pt-${s.key}-${i}`}
                        cx={x}
                        cy={seriesPoints[s.key][i][1]}
                        r={isHov ? 4.5 : 3}
                        fill="#14141C"
                        stroke={s.color}
                        strokeWidth="2"
                      />
                    )
                )}

                <rect
                  x={x - plotWidth / data.length / 2}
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
              opacity="0.75"
            />
          )}
        </svg>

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
