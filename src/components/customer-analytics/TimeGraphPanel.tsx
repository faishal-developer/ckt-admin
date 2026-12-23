"use client";

import React, { useState, useMemo, useCallback } from "react";
import { ChevronDown } from "lucide-react";
import {
  TimeGranularity,
  TimePeriod,
  CustomerTimeGraphPoint,
} from "@/types/customer-analytics";
import {
  MOCK_DAILY_TIME_SERIES,
  MOCK_WEEKLY_TIME_SERIES,
  MOCK_MONTHLY_TIME_SERIES,
} from "@/data/mock-customer-analytics";
import { getSplinePath, getAreaPath } from "./splineUtils";
import { CustomerChartTooltip } from "./CustomerChartTooltip";

type SeriesKey = keyof Omit<CustomerTimeGraphPoint, "timestamp">;

const SERIES_CONFIG: Array<{
  key: SeriesKey;
  label: string;
  color: string;
  gradId: string;
}> = [
  { key: "totalView", label: "Total View", color: "#3CC3DF", gradId: "cust-grad-view" },
  { key: "comparisonView", label: "Comparison View", color: "#8979FF", gradId: "cust-grad-compare" },
  { key: "wishList", label: "Wish List", color: "#F59E0B", gradId: "cust-grad-wish" },
  { key: "addToCart", label: "Add to Cart", color: "#38BDF8", gradId: "cust-grad-cart" },
  { key: "checkoutStarted", label: "Checkout Started", color: "#A78BFA", gradId: "cust-grad-checkout" },
  { key: "order", label: "Order", color: "#25D366", gradId: "cust-grad-order" },
  { key: "cancelled", label: "Cancelled", color: "#FF5C5C", gradId: "cust-grad-cancelled" },
];

