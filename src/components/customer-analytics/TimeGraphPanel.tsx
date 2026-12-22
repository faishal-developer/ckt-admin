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
import { SplineChartDefs } from "./SplineChartDefs";

export const TimeGraphPanel: React.FC = () => {
  const [granularity, setGranularity] = useState<TimeGranularity>("Weekly");
  const [period, setPeriod] = useState<TimePeriod>("Last 30 Days");
  const [isPeriodOpen, setIsPeriodOpen] = useState(false);
  const [visibleSeries, setVisibleSeries] = useState({
    view: true,
    order: true,
    value: true,
  });
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  // Active series dataset
  const data: CustomerTimeGraphPoint[] = useMemo(() => {
    if (granularity === "Daily") return MOCK_DAILY_TIME_SERIES;
    if (granularity === "Weekly") return MOCK_WEEKLY_TIME_SERIES;
    return MOCK_MONTHLY_TIME_SERIES;
  }, [granularity]);

  // Dimensions
  const svgWidth = 1000;
  const svgHeight = 360;
  const padLeft = 60;
  const padRight = 65;
  const padTop = 30;
  const padBottom = 40;
  const plotWidth = svgWidth - padLeft - padRight;
  const plotHeight = svgHeight - padTop - padBottom;
  const baselineY = svgHeight - padBottom;

  // Max scales
  const maxCount = useMemo(() => {
    const maxVal = Math.max(...data.map((d) => Math.max(d.totalView, d.totalOrder * 4)), 100);
    return Math.ceil(maxVal / 500) * 500 || 1000;
  }, [data]);

  const maxValue = useMemo(() => {
    const maxVal = Math.max(...data.map((d) => d.totalOrderValue), 50000);
    return Math.ceil(maxVal / 100000) * 100000 || 600000;
  }, [data]);

  // Coordinate mappers
  const getX = useCallback(
    (idx: number) => {
      if (data.length <= 1) return padLeft + plotWidth / 2;
      return padLeft + (idx / (data.length - 1)) * plotWidth;
    },
    [data.length, padLeft, plotWidth]
  );

  const getYCount = useCallback(
    (val: number) => baselineY - (val / maxCount) * plotHeight,
    [baselineY, maxCount, plotHeight]
  );

  const getYValue = useCallback(
    (val: number) => baselineY - (val / maxValue) * plotHeight,
    [baselineY, maxValue, plotHeight]
  );

  const viewPoints = useMemo<[number, number][]>(
    () => data.map((d, i) => [getX(i), getYCount(d.totalView)]),
    [data, getX, getYCount]
  );

  const orderPoints = useMemo<[number, number][]>(
    () => data.map((d, i) => [getX(i), getYCount(d.totalOrder * 4)]),
    [data, getX, getYCount]
  );

  const valuePoints = useMemo<[number, number][]>(
    () => data.map((d, i) => [getX(i), getYValue(d.totalOrderValue)]),
    [data, getX, getYValue]
  );

  // Y-axis grid tick levels
  const yTicks = [0, 0.25, 0.5, 0.75, 1];

  return (
    <div className="w-full bg-[#1A1F26] rounded-[10px] p-6 text-white mt-6 shadow-md border border-white/5">
      {/* Chart Heading */}
      <div className="mb-3">
        <h2 className="text-[20px] font-medium text-white tracking-wide">
          Customer Funnel & Order Timeline
        </h2>
      </div>

      {/* Top Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/10">
        {/* Left Interactive Legend */}
        <div className="flex flex-wrap items-center gap-5">
          {/* Total View Legend */}
          <label
            className={`inline-flex items-center gap-2 text-xs font-semibold cursor-pointer select-none transition-opacity ${
              visibleSeries.view ? "opacity-100" : "opacity-55 hover:opacity-80"
            }`}
          >
            <input
              type="checkbox"
              checked={visibleSeries.view}
              onChange={() =>
                setVisibleSeries((s) => ({ ...s, view: !s.view }))
              }
              className="sr-only"
            />
            <span
              className="w-3.5 h-3.5 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors"
              style={{
                borderColor: "#3CC3DF",
                backgroundColor: visibleSeries.view ? "#3CC3DF" : "transparent",
              }}
            >
              {visibleSeries.view && (
                <svg viewBox="0 0 12 12" className="w-2.5 h-2.5 text-[#1A1F26]" fill="none">
                  <path d="M2.5 6.2L5 8.7L9.5 3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </span>
            <span className="text-white">Total View</span>
          </label>

          {/* Total Order Legend */}
          <label
            className={`inline-flex items-center gap-2 text-xs font-semibold cursor-pointer select-none transition-opacity ${
              visibleSeries.order ? "opacity-100" : "opacity-55 hover:opacity-80"
            }`}
          >
            <input
              type="checkbox"
              checked={visibleSeries.order}
              onChange={() =>
                setVisibleSeries((s) => ({ ...s, order: !s.order }))
              }
              className="sr-only"
            />
            <span
              className="w-3.5 h-3.5 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors"
              style={{
                borderColor: "#FF928A",
                backgroundColor: visibleSeries.order ? "#FF928A" : "transparent",
              }}
            >
              {visibleSeries.order && (
                <svg viewBox="0 0 12 12" className="w-2.5 h-2.5 text-[#1A1F26]" fill="none">
                  <path d="M2.5 6.2L5 8.7L9.5 3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </span>
            <span className="text-white">Total Order</span>
          </label>

          {/* Total Order Value Legend */}
          <label
            className={`inline-flex items-center gap-2 text-xs font-semibold cursor-pointer select-none transition-opacity ${
              visibleSeries.value ? "opacity-100" : "opacity-55 hover:opacity-80"
            }`}
          >
            <input
              type="checkbox"
              checked={visibleSeries.value}
              onChange={() =>
                setVisibleSeries((s) => ({ ...s, value: !s.value }))
              }
              className="sr-only"
            />
            <span
              className="w-3.5 h-3.5 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors"
              style={{
                borderColor: "#8979FF",
                backgroundColor: visibleSeries.value ? "#8979FF" : "transparent",
              }}
            >
              {visibleSeries.value && (
                <svg viewBox="0 0 12 12" className="w-2.5 h-2.5 text-[#1A1F26]" fill="none">
                  <path d="M2.5 6.2L5 8.7L9.5 3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </span>
            <span className="text-white">Total Order Value</span>
          </label>
        </div>

        {/* Right Time Interval Switcher */}
        <div className="flex items-center gap-4">
          {/* Granularity Tabs */}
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

          {/* Period Selector Dropdown Pill */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setIsPeriodOpen((prev) => !prev)}
              className="bg-[#29292C] text-white text-sm px-4 py-2 rounded-[4px] flex items-center gap-2 cursor-pointer hover:bg-[#343438] transition-colors"
            >
              <span>{period}</span>
              <ChevronDown className="w-4 h-4 text-white/70" />
            </button>

            {isPeriodOpen && (
              <div className="absolute top-[40px] right-0 bg-[#29292C] border border-white/10 rounded-[6px] shadow-xl py-1 z-30 min-w-[130px]">
                {(["Last 30 Days", "Last 7 Days", "Today", "Last 24 Hours"] as TimePeriod[]).map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => {
                      setPeriod(opt);
                      setIsPeriodOpen(false);
                    }}
                    className={`w-full text-left px-3.5 py-1.5 text-xs transition-colors ${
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
          <SplineChartDefs />

          {/* Gridlines & Y-Axis Labels */}
          {yTicks.map((tick, i) => {
            const y = baselineY - tick * plotHeight;
            const leftVal = Math.round(tick * maxCount);
            const rightVal = Math.round((tick * maxValue) / 1000);

            return (
              <g key={i}>
                {/* Horizontal Dashed Line */}
                <line
                  x1={padLeft}
                  y1={y}
                  x2={svgWidth - padRight}
                  y2={y}
                  stroke="rgba(217, 217, 255, 0.25)"
                  strokeDasharray="2 2"
                  strokeWidth="0.75"
                />
                {/* Left Y-axis (Count) */}
                <text
                  x={padLeft - 10}
                  y={y + 4}
                  textAnchor="end"
                  fill="#898989"
                  fontSize="11"
                  fontWeight="500"
                >
                  {leftVal}
                </text>
                {/* Right Y-axis (Currency ৳) */}
                <text
                  x={svgWidth - padRight + 10}
                  y={y + 4}
                  textAnchor="start"
                  fill="#898989"
                  fontSize="11"
                  fontWeight="500"
                >
                  ৳{rightVal}k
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
                  stroke="rgba(217, 217, 255, 0.25)"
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
          {visibleSeries.value && (
            <path d={getAreaPath(valuePoints, baselineY)} fill="url(#grad-violet)" />
          )}
          {visibleSeries.view && (
            <path d={getAreaPath(viewPoints, baselineY)} fill="url(#grad-cyan)" />
          )}
          {visibleSeries.order && (
            <path d={getAreaPath(orderPoints, baselineY)} fill="url(#grad-coral)" />
          )}

          {/* Spline Lines */}
          {visibleSeries.value && (
            <path
              d={getSplinePath(valuePoints)}
              fill="none"
              stroke="#8979FF"
              strokeWidth="2"
              filter="url(#glow-violet)"
            />
          )}
          {visibleSeries.view && (
            <path
              d={getSplinePath(viewPoints)}
              fill="none"
              stroke="#3CC3DF"
              strokeWidth="2"
              filter="url(#glow-cyan)"
            />
          )}
          {visibleSeries.order && (
            <path
              d={getSplinePath(orderPoints)}
              fill="none"
              stroke="#FF928A"
              strokeWidth="2"
              filter="url(#glow-coral)"
            />
          )}

          {/* Circular Data Point Markers */}
          {data.map((_, i) => {
            const x = getX(i);
            const isHov = hoveredIdx === i;
            return (
              <g key={i}>
                {visibleSeries.value && (
                  <circle cx={x} cy={valuePoints[i][1]} r={isHov ? 5 : 3.5} fill="#1A1F26" stroke="#8979FF" strokeWidth="2" />
                )}
                {visibleSeries.view && (
                  <circle cx={x} cy={viewPoints[i][1]} r={isHov ? 5 : 3.5} fill="#1A1F26" stroke="#3CC3DF" strokeWidth="2" />
                )}
                {visibleSeries.order && (
                  <circle cx={x} cy={orderPoints[i][1]} r={isHov ? 5 : 3.5} fill="#1A1F26" stroke="#FF928A" strokeWidth="2" />
                )}

                {/* Invisible Hover Hitbox */}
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
