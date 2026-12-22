"use client";

import React, { useState, useMemo } from "react";
import {
  ChartTimeframe,
  ProductViewSplinePoint,
  SeriesVisibilityState,
  SeriesConfigItem,
} from "@/types/productViewAnalytics";
import {
  MOCK_MONTHLY_VIEW_SERIES,
  MOCK_WEEKLY_VIEW_SERIES,
  MOCK_DAILY_VIEW_SERIES,
} from "@/data/mockProductViewAnalyticsData";

const SERIES_CONFIG: SeriesConfigItem[] = [
  { key: "totalView", label: "Total View", stroke: "#8979FF", gradientId: "viewGrad", filterId: "glow1" },
  { key: "uniqueVisitor", label: "Unique Visitor", stroke: "#FF928A", gradientId: "visitorGrad", filterId: "glow2" },
  { key: "fullViewCount", label: "Full View Count", stroke: "#3CC3DF", gradientId: "fullViewGrad", filterId: "glow3" },
];

const TIMEFRAMES: ChartTimeframe[] = ["Daily", "Weekly", "Monthly"];

// Monotone / Catmull-Rom cubic Bezier path generator
function buildSmoothSplinePath(points: Array<{ x: number; y: number }>): string {
  if (points.length < 2) return points[0] ? `M ${points[0].x} ${points[0].y}` : "";
  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[Math.max(0, i - 1)];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[Math.min(points.length - 1, i + 2)];
    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
  }
  return d;
}

