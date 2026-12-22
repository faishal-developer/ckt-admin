"use client";

import React, { useState } from "react";
import {
  TimeGranularity,
  SeriesVisibilityState,
  SplineDataPoint,
} from "@/types/searchAnalytics";
import { getSeriesByGranularity } from "@/data/mockSearchAnalyticsData";

interface SearchSplineChartProps {
  initialGranularity?: TimeGranularity;
}

const SERIES_CONFIG: Array<{
  key: keyof SeriesVisibilityState;
  label: string;
  color: string;
  gradId: string;
  glowId: string;
}> = [
  { key: "totalKeywords", label: "Total Keyword", color: "#3CC3DF", gradId: "grad-cyan", glowId: "glow-cyan" },
  { key: "totalHit", label: "Total Hit", color: "#8979FF", gradId: "grad-violet", glowId: "glow-violet" },
  { key: "matchSearched", label: "Match Searched", color: "#25D366", gradId: "grad-emerald", glowId: "glow-emerald" },
  { key: "notMatchedSearch", label: "Not Matched Search", color: "#FF928A", gradId: "grad-salmon", glowId: "glow-salmon" },
  { key: "uniqueUser", label: "Unique User", color: "#FBBF24", gradId: "grad-amber", glowId: "glow-amber" },
];

