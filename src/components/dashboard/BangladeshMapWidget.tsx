"use client";

import React, { useState } from "react";
import { DivisionOrderStat } from "@/types/dashboard";

interface BangladeshMapWidgetProps {
  divisions: DivisionOrderStat[];
  activeDivisionId: string | null;
  onHoverDivision: (id: string | null) => void;
  onSelectDivision: (id: string) => void;
}

export const BangladeshMapWidget: React.FC<BangladeshMapWidgetProps> = ({
  divisions,
  activeDivisionId,
  onHoverDivision,
  onSelectDivision,
}) => {
  const [tooltipData, setTooltipData] = useState<{
    name: string;
    orderCount: number;
    percentage: number;
    x: number;
    y: number;
  } | null>(null);

  // SVG Paths representing the 8 administrative divisions of Bangladesh
  const divisionPaths = [
    {
      id: "div-rangpur",
      name: "Rangpur Division",
      d: "M 115 50 Q 155 35 185 60 L 195 110 Q 170 145 155 165 L 115 155 Q 95 115 90 85 Z",
    },
    {
      id: "div-rajshahi",
      name: "Rajshahi Division",
      d: "M 90 170 L 155 165 Q 200 175 195 240 L 165 290 Q 115 285 80 250 L 75 200 Z",
    },
    {
      id: "div-mymensingh",
      name: "Mymensingh Division",
      d: "M 200 120 Q 255 115 310 135 L 305 210 Q 250 225 210 205 L 195 155 Z",
    },
    {
      id: "div-sylhet",
      name: "Sylhet Division",
      d: "M 315 135 Q 395 125 435 165 L 430 230 Q 380 255 330 235 L 310 185 Z",
    },
    {
      id: "div-dhaka",
      name: "Dhaka Division",
      d: "M 205 210 Q 280 215 315 235 L 310 335 Q 240 360 200 325 L 180 270 Z",
    },
    {
      id: "div-khulna",
      name: "Khulna Division",
      d: "M 85 295 Q 165 290 185 330 L 210 425 Q 165 475 120 465 L 90 380 Z",
    },
    {
      id: "div-barishal",
      name: "Barishal Division",
      d: "M 215 340 Q 285 345 290 415 L 275 480 Q 225 485 210 440 Z",
    },
    {
      id: "div-chattogram",
      name: "Chattogram Division",
      d: "M 320 245 Q 395 240 435 305 L 445 440 Q 395 530 365 565 L 340 480 Q 305 380 315 320 Z",
    },
  ];

  return (
    <div className="w-full h-[597px] rounded-[10px] border-2 border-[#46BCEC] overflow-hidden relative bg-[#F8FAFC] select-none shadow-inner">
      {/* Decorative Compass & Map Watermark */}
      <div className="absolute top-3 left-3 text-[10px] font-bold text-[#46BCEC] tracking-wider uppercase z-10 flex items-center gap-1.5 bg-white/80 px-2 py-1 rounded border border-[#E2EDF4] backdrop-blur-xs">
        <span className="w-2 h-2 rounded-full bg-[#1877F2] animate-pulse" />
        <span>Bangladesh Hub Matrix</span>
      </div>

      <div className="absolute top-3 right-3 text-[11px] font-semibold text-[#667099] z-10 bg-white/80 px-2.5 py-1 rounded-full border border-[#E2EDF4] backdrop-blur-xs">
        8 Regional Divisions
      </div>

      <div className="absolute bottom-3 left-3 text-[11px] font-bold text-[#46BCEC]/80 z-10 flex items-center gap-1">
        <span>≈ BAY OF BENGAL</span>
      </div>

      {/* Main SVG Vector Canvas */}
      <svg
        viewBox="0 0 500 597"
        className="w-full h-full object-contain"
        aria-label="Interactive Bangladesh Order Density Map"
      >
        <defs>
          {/* Subtle Grid Pattern */}
          <pattern
            id="bd-map-grid"
            width="25"
            height="25"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 25 0 L 0 0 0 25"
              fill="none"
              stroke="#E2EDF4"
              strokeWidth="0.5"
            />
          </pattern>

          {/* Pin Glow Shadow */}
          <filter id="pin-glow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow
              dx="0"
              dy="3"
              stdDeviation="3"
              floodColor="#1877F2"
              floodOpacity="0.35"
            />
          </filter>
        </defs>

        {/* Background Grid */}
        <rect width="500" height="597" fill="url(#bd-map-grid)" />

        {/* Water River Systems (Padma, Jamuna, Meghna) */}
        <path
          d="M 185 110 Q 195 210 205 270 Q 230 330 255 450"
          fill="none"
          stroke="#46BCEC"
          strokeWidth="2.5"
          strokeOpacity="0.4"
          strokeLinecap="round"
        />
        <path
          d="M 75 285 Q 160 280 205 270"
          fill="none"
          stroke="#46BCEC"
          strokeWidth="2"
          strokeOpacity="0.4"
          strokeLinecap="round"
        />
        <path
          d="M 320 230 Q 275 260 205 270"
          fill="none"
          stroke="#46BCEC"
          strokeWidth="2"
          strokeOpacity="0.4"
          strokeLinecap="round"
        />

        {/* Division Boundaries */}
        <g id="divisions-group">
          {divisionPaths.map((div) => {
            const isHovered = activeDivisionId === div.id;
            return (
              <path
                key={div.id}
                d={div.d}
                fill={isHovered ? "#D1E4FC" : "#E2EDF4"}
                stroke={isHovered ? "#1877F2" : "#94A3B8"}
                strokeWidth={isHovered ? "2" : "1"}
                strokeOpacity={isHovered ? "0.9" : "0.6"}
                className="transition-colors duration-200 cursor-pointer"
                onMouseEnter={() => onHoverDivision(div.id)}
                onMouseLeave={() => onHoverDivision(null)}
                onClick={() => onSelectDivision(div.id)}
              />
            );
          })}
        </g>

        {/* Teardrop Map Pins (23px x 30px) */}
        <g id="pins-group">
          {divisions.map((div) => {
            const isSelected = activeDivisionId === div.id;
            const x = div.pinCoordinates.x;
            const y = div.pinCoordinates.y;

            return (
              <g
                key={div.id}
                transform={`translate(${x - 11.5}, ${y - 30})`}
                className="cursor-pointer transition-transform duration-200 hover:scale-110"
                filter={isSelected ? "url(#pin-glow)" : undefined}
                onMouseEnter={() => {
                  onHoverDivision(div.id);
                  setTooltipData({
                    name: div.name,
                    orderCount: div.orderCount,
                    percentage: div.percentage,
                    x,
                    y,
                  });
                }}
                onMouseLeave={() => {
                  onHoverDivision(null);
                  setTooltipData(null);
                }}
                onClick={() => onSelectDivision(div.id)}
              >
                {/* Outer Teardrop Pin */}
                <path
                  d="M11.5 0C5.149 0 0 5.149 0 11.5c0 7.82 10.15 17.65 10.6 18.08a1.2 1.2 0 0 0 1.8 0c.45-.43 10.6-10.26 10.6-18.08C23 5.149 17.851 0 11.5 0z"
                  fill="#1877F2"
                  stroke="#FFFFFF"
                  strokeWidth="1.2"
                />

                {/* Inner 9px White/Blue Center Dot */}
                <circle cx="11.5" cy="11.5" r="4.5" fill="#FFFFFF" />
                <circle cx="11.5" cy="11.5" r="2.2" fill="#1877F2" />

                {/* Pin Name Label (Subtle pill below tip) */}
                <text
                  x="11.5"
                  y="40"
                  textAnchor="middle"
                  className={`text-[9px] font-bold ${
                    isSelected ? "fill-[#1877F2]" : "fill-[#4D4D4D]"
                  }`}
                >
                  {div.name.replace(" Division", "")} ({div.percentage}%)
                </text>
              </g>
            );
          })}
        </g>
      </svg>

      {/* Floating Interactive Tooltip */}
      {tooltipData && (
        <div
          className="absolute z-30 pointer-events-none -translate-x-1/2 -translate-y-full mb-3 bg-white/95 border border-[#1877F2] rounded-[6px] px-3 py-1.5 shadow-lg backdrop-blur-xs text-xs animate-in fade-in duration-150"
          style={{
            left: `${(tooltipData.x / 500) * 100}%`,
            top: `${(tooltipData.y / 597) * 100}%`,
          }}
        >
          <div className="font-bold text-[#1877F2] text-[13px] leading-tight">
            {tooltipData.name}
          </div>
          <div className="flex items-center gap-2 mt-0.5 text-[11px] text-[#4D4D4D]">
            <span>
              Orders:{" "}
              <strong className="text-[#1877F2]">{tooltipData.orderCount}</strong>
            </span>
            <span>•</span>
            <span>
              Share:{" "}
              <strong className="text-[#1877F2]">
                {tooltipData.percentage}%
              </strong>
            </span>
          </div>
          {/* Bottom Tooltip Arrow */}
          <div className="absolute left-1/2 -bottom-1 -translate-x-1/2 w-2 h-2 bg-white border-r border-b border-[#1877F2] rotate-45" />
        </div>
      )}
    </div>
  );
};
