import React from "react";
import { RegionMetricInfo } from "@/utils/bangladeshMapUtils";

interface MapTeardropPinProps {
  pin: RegionMetricInfo;
  isHovered: boolean;
  isSelected: boolean;
  onHover: (id: string | null) => void;
  onSelect: (id: string) => void;
  onShowTooltip: (pin: RegionMetricInfo) => void;
  onHideTooltip: () => void;
}

export const MapTeardropPin: React.FC<MapTeardropPinProps> = ({
  pin,
  isHovered,
  isSelected,
  onHover,
  onSelect,
  onShowTooltip,
  onHideTooltip,
}) => {
  const scale = isHovered ? 1.22 : 1.0;

  return (
    <g
      transform={`translate(${pin.centroid[0]}, ${pin.centroid[1]})`}
      className="cursor-pointer transition-transform duration-200"
      onMouseEnter={() => {
        onHover(pin.id);
        onShowTooltip(pin);
      }}
      onMouseLeave={() => {
        onHover(null);
        onHideTooltip();
      }}
      onClick={() => {
        if (pin.isDivision) {
          onSelect(isSelected ? "" : pin.id);
        }
      }}
    >
      {/* Outer Pulsing Halo when active/hovered */}
      {isHovered && (
        <circle
          cx="0"
          cy="-18"
          r="16"
          fill="#1877F2"
          opacity="0.25"
          className="animate-ping"
        />
      )}

      {/* Teardrop Pin body anchored at bottom tip (0, 0) */}
      <g transform={`scale(${scale}) translate(-11.5, -30)`}>
        <path
          d="M11.5 0C5.149 0 0 5.149 0 11.5c0 7.82 10.15 17.65 10.6 18.08a1.2 1.2 0 0 0 1.8 0c.45-.43 10.6-10.26 10.6-18.08C23 5.149 17.851 0 11.5 0z"
          fill={isHovered ? "#1260C4" : "#1877F2"}
          stroke="#FFFFFF"
          strokeWidth="1.25"
        />
        {/* Inner 8.4px White Center Circle */}
        <circle cx="11.5" cy="11.5" r="4.2" fill="#FFFFFF" />
      </g>
    </g>
  );
};
