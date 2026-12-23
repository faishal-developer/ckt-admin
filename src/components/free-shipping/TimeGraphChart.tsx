"use client";

import React, { useState, useMemo } from "react";
import { TimeframeId, ChartDataPoint } from "@/types/freeShipping";
import { TIMEFRAME_CHART_DATA } from "@/data/freeShippingData";

type SeriesKey =
  | "orderValue"
  | "discountValue"
  | "freeShipCount"
  | "orderCount"
  | "freeShipUserCount"
  | "freeShipProductSoldCount";

const SERIES_CONFIG: Array<{
  key: SeriesKey;
  label: string;
  color: string;
  gradId: string;
  formatValue: (d: ChartDataPoint) => string;
}> = [
  {
    key: "orderValue",
    label: "Order Value",
    color: "#00C9FF",
    gradId: "fs-grad-order-val",
    formatValue: (d) => `৳${d.rawOrderValue.toLocaleString()}`,
  },
  {
    key: "discountValue",
    label: "Discount Value",
    color: "#8979FF",
    gradId: "fs-grad-discount",
    formatValue: (d) => `৳${d.rawDiscountValue.toLocaleString()}`,
  },
  {
    key: "freeShipCount",
    label: "Free Ship Count",
    color: "#25D366",
    gradId: "fs-grad-fs-count",
    formatValue: (d) => d.freeShipCount.toLocaleString(),
  },
  {
    key: "orderCount",
    label: "Order Count",
    color: "#F59E0B",
    gradId: "fs-grad-ord-count",
    formatValue: (d) => d.orderCount.toLocaleString(),
  },
  {
    key: "freeShipUserCount",
    label: "Free Ship User Count",
    color: "#FF928A",
    gradId: "fs-grad-user-count",
    formatValue: (d) => d.freeShipUserCount.toLocaleString(),
  },
  {
    key: "freeShipProductSoldCount",
    label: "Free Ship Product Sold",
    color: "#38BDF8",
    gradId: "fs-grad-prod-sold",
    formatValue: (d) => d.freeShipProductSoldCount.toLocaleString(),
  },
];

const TIMEFRAMES: TimeframeId[] = ["Daily", "Weekly", "Monthly"];
const Y_AXIS_TICKS = [150, 125, 100, 75, 50, 25];

