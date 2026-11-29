import React from "react";

export interface MapTooltipData {
  name: string;
  parentName?: string;
  orderCount: number;
  percentage: number;
  x: number;
  y: number;
}

interface MapTooltipProps {
  data: MapTooltipData;
}

export const MapTooltip: React.FC<MapTooltipProps> = ({ data }) => {
  return (
    <div
      className="absolute z-30 pointer-events-none bg-white border border-[#E2EDF4] rounded-[6px] shadow-[0_4px_12px_rgba(0,0,0,0.1)] px-3 py-2 min-w-[165px] transition-all duration-150"
      style={{
        left: `${Math.min(Math.max((data.x / 504) * 100, 20), 80)}%`,
        top: `${Math.min(Math.max((data.y / 601) * 100, 16), 85)}%`,
        transform: `translate(${
          data.x > 320 ? "-100%" : data.x < 150 ? "0%" : "-50%"
        }, ${data.y < 120 ? "15px" : "-115%"})`,
      }}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-bold text-[#4D4D4D] leading-tight">
          {data.name}
        </span>
        {data.parentName && (
          <span className="text-[10px] text-[#667099]">
            {data.parentName}
          </span>
        )}
      </div>

      <div className="flex items-center justify-between gap-3 mt-1.5 text-xs font-bold">
        <span className="text-[#1877F2]">
          Orders: {data.orderCount}
        </span>
        <span className="text-[#28A8E7]">{data.percentage}%</span>
      </div>

      {/* Mini Progress Bar */}
      <div className="h-[5px] w-full bg-[#F2F2F2] rounded-full overflow-hidden mt-1.5">
        <div
          className="h-full bg-[#1877F2] rounded-full transition-all duration-300"
          style={{
            width: `${Math.min(data.percentage * 2, 100)}%`,
          }}
        />
      </div>
    </div>
  );
};
