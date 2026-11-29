"use client";

import React from "react";
import { SparklinePoint } from "@/types/dashboard";

interface MiniSparklineProps {
  data: SparklinePoint[];
  strokeColor: string;
  theme: "blue" | "white";
}

export const MiniSparkline: React.FC<MiniSparklineProps> = ({
  data,
  strokeColor,
  theme,
}) => {
  const textColor = theme === "blue" ? "text-[#F1F4F7]" : "text-[#4D4D4D]";
  const fillGradientId = `sparkline-grad-${theme}-${strokeColor.replace("#", "")}`;

  // SVG coordinate bounds: width 150, height 40
  const points = data
    .map((d, i) => {
      const x = 10 + (i * 130) / (data.length - 1);
      const y = 35 - (d.value / 100) * 30;
      return `${x},${y}`;
    })
    .join(" ");

  const areaPoints = `10,38 ${points} 140,38`;

  return (
    <div className="w-[185px] flex flex-col justify-between select-none">
      <div className="flex items-center">
        {/* Y-axis Ticks */}
        <div
          className={`flex flex-col justify-between h-[36px] text-[8.5px] font-medium ${textColor} leading-none pr-1`}
        >
          <span>100</span>
          <span>50</span>
          <span>25</span>
        </div>

        {/* SVG Sparkline Canvas */}
        <div className="flex-1 h-[40px]">
          <svg
            viewBox="0 0 150 42"
            className="w-full h-full overflow-visible"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id={fillGradientId} x1="0" y1="0" x2="0" y2="1">
                <stop
                  offset="0%"
                  stopColor={strokeColor}
                  stopOpacity={theme === "blue" ? 0.35 : 0.25}
                />
                <stop offset="100%" stopColor={strokeColor} stopOpacity={0} />
              </linearGradient>
            </defs>

            {/* Area Fill */}
            <polygon points={areaPoints} fill={`url(#${fillGradientId})`} />

            {/* Sparkline Line */}
            <polyline
              fill="none"
              stroke={strokeColor}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              points={points}
            />

            {/* Small Sparkline Dots */}
            {data.map((d, i) => {
              const cx = 10 + (i * 130) / (data.length - 1);
              const cy = 35 - (d.value / 100) * 30;
              return (
                <circle
                  key={d.time + i}
                  cx={cx}
                  cy={cy}
                  r="2"
                  fill={strokeColor}
                />
              );
            })}
          </svg>
        </div>
      </div>

      {/* X-axis Ticks */}
      <div
        className={`flex justify-between pl-4 text-[8.5px] font-medium ${textColor} leading-none mt-1`}
      >
        {data.map((d, i) => (
          <span key={i}>{d.time}</span>
        ))}
      </div>
    </div>
  );
};