function getSmoothCurvePath(points: Array<{ x: number; y: number }>): string {
  if (points.length === 0) return "";
  if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;

  let path = `M ${points[0].x} ${points[0].y}`;

  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[Math.max(i - 1, 0)];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[Math.min(i + 2, points.length - 1)];

    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;

    path += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${p2.x} ${p2.y}`;
  }

  return path;
}

export const TimeGraphChart: React.FC = () => {
  const [selectedTimeframe, setSelectedTimeframe] =
    useState<TimeframeId>("Monthly");
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const [visibleSeries, setVisibleSeries] = useState<Record<SeriesKey, boolean>>(
    {
      orderValue: true,
      discountValue: true,
      freeShipCount: true,
      orderCount: true,
      freeShipUserCount: true,
      freeShipProductSoldCount: true,
    }
  );

  const dataPoints = TIMEFRAME_CHART_DATA[selectedTimeframe];

  const chartWidth = 960;
  const chartHeight = 320;
  const paddingLeft = 50;
  const paddingRight = 25;
  const paddingTop = 24;
  const paddingBottom = 38;

  const innerWidth = chartWidth - paddingLeft - paddingRight;
  const innerHeight = chartHeight - paddingTop - paddingBottom;
  const bottomY = paddingTop + innerHeight;

  const seriesData = useMemo(() => {
    const count = dataPoints.length;
    const xStep = count > 1 ? innerWidth / (count - 1) : innerWidth / 2;

    const map = {} as Record<
      SeriesKey,
      { points: Array<{ x: number; y: number }>; line: string; area: string }
    >;

    SERIES_CONFIG.forEach((s) => {
      const pts = dataPoints.map((d, idx) => {
        const x = paddingLeft + idx * xStep;
        const ratio = Math.min(1, Math.max(0, d[s.key] / 150));
        const y = paddingTop + innerHeight - ratio * innerHeight;
        return { x, y };
      });
      const line = getSmoothCurvePath(pts);
      const firstX = pts[0]?.x ?? paddingLeft;
      const lastX = pts[pts.length - 1]?.x ?? paddingLeft + innerWidth;
      const area = `${line} L ${lastX} ${bottomY} L ${firstX} ${bottomY} Z`;
      map[s.key] = { points: pts, line, area };
    });

    return map;
  }, [dataPoints, innerWidth, innerHeight, bottomY]);

  const activePoint = hoverIndex !== null ? dataPoints[hoverIndex] : null;
  const activeX =
    hoverIndex !== null ? seriesData.orderValue.points[hoverIndex]?.x ?? 0 : 0;

  return (
    <div className="w-full rounded-[15px] bg-[#121215]/95 backdrop-blur-xl p-6 text-white shadow-xl border border-white/10 animate-in fade-in duration-200">
      {/* Chart Heading */}
      <div className="mb-3">
        <h3 className="text-[20px] font-medium text-white tracking-wide">
          Free Shipping Analytics
        </h3>
      </div>

      {/* Controls Row: Circular Checkboxes + Timeframe Selector */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/10">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          {SERIES_CONFIG.map((s) => {
            const isVis = visibleSeries[s.key];
            return (
              <label
                key={s.key}
                className={`inline-flex items-center gap-2 text-xs font-medium cursor-pointer select-none transition-opacity ${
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
                      className="w-2.5 h-2.5 text-[#121215]"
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

        {/* Timeframe Switcher */}
        <div className="flex items-center gap-1.5 bg-white/5 p-1 rounded-[6px]">
          {TIMEFRAMES.map((tf) => (
            <button
              key={tf}
              type="button"
              onClick={() => {
                setSelectedTimeframe(tf);
                setHoverIndex(null);
              }}
              className={`px-3 py-1 rounded-[4px] text-xs font-medium transition-colors cursor-pointer ${
                selectedTimeframe === tf
                  ? "bg-[#1877F2] text-white"
                  : "text-[#898989] hover:text-white"
              }`}
            >
              {tf}
            </button>
          ))}
        </div>
      </div>

      {/* SVG Spline Canvas */}
      <div className="relative mt-4 w-full overflow-x-auto select-none">
        <svg
          viewBox={`0 0 ${chartWidth} ${chartHeight}`}
          className="w-full h-auto min-w-[640px]"
          onMouseLeave={() => setHoverIndex(null)}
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

          {/* Horizontal Grid & Y-Axis Ticks */}
          {Y_AXIS_TICKS.map((tick) => {
            const y = paddingTop + innerHeight - (tick / 150) * innerHeight;
            return (
              <g key={tick}>
                <line
                  x1={paddingLeft}
                  y1={y}
                  x2={paddingLeft + innerWidth}
                  y2={y}
                  stroke="rgba(255,255,255,0.1)"
                  strokeDasharray="3 3"
                />
                <text
                  x={paddingLeft - 10}
                  y={y + 4}
                  textAnchor="end"
                  fill="#898989"
                  fontSize="11"
                >
                  {tick}
                </text>
              </g>
            );
          })}

          {/* Vertical Grid & X-Axis Labels */}
          {dataPoints.map((d, idx) => {
            const x = seriesData.orderValue.points[idx]?.x ?? paddingLeft;
            return (
              <g key={d.label}>
                <line
                  x1={x}
                  y1={paddingTop}
                  x2={x}
                  y2={bottomY}
                  stroke="rgba(255,255,255,0.06)"
                  strokeDasharray="2 3"
                />
                <text
                  x={x}
                  y={bottomY + 22}
                  textAnchor="middle"
                  fill={hoverIndex === idx ? "#FFFFFF" : "#898989"}
                  fontSize="11"
                  fontWeight={hoverIndex === idx ? "bold" : "normal"}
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
                  d={seriesData[s.key].area}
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
                  d={seriesData[s.key].line}
                  fill="none"
                  stroke={s.color}
                  strokeWidth="2"
                />
              )
          )}

          {/* Points & Hover Hitboxes */}
          {dataPoints.map((_, idx) => {
            const x = seriesData.orderValue.points[idx]?.x ?? paddingLeft;
            const isHov = hoverIndex === idx;
            const colWidth = innerWidth / Math.max(1, dataPoints.length);
            return (
              <g key={idx}>
                {SERIES_CONFIG.map(
                  (s) =>
                    visibleSeries[s.key] && (
                      <circle
                        key={`pt-${s.key}-${idx}`}
                        cx={x}
                        cy={seriesData[s.key].points[idx]?.y ?? bottomY}
                        r={isHov ? 4.5 : 3}
                        fill="#121215"
                        stroke={s.color}
                        strokeWidth="2"
                      />
                    )
                )}
                <rect
                  x={x - colWidth / 2}
                  y={paddingTop}
                  width={colWidth}
                  height={innerHeight}
                  fill="transparent"
                  className="cursor-pointer"
                  onMouseEnter={() => setHoverIndex(idx)}
                />
              </g>
            );
          })}

          {hoverIndex !== null && (
            <line
              x1={activeX}
              y1={paddingTop}
              x2={activeX}
              y2={bottomY}
              stroke="#FFFFFF"
              strokeWidth="1"
              strokeDasharray="3 3"
              opacity="0.7"
            />
          )}
        </svg>

        {/* Tooltip */}
        {activePoint && (
          <div
            className="absolute pointer-events-none bg-[#1A1F26]/95 border border-white/20 rounded-[8px] p-3 text-xs shadow-xl min-w-[205px] z-20"
            style={{
              left: `${Math.min(Math.max((activeX / chartWidth) * 100, 15), 85)}%`,
              top: "18px",
              transform: "translateX(-50%)",
            }}
          >
            <div className="font-bold text-white pb-1.5 border-b border-white/10 mb-2">
              {activePoint.label} ({selectedTimeframe})
            </div>
            <div className="space-y-1">
              {SERIES_CONFIG.map(
                (s) =>
                  visibleSeries[s.key] && (
                    <div
                      key={s.key}
                      className="flex items-center justify-between gap-3"
                    >
                      <span
                        className="font-semibold"
                        style={{ color: s.color }}
                      >
                        {s.label}:
                      </span>
                      <span className="font-bold text-white">
                        {s.formatValue(activePoint)}
                      </span>
                    </div>
                  )
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