export const TimeGraphPanel: React.FC = () => {
  const [granularity, setGranularity] = useState<TimeGranularity>("Weekly");
  const [period, setPeriod] = useState<TimePeriod>("Last 30 Days");
  const [isPeriodOpen, setIsPeriodOpen] = useState(false);
  const [visibleSeries, setVisibleSeries] = useState<Record<SeriesKey, boolean>>({
    totalView: true,
    comparisonView: true,
    wishList: true,
    addToCart: true,
    checkoutStarted: true,
    order: true,
    cancelled: true,
  });
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const data: CustomerTimeGraphPoint[] = useMemo(() => {
    if (granularity === "Daily") return MOCK_DAILY_TIME_SERIES;
    if (granularity === "Weekly") return MOCK_WEEKLY_TIME_SERIES;
    return MOCK_MONTHLY_TIME_SERIES;
  }, [granularity]);

  const svgWidth = 1000;
  const svgHeight = 380;
  const padLeft = 58;
  const padRight = 30;
  const padTop = 30;
  const padBottom = 40;
  const plotWidth = svgWidth - padLeft - padRight;
  const plotHeight = svgHeight - padTop - padBottom;
  const baselineY = svgHeight - padBottom;

  const maxCount = useMemo(() => {
    const activeKeys = SERIES_CONFIG.filter((s) => visibleSeries[s.key]).map(
      (s) => s.key
    );
    const keysToCheck = activeKeys.length > 0 ? activeKeys : ["totalView" as SeriesKey];
    const maxVal = Math.max(
      ...data.flatMap((d) => keysToCheck.map((k) => d[k])),
      100
    );
    return Math.ceil(maxVal / 500) * 500 || Math.ceil(maxVal / 100) * 100 || 500;
  }, [data, visibleSeries]);

  const getX = useCallback(
    (idx: number) => {
      if (data.length <= 1) return padLeft + plotWidth / 2;
      return padLeft + (idx / (data.length - 1)) * plotWidth;
    },
    [data.length, padLeft, plotWidth]
  );

  const getY = useCallback(
    (val: number) => baselineY - (val / maxCount) * plotHeight,
    [baselineY, maxCount, plotHeight]
  );

  const seriesPoints = useMemo(() => {
    const map = {} as Record<SeriesKey, [number, number][]>;
    SERIES_CONFIG.forEach((s) => {
      map[s.key] = data.map((d, i) => [getX(i), getY(d[s.key])]);
    });
    return map;
  }, [data, getX, getY]);

  const yTicks = [0, 0.25, 0.5, 0.75, 1];

  return (
    <div className="w-full bg-[#1A1F26] rounded-[10px] p-6 text-white mt-4 shadow-md border border-white/5">
      {/* Chart Heading */}
      <div className="mb-3">
        <h2 className="text-[20px] font-medium text-white tracking-wide">
          Customer Funnel & Order Timeline
        </h2>
      </div>

      {/* Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/10">
        {/* Interactive Circular Checkbox Legend (7 Series) */}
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
                  onChange={() =>
                    setVisibleSeries((prev) => ({
                      ...prev,
                      [s.key]: !prev[s.key],
                    }))
                  }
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
                      className="w-2.5 h-2.5 text-[#1A1F26]"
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

        {/* Right Time Interval Switcher */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3 text-sm font-medium text-[#898989]">
            {(["Daily", "Weekly", "Monthly"] as TimeGranularity[]).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setGranularity(tab)}
                className={`transition-colors cursor-pointer pb-0.5 ${
                  granularity === tab
                    ? "text-white font-semibold border-b-2 border-[#1877F2]"
                    : "hover:text-white"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={() => setIsPeriodOpen((prev) => !prev)}
              className="bg-[#29292C] text-white text-sm px-4 py-1.5 rounded-[4px] flex items-center gap-2 cursor-pointer hover:bg-[#343438] transition-colors"
            >
              <span>{period}</span>
              <ChevronDown className="w-4 h-4 text-white/70" />
            </button>

            {isPeriodOpen && (
              <div className="absolute top-[38px] right-0 bg-[#29292C] border border-white/10 rounded-[6px] shadow-xl py-1 z-30 min-w-[130px]">
                {(
                  [
                    "Last 30 Days",
                    "Last 7 Days",
                    "Today",
                    "Last 24 Hours",
                  ] as TimePeriod[]
                ).map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => {
                      setPeriod(opt);
                      setIsPeriodOpen(false);
                    }}
                    className={`w-full text-left px-3.5 py-1.5 text-xs transition-colors cursor-pointer ${
                      period === opt
                        ? "bg-[#1877F2] text-white font-semibold"
                        : "text-white/80 hover:bg-white/10"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main SVG Spline Chart */}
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
                <stop offset="0%" stopColor={s.color} stopOpacity="0.22" />
                <stop offset="100%" stopColor={s.color} stopOpacity="0.01" />
              </linearGradient>
            ))}
          </defs>

          {/* Gridlines & Y-Axis Labels */}
          {yTicks.map((tick, i) => {
            const y = baselineY - tick * plotHeight;
            const leftVal = Math.round(tick * maxCount);

            return (
              <g key={i}>
                <line
                  x1={padLeft}
                  y1={y}
                  x2={svgWidth - padRight}
                  y2={y}
                  stroke="rgba(217, 217, 255, 0.2)"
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
                  {leftVal.toLocaleString()}
                </text>
              </g>
            );
          })}

          {/* Vertical Gridlines & X-Axis Timestamps */}
          {data.map((d, i) => {
            const x = getX(i);
            return (
              <g key={i}>
                <line
                  x1={x}
                  y1={padTop}
                  x2={x}
                  y2={baselineY}
                  stroke="rgba(217, 217, 255, 0.2)"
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
                  {d.timestamp}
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
                        fill="#1A1F26"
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
              opacity="0.8"
            />
          )}
        </svg>

        {hoveredIdx !== null && (
          <CustomerChartTooltip
            point={data[hoveredIdx]}
            xPos={getX(hoveredIdx)}
            svgWidth={svgWidth}
          />
        )}
      </div>
    </div>
  );
};