export const SearchSplineChart: React.FC<SearchSplineChartProps> = ({
  initialGranularity = "monthly",
}) => {
  const [granularity, setGranularity] = useState<TimeGranularity>(initialGranularity);
  const [visibility, setVisibility] = useState<SeriesVisibilityState>({
    totalKeywords: true,
    totalHit: true,
    matchSearched: true,
    notMatchedSearch: true,
    uniqueUser: true,
  });
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);

  const seriesData: SplineDataPoint[] = getSeriesByGranularity(granularity);

  const toggleSeries = (key: keyof SeriesVisibilityState) => {
    setVisibility((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const svgWidth = 980;
  const svgHeight = 420;
  const padLeft = 45;
  const padRight = 25;
  const padTop = 30;
  const padBottom = 40;
  const plotWidth = svgWidth - padLeft - padRight;
  const plotHeight = svgHeight - padTop - padBottom;
  const maxVal = 100;

  const getCoordinates = (value: number, index: number) => {
    const x = padLeft + (index * plotWidth) / (seriesData.length - 1);
    const y = padTop + plotHeight - (value / maxVal) * plotHeight;
    return { x, y };
  };

  const buildSplinePath = (key: keyof SeriesVisibilityState) => {
    const coords = seriesData.map((d, i) => getCoordinates(d[key], i));
    if (coords.length === 0) return "";

    let path = `M ${coords[0].x} ${coords[0].y}`;
    for (let i = 1; i < coords.length; i++) {
      const prev = coords[i - 1];
      const curr = coords[i];
      const dx = (curr.x - prev.x) * 0.45;
      path += ` C ${prev.x + dx} ${prev.y}, ${curr.x - dx} ${curr.y}, ${curr.x} ${curr.y}`;
    }
    return path;
  };

  const buildAreaPath = (key: keyof SeriesVisibilityState) => {
    const linePath = buildSplinePath(key);
    if (!linePath) return "";
    return `${linePath} L ${padLeft + plotWidth} ${padTop + plotHeight} L ${padLeft} ${padTop + plotHeight} Z`;
  };

  const yTicks = [100, 90, 80, 70, 60, 50, 40, 30, 20, 10];

  return (
    <div className="w-full min-h-[600px] bg-[#14141C] rounded-[10px] shadow-sm p-4 sm:p-6 flex flex-col justify-between select-none">
      {/* Chart Heading */}
      <div className="mb-3">
        <h2 className="text-[20px] font-medium text-white tracking-wide">
          Search Analytics
        </h2>
      </div>

      {/* 1. Controls Bar with Legend & Granularity */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-3 pb-3 border-b border-white/10">
        <div className="flex flex-wrap items-center gap-4 sm:gap-5 text-xs text-white/90">
          {SERIES_CONFIG.map((s) => (
            <label
              key={s.key}
              className={`inline-flex items-center gap-2 cursor-pointer select-none transition-opacity ${
                visibility[s.key] ? "opacity-100" : "opacity-55 hover:opacity-80"
              }`}
            >
              <input
                type="checkbox"
                checked={visibility[s.key]}
                onChange={() => toggleSeries(s.key)}
                className="sr-only"
              />
              <span
                className="w-3.5 h-3.5 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors"
                style={{
                  borderColor: s.color,
                  backgroundColor: visibility[s.key] ? s.color : "transparent",
                }}
              >
                {visibility[s.key] && (
                  <svg viewBox="0 0 12 12" className="w-2.5 h-2.5 text-[#14141C]" fill="none">
                    <path d="M2.5 6.2L5 8.7L9.5 3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </span>
              <span className="font-medium">{s.label}</span>
            </label>
          ))}
        </div>

        <div className="flex items-center gap-2 sm:gap-4 text-xs">
          {(["daily", "weekly", "monthly"] as TimeGranularity[]).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setGranularity(mode)}
              className={`transition-colors cursor-pointer capitalize ${
                granularity === mode
                  ? "px-3.5 py-1.5 rounded-[4px] bg-[#29292C] text-white font-medium border-b border-black shadow-xs"
                  : "text-[#898989] hover:text-white px-1.5"
              }`}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      {/* 2. Responsive Spline Canvas */}
      <div className="relative w-full flex-1 flex items-center justify-center py-2">
        <svg viewBox={`0 0 ${svgWidth} ${svgHeight}`} className="w-full h-full max-h-[460px] overflow-visible">
          <defs>
            {SERIES_CONFIG.map((s) => (
              <React.Fragment key={s.key}>
                <linearGradient id={s.gradId} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={s.color} stopOpacity="0.30" />
                  <stop offset="100%" stopColor={s.color} stopOpacity="0.05" />
                </linearGradient>
                <filter id={s.glowId} x="-20%" y="-20%" width="140%" height="140%">
                  <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor={s.color} floodOpacity="0.4" />
                </filter>
              </React.Fragment>
            ))}
          </defs>

          {/* Grid & Ticks */}
          {yTicks.map((tick) => {
            const y = padTop + plotHeight - (tick / maxVal) * plotHeight;
            return (
              <g key={tick}>
                <line x1={padLeft} y1={y} x2={padLeft + plotWidth} y2={y} stroke="rgba(217, 217, 255, 0.18)" strokeDasharray="2 2" strokeWidth="0.8" />
                <text x={padLeft - 10} y={y + 3.5} textAnchor="end" className="fill-white/70 text-[10px] font-mono">{tick}</text>
              </g>
            );
          })}

          {seriesData.map((d, i) => {
            const x = padLeft + (i * plotWidth) / (seriesData.length - 1);
            return (
              <g key={d.timeLabel}>
                <line x1={x} y1={padTop} x2={x} y2={padTop + plotHeight} stroke="rgba(217, 217, 255, 0.15)" strokeDasharray="2 2" strokeWidth="0.8" />
                <text x={x} y={padTop + plotHeight + 22} textAnchor="middle" className="fill-white/75 text-[11px] font-medium">{d.timeLabel}</text>
              </g>
            );
          })}

          {/* Spline Area Fills & Lines */}
          {SERIES_CONFIG.map((s) => (
            <React.Fragment key={s.key}>
              {visibility[s.key] && (
                <>
                  <path d={buildAreaPath(s.key)} fill={`url(#${s.gradId})`} />
                  <path d={buildSplinePath(s.key)} fill="none" stroke={s.color} strokeWidth="2" filter={`url(#${s.glowId})`} />
                </>
              )}
            </React.Fragment>
          ))}

          {/* Nodes */}
          {seriesData.map((d, i) => (
            <g key={i}>
              {SERIES_CONFIG.map((s) => {
                if (!visibility[s.key]) return null;
                const pt = getCoordinates(d[s.key], i);
                return <circle key={s.key} cx={pt.x} cy={pt.y} r="3.5" fill="#1A1F26" stroke={s.color} strokeWidth="1.5" />;
              })}
            </g>
          ))}

          {/* Guide Line */}
          {hoverIndex !== null && (
            <line
              x1={padLeft + (hoverIndex * plotWidth) / (seriesData.length - 1)}
              y1={padTop}
              x2={padLeft + (hoverIndex * plotWidth) / (seriesData.length - 1)}
              y2={padTop + plotHeight}
              stroke="#9CA3AF"
              strokeDasharray="3 3"
              strokeWidth="1.5"
            />
          )}

          {/* Hit Rects */}
          {seriesData.map((_, i) => {
            const colWidth = plotWidth / (seriesData.length - 1);
            const x = padLeft + i * colWidth - colWidth / 2;
            return (
              <rect
                key={i}
                x={Math.max(x, padLeft)}
                y={padTop}
                width={colWidth}
                height={plotHeight}
                fill="transparent"
                className="cursor-crosshair"
                onMouseEnter={() => setHoverIndex(i)}
                onMouseLeave={() => setHoverIndex(null)}
              />
            );
          })}
        </svg>

        {/* Hover Tooltip */}
        {hoverIndex !== null && seriesData[hoverIndex] && (
          <div
            className="absolute top-12 pointer-events-none bg-[#1A1F26]/95 border border-slate-200/40 rounded-[6px] px-3.5 py-2.5 text-xs text-white shadow-xl backdrop-blur-sm z-20 min-w-[160px]"
            style={{
              left: `${Math.min(Math.max(((padLeft + (hoverIndex * plotWidth) / (seriesData.length - 1)) / svgWidth) * 100, 15), 80)}%`,
              transform: "translateX(-50%)",
            }}
          >
            <div className="font-bold text-white/90 border-b border-white/10 pb-1 mb-1.5 text-center">
              {seriesData[hoverIndex].timeLabel}
            </div>
            <div className="space-y-1">
              {SERIES_CONFIG.map((s) => (
                <div key={s.key} className="flex items-center justify-between font-medium" style={{ color: s.color }}>
                  <span>{s.label}:</span>
                  <span className="font-bold">{seriesData[hoverIndex][s.key]}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
