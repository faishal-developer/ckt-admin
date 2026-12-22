"use client";

import React, { useState, useMemo } from "react";
import { TimeframeId } from "@/types/freeShipping";
import { TIMEFRAME_CHART_DATA } from "@/data/freeShippingData";

const TIMEFRAMES: TimeframeId[] = ["Daily", "Weekly", "Monthly"];
const Y_AXIS_TICKS = [
  { label: "150K", value: 150 },
  { label: "125K", value: 125 },
  { label: "100K", value: 100 },
  { label: "75K", value: 75 },
  { label: "50K", value: 50 },
  { label: "25K", value: 25 },
];

// Helper to generate a smooth Catmull-Rom cubic bezier SVG path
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
  const [selectedTimeframe, setSelectedTimeframe] = useState<TimeframeId>("Monthly");
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const [visibleSeries, setVisibleSeries] = useState({
    orderValue: true,
    discountValue: true,
  });

  const dataPoints = TIMEFRAME_CHART_DATA[selectedTimeframe];

  // Canvas geometry constants
  const chartWidth = 540;
  const chartHeight = 200;
  const paddingLeft = 45;
  const paddingRight = 15;
  const paddingTop = 20;
  const paddingBottom = 30;

  const innerWidth = chartWidth - paddingLeft - paddingRight;
  const innerHeight = chartHeight - paddingTop - paddingBottom;

  // Compute scaled coordinate points
  const { primaryPoints, secondaryPoints } = useMemo(() => {
    const pPoints: Array<{ x: number; y: number }> = [];
    const sPoints: Array<{ x: number; y: number }> = [];

    const count = dataPoints.length;
    const xStep = count > 1 ? innerWidth / (count - 1) : innerWidth / 2;

    dataPoints.forEach((d, idx) => {
      const x = paddingLeft + idx * xStep;
      // y-scale: 0 to 150
      const pRatio = Math.min(1, Math.max(0, d.orderValue / 150));
      const sRatio = Math.min(1, Math.max(0, d.discountValue / 150));

      const pY = paddingTop + innerHeight - pRatio * innerHeight;
      const sY = paddingTop + innerHeight - sRatio * innerHeight;

      pPoints.push({ x, y: pY });
      sPoints.push({ x, y: sY });
    });

    return { primaryPoints: pPoints, secondaryPoints: sPoints };
  }, [dataPoints, innerWidth, innerHeight]);

  const primaryPath = useMemo(
    () => getSmoothCurvePath(primaryPoints),
    [primaryPoints]
  );
  const secondaryPath = useMemo(
    () => getSmoothCurvePath(secondaryPoints),
    [secondaryPoints]
  );

  // Closed area for subtle primary line vertical glow
  const primaryAreaPath = useMemo(() => {
    if (primaryPoints.length === 0) return "";
    const firstX = primaryPoints[0].x;
    const lastX = primaryPoints[primaryPoints.length - 1].x;
    const bottomY = paddingTop + innerHeight;
    return `${primaryPath} L ${lastX} ${bottomY} L ${firstX} ${bottomY} Z`;
  }, [primaryPath, primaryPoints, paddingTop, innerHeight]);

  const activePoint = hoverIndex !== null ? dataPoints[hoverIndex] : null;
  const activePrimaryCoord = hoverIndex !== null ? primaryPoints[hoverIndex] : null;
  const activeSecondaryCoord = hoverIndex !== null ? secondaryPoints[hoverIndex] : null;

  return (
    <div className="w-full max-w-[680px] mx-auto rounded-[15px] bg-[#121215]/90 backdrop-blur-xl p-6 text-white shadow-xl border border-white/10 animate-in fade-in duration-200">
      {/* Chart Heading */}
      <div className="mb-3">
        <h3 className="text-[20px] font-medium text-white tracking-wide">
          Sales Analytics
        </h3>
      </div>

      {/* Controls Row: Circular Checkboxes + Timeframe Selector */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
        {/* Interactive Circular Checkbox Legend */}
        <div className="flex flex-wrap items-center gap-4">
          <label
            className={`inline-flex items-center gap-2 text-xs font-medium cursor-pointer select-none transition-opacity ${
              visibleSeries.orderValue ? "opacity-100" : "opacity-55 hover:opacity-80"
            }`}
          >
            <input
              type="checkbox"
              checked={visibleSeries.orderValue}
              onChange={() =>
                setVisibleSeries((s) => ({ ...s, orderValue: !s.orderValue }))
              }
              className="sr-only"
            />
            <span
              className="w-3.5 h-3.5 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors"
              style={{
                borderColor: "#00C9FF",
                backgroundColor: visibleSeries.orderValue ? "#00C9FF" : "transparent",
              }}
            >
              {visibleSeries.orderValue && (
                <svg viewBox="0 0 12 12" className="w-2.5 h-2.5 text-[#121215]" fill="none">
                  <path d="M2.5 6.2L5 8.7L9.5 3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </span>
            <span className="text-white/90">Order Value</span>
          </label>

          <label
            className={`inline-flex items-center gap-2 text-xs font-medium cursor-pointer select-none transition-opacity ${
              visibleSeries.discountValue ? "opacity-100" : "opacity-55 hover:opacity-80"
            }`}
          >
            <input
              type="checkbox"
              checked={visibleSeries.discountValue}
              onChange={() =>
                setVisibleSeries((s) => ({ ...s, discountValue: !s.discountValue }))
              }
              className="sr-only"
            />
            <span
              className="w-3.5 h-3.5 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors"
              style={{
                borderColor: "#92FE9D",
                backgroundColor: visibleSeries.discountValue ? "#92FE9D" : "transparent",
              }}
            >
              {visibleSeries.discountValue && (
                <svg viewBox="0 0 12 12" className="w-2.5 h-2.5 text-[#121215]" fill="none">
                  <path d="M2.5 6.2L5 8.7L9.5 3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </span>
            <span className="text-white/90">Discount Value</span>
          </label>
        </div>

        {/* Timeframe Selector Pills */}
        <div className="flex items-center gap-1.5 bg-[#1B1B1F] p-1 rounded-md border border-white/5">
          {TIMEFRAMES.map((tf) => {
            const isActive = selectedTimeframe === tf;

            return (
              <button
                key={tf}
                type="button"
                onClick={() => {
                  setSelectedTimeframe(tf);
                  setHoverIndex(null);
                }}
                className={`rounded px-3 py-1 text-xs font-medium transition-all cursor-pointer ${
                  isActive
                    ? "bg-[#29292C] text-white shadow-xs"
                    : "text-[#898989] hover:text-white"
                }`}
              >
                {tf}
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Chart Container */}
      <div className="mt-4 relative select-none">
        <svg
          viewBox={`0 0 ${chartWidth} ${chartHeight}`}
          className="w-full h-auto overflow-visible"
          onMouseLeave={() => setHoverIndex(null)}
        >
          <defs>
            {/* Primary & Secondary Line Linear Gradient: #92FE9D to #00C9FF */}
            <linearGradient id="fsLineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#92FE9D" />
              <stop offset="100%" stopColor="#00C9FF" />
            </linearGradient>

            {/* Subtle Area Glow */}
            <linearGradient id="fsAreaGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#00C9FF" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#92FE9D" stopOpacity="0.0" />
            </linearGradient>
          </defs>

          {/* Horizontal Gridlines & Y-Axis Labels */}
          {Y_AXIS_TICKS.map((tick) => {
            const ratio = tick.value / 150;
            const y = paddingTop + innerHeight - ratio * innerHeight;

            return (
              <g key={tick.label}>
                <line
                  x1={paddingLeft}
                  y1={y}
                  x2={chartWidth - paddingRight}
                  y2={y}
                  stroke="#898989"
                  strokeOpacity="0.2"
                  strokeDasharray="3 3"
                />
                <text
                  x={paddingLeft - 8}
                  y={y + 3.5}
                  textAnchor="end"
                  fill="#898989"
                  fontSize="10"
                  fontFamily="sans-serif"
                >
                  {tick.label}
                </text>
              </g>
            );
          })}

          {/* Area Fill Under Primary Curve */}
          {visibleSeries.orderValue && (
            <path d={primaryAreaPath} fill="url(#fsAreaGrad)" />
          )}

          {/* Secondary Line (Shipping Discount) */}
          {visibleSeries.discountValue && (
            <path
              d={secondaryPath}
              fill="none"
              stroke="url(#fsLineGrad)"
              strokeWidth="2.2"
              strokeOpacity="0.65"
              strokeLinecap="round"
            />
          )}

          {/* Primary Line (Order Value) */}
          {visibleSeries.orderValue && (
            <path
              d={primaryPath}
              fill="none"
              stroke="url(#fsLineGrad)"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          )}

          {/* X-Axis Labels & Hover Interaction Columns */}
          {dataPoints.map((d, idx) => {
            const count = dataPoints.length;
            const xStep = count > 1 ? innerWidth / (count - 1) : innerWidth / 2;
            const x = paddingLeft + idx * xStep;
            const isHovered = hoverIndex === idx;

            return (
              <g key={d.label}>
                <text
                  x={x}
                  y={chartHeight - 6}
                  textAnchor="middle"
                  fill={isHovered ? "#FFFFFF" : "#898989"}
                  fontSize="10"
                  fontWeight={isHovered ? "bold" : "normal"}
                  fontFamily="sans-serif"
                >
                  {d.label}
                </text>

                {/* Invisible hover trigger rect */}
                <rect
                  x={x - xStep / 2}
                  y={paddingTop}
                  width={xStep}
                  height={innerHeight}
                  fill="transparent"
                  className="cursor-crosshair"
                  onMouseEnter={() => setHoverIndex(idx)}
                />
              </g>
            );
          })}

          {/* Active Hover Guideline and Markers */}
          {hoverIndex !== null && activePrimaryCoord && activeSecondaryCoord && (
            <g>
              {/* Vertical Dashed Line */}
              <line
                x1={activePrimaryCoord.x}
                y1={paddingTop}
                x2={activePrimaryCoord.x}
                y2={paddingTop + innerHeight}
                stroke="#00C9FF"
                strokeWidth="1"
                strokeDasharray="2 2"
                strokeOpacity="0.8"
              />

              {/* Primary Marker */}
              <circle
                cx={activePrimaryCoord.x}
                cy={activePrimaryCoord.y}
                r="4.5"
                fill="#00C9FF"
                stroke="#121215"
                strokeWidth="2"
              />

              {/* Secondary Marker */}
              <circle
                cx={activeSecondaryCoord.x}
                cy={activeSecondaryCoord.y}
                r="4"
                fill="#92FE9D"
                stroke="#121215"
                strokeWidth="2"
              />
            </g>
          )}
        </svg>

        {/* Floating Tooltip Box */}
        {activePoint && activePrimaryCoord && (
          <div
            className="absolute z-20 pointer-events-none -top-1 px-3 py-2 rounded-[6px] bg-[#1E1E24] border border-white/20 text-white shadow-xl text-xs transition-all duration-100"
            style={{
              left: `${Math.min(
                Math.max(activePrimaryCoord.x - 70, 10),
                chartWidth - 150
              )}px`,
            }}
          >
            <div className="font-bold text-white border-b border-white/10 pb-1 mb-1">
              {activePoint.label}
            </div>
            <div className="flex items-center justify-between gap-4">
              <span className="text-[#00C9FF] font-medium">Free Ship Orders:</span>
              <span className="font-bold">৳ {activePoint.rawOrderValue.toLocaleString()}</span>
            </div>
            <div className="flex items-center justify-between gap-4 mt-0.5">
              <span className="text-[#92FE9D] font-medium">Discount Savings:</span>
              <span className="font-bold">৳ {activePoint.rawDiscountValue.toLocaleString()}</span>
            </div>
          </div>
        )}
      </div>

      {/* Chart Legend */}
      <div className="flex items-center justify-center gap-6 mt-4 pt-3 border-t border-white/10 text-xs text-[#898989]">
        <div className="flex items-center gap-2">
          <div className="w-3 h-1 rounded-full bg-gradient-to-r from-[#92FE9D] to-[#00C9FF]" />
          <span>Free Shipping Order Value (BDT)</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-1 rounded-full bg-gradient-to-r from-[#92FE9D] to-[#00C9FF] opacity-60" />
          <span>Shipping Discount Savings</span>
        </div>
      </div>
    </div>
  );
};