export const ProductViewSplineChart: React.FC = () => {
  const [timeframe, setTimeframe] = useState<ChartTimeframe>("Monthly");
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [visibleSeries, setVisibleSeries] = useState<SeriesVisibilityState>({
    totalView: true,
    uniqueVisitor: true,
    fullViewCount: true,
  });

  const rawData: ProductViewSplinePoint[] = useMemo(() => {
    switch (timeframe) {
      case "Daily": return MOCK_DAILY_VIEW_SERIES;
      case "Weekly": return MOCK_WEEKLY_VIEW_SERIES;
      default: return MOCK_MONTHLY_VIEW_SERIES;
    }
  }, [timeframe]);

  const svgWidth = 1000;
  const svgHeight = 460;
  const padL = 55;
  const padR = 35;
  const padT = 30;
  const plotW = svgWidth - padL - padR;
  const plotH = svgHeight - padT - 45;
  const bottomY = padT + plotH;

  const coords = useMemo(() => {
    const n = rawData.length;
    const stepX = n > 1 ? plotW / (n - 1) : plotW;
    const mapPts = (k: keyof ProductViewSplinePoint) =>
      rawData.map((d, i) => ({
        x: padL + i * stepX,
        y: bottomY - (Math.max(0, Math.min(100, Number(d[k]) || 0)) / 100) * plotH,
      }));
    return {
      totalView: mapPts("totalView"),
      uniqueVisitor: mapPts("uniqueVisitor"),
      fullViewCount: mapPts("fullViewCount"),
    };
  }, [rawData, plotW, plotH, bottomY]);

  const paths = useMemo(() => {
    const res: Record<string, { stroke: string; area: string }> = {};
    SERIES_CONFIG.forEach((s) => {
      const pts = coords[s.key];
      const stroke = buildSmoothSplinePath(pts);
      const firstX = pts[0]?.x ?? padL;
      const lastX = pts[pts.length - 1]?.x ?? svgWidth - padR;
      res[s.key] = { stroke, area: `${stroke} L ${lastX} ${bottomY} L ${firstX} ${bottomY} Z` };
    });
    return res;
  }, [coords, bottomY]);

  const hoveredData = hoveredIndex !== null ? rawData[hoveredIndex] : null;

  return (
    <div className="w-full min-h-[600px] rounded-[10px] bg-[#14141C] shadow-[0_1px_2px_rgba(0,0,0,0.25)] px-4 sm:px-6 pt-7 pb-6 select-none relative">
      {/* Chart Heading */}
      <div className="mb-3 px-1">
        <h2 className="text-[20px] font-medium text-white tracking-wide">
          Product View & Sales Analytics
        </h2>
      </div>

      {/* Top Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-4 border-b border-white/10 px-1">
        {/* Legend Series Toggles */}
        <div className="flex flex-wrap items-center gap-4 sm:gap-5">
          {SERIES_CONFIG.map((s) => {
            const isVis = visibleSeries[s.key];
            return (
              <label
                key={s.key}
                className={`inline-flex items-center gap-2 text-xs select-none transition-opacity cursor-pointer ${
                  isVis ? "opacity-100" : "opacity-55 hover:opacity-80"
                }`}
              >
                <input
                  type="checkbox"
                  checked={isVis}
                  onChange={() => setVisibleSeries((p) => ({ ...p, [s.key]: !p[s.key] }))}
                  className="sr-only"
                />
                <span
                  className="w-3.5 h-3.5 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors"
                  style={{
                    borderColor: s.stroke,
                    backgroundColor: isVis ? s.stroke : "transparent",
                  }}
                >
                  {isVis && (
                    <svg viewBox="0 0 12 12" className="w-2.5 h-2.5 text-[#14141C]" fill="none">
                      <path d="M2.5 6.2L5 8.7L9.5 3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </span>
                <span className="text-white/90 font-medium">{s.label}</span>
              </label>
            );
          })}
        </div>

        {/* Timeframe Switcher */}
        <div className="flex items-center gap-1 sm:gap-2 bg-[#1A1F26]/60 p-1 rounded-[6px]">
          {TIMEFRAMES.map((tf) => (
            <button
              key={tf}
              type="button"
              onClick={() => { setTimeframe(tf); setHoveredIndex(null); }}
              className={`text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                timeframe === tf
                  ? "px-4 sm:px-5 py-1.5 rounded-[4px] bg-[#29292C] text-white font-semibold shadow-inner"
                  : "px-2 py-1.5 text-[#898989] hover:text-white"
              }`}
            >
              {tf}
            </button>
          ))}
        </div>
      </div>

      {/* SVG Canvas */}
      <div className="w-full relative overflow-hidden">
        <svg viewBox={`0 0 ${svgWidth} ${svgHeight}`} className="w-full h-auto overflow-visible">
          <defs>
            {SERIES_CONFIG.map((s) => (
              <React.Fragment key={s.key}>
                <linearGradient id={s.gradientId} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={s.stroke} stopOpacity="0.30" />
                  <stop offset="100%" stopColor={s.stroke} stopOpacity="0.05" />
                </linearGradient>
                <filter id={s.filterId} x="-20%" y="-20%" width="140%" height="140%">
                  <feDropShadow dx="0" dy="3" stdDeviation="1.5" floodColor={s.stroke} floodOpacity="0.4" />
                  <feDropShadow dx="0" dy="6" stdDeviation="4.5" floodColor={s.stroke} floodOpacity="0.4" />
                  <feDropShadow dx="0" dy="9" stdDeviation="9" floodColor={s.stroke} floodOpacity="0.4" />
                </filter>
              </React.Fragment>
            ))}
          </defs>

          {/* Horizontal Dashed Gridlines & Y-Axis Labels */}
          {[0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100].map((t) => {
            const y = bottomY - (t / 100) * plotH;
            return (
              <g key={`y-${t}`}>
                <line x1={padL} y1={y} x2={svgWidth - padR} y2={y} stroke="rgba(217, 217, 255, 0.25)" strokeDasharray="2 2" />
                <text x={padL - 10} y={y + 4} textAnchor="end" className="text-[11px] fill-white/80 font-mono">{t}</text>
              </g>
            );
          })}

          {/* Vertical Dashed Gridlines & X-Axis Labels */}
          {rawData.map((d, i) => {
            const stepX = rawData.length > 1 ? plotW / (rawData.length - 1) : plotW;
            const x = padL + i * stepX;
            return (
              <g key={`x-${d.label}-${i}`}>
                <line x1={x} y1={padT} x2={x} y2={bottomY} stroke="rgba(217, 217, 255, 0.25)" strokeDasharray="2 2" />
                <text x={x} y={bottomY + 24} textAnchor="middle" className="text-[11px] fill-white/80 font-medium">{d.label}</text>
              </g>
            );
          })}

          {/* Area Fills, Spline Strokes & Hollow Nodes */}
          {SERIES_CONFIG.map((s) => visibleSeries[s.key] && (
            <path key={`area-${s.key}`} d={paths[s.key]?.area} fill={`url(#${s.gradientId})`} />
          ))}
          {SERIES_CONFIG.map((s) => visibleSeries[s.key] && (
            <path key={`stroke-${s.key}`} d={paths[s.key]?.stroke} fill="none" stroke={s.stroke} strokeWidth={2} filter={`url(#${s.filterId})`} />
          ))}
          {SERIES_CONFIG.map((s) => visibleSeries[s.key] && (
            <g key={`nodes-${s.key}`}>
              {coords[s.key].map((pt, idx) => (
                <circle
                  key={`pt-${s.key}-${idx}`}
                  cx={pt.x}
                  cy={pt.y}
                  r={hoveredIndex === idx ? 5.5 : 3.5}
                  fill="#1A1F26"
                  stroke={s.stroke}
                  strokeWidth={1.5}
                  className="transition-all duration-150"
                />
              ))}
            </g>
          ))}

          {/* Crosshair guide line */}
          {hoveredIndex !== null && (
            <line
              x1={coords.totalView[hoveredIndex]?.x}
              y1={padT}
              x2={coords.totalView[hoveredIndex]?.x}
              y2={bottomY}
              stroke="rgba(255, 255, 255, 0.45)"
              strokeDasharray="3 3"
              strokeWidth={1}
            />
          )}

          {/* Invisible hover capture rects */}
          {rawData.map((_, i) => {
            const stepX = rawData.length > 1 ? plotW / (rawData.length - 1) : plotW;
            return (
              <rect
                key={`hit-${i}`}
                x={padL + i * stepX - stepX / 2}
                y={padT}
                width={stepX}
                height={plotH}
                fill="transparent"
                className="cursor-pointer"
                onMouseEnter={() => setHoveredIndex(i)}
                onMouseLeave={() => setHoveredIndex(null)}
              />
            );
          })}
        </svg>

        {/* Floating Tooltip */}
        {hoveredData && hoveredIndex !== null && (
          <div
            className="absolute z-20 pointer-events-none transform -translate-x-1/2 bg-[#1A1F26]/95 backdrop-blur-md border border-white/15 rounded-lg px-3.5 py-2.5 shadow-xl text-xs text-white"
            style={{
              left: `${(coords.totalView[hoveredIndex].x / svgWidth) * 100}%`,
              top: "10%",
            }}
          >
            <div className="font-bold text-white/90 border-b border-white/10 pb-1 mb-1.5 flex items-center justify-between gap-4">
              <span>{hoveredData.label} ({timeframe})</span>
            </div>
            <div className="space-y-1">
              {visibleSeries.totalView && (
                <div className="flex items-center justify-between gap-3 text-[#8979FF]">
                  <span>Total View:</span>
                  <span className="font-bold text-white">{hoveredData.totalView.toLocaleString()}</span>
                </div>
              )}
              {visibleSeries.uniqueVisitor && (
                <div className="flex items-center justify-between gap-3 text-[#FF928A]">
                  <span>Unique Visitor:</span>
                  <span className="font-bold text-white">{hoveredData.uniqueVisitor.toLocaleString()}</span>
                </div>
              )}
              {visibleSeries.fullViewCount && (
                <div className="flex items-center justify-between gap-3 text-[#3CC3DF]">
                  <span>Full View Count:</span>
                  <span className="font-bold text-white">{hoveredData.fullViewCount.toLocaleString()}</span>
                </div>
              )}
              {hoveredData.totalView > 0 && (
                <div className="pt-1 mt-1 border-t border-white/10 flex items-center justify-between gap-3 text-[11px] text-[#25D366]">
                  <span>Full View Rate:</span>
                  <span className="font-bold">
                    {((hoveredData.fullViewCount / hoveredData.totalView) * 100).toFixed(1)}%
                  </span>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
