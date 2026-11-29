"use client";

import React from "react";
import { Check, X } from "lucide-react";
import { VerificationStatus } from "./types";

interface VerificationToggleSwitchProps {
  status: VerificationStatus;
  onChange: (newStatus: VerificationStatus) => void;
}

export const VerificationToggleSwitch: React.FC<VerificationToggleSwitchProps> = ({
  status,
  onChange,
}) => {
  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const width = rect.width;

    if (clickX < width * 0.4) {
      // Left clicked -> False
      if (status === "verified") {
        if (!confirm("This transaction was previously Verified. Mark as False/Rejected?")) {
          return;
        }
      }
      onChange("false");
    } else if (clickX > width * 0.6) {
      // Right clicked -> Verified
      onChange("verified");
    } else {
      // Center clicked -> Cycle status
      if (status === "unverified") {
        onChange("verified");
      } else if (status === "verified") {
        if (confirm("Reset transaction to Unverified?")) {
          onChange("unverified");
        }
      } else {
        onChange("unverified");
      }
    }
  };

  return (
    <div
      onClick={handleClick}
      className="w-[84px] h-[30px] rounded-[15px] bg-[#FFFFFF] border-[0.5px] border-[#4D4D4D] relative overflow-hidden flex items-center justify-between px-1 select-none cursor-pointer transition-colors shadow-2xs group"
      title={`Current: ${status.toUpperCase()} (Click left for False, right for Verified, center for Unverified)`}
    >
      {/* State: False (Knob left, label right) */}
      {status === "false" && (
        <>
          <div className="w-[22px] h-[22px] rounded-full bg-[#FF3300] text-white flex items-center justify-center shadow-xs shrink-0 z-10 animate-in fade-in zoom-in-75 duration-100">
            <X className="w-3.5 h-3.5 stroke-[3]" />
          </div>
          <span className="text-[10px] font-bold text-[#FF3300] pr-1 truncate">
            False
          </span>
        </>
      )}

      {/* State: Unverified (Knob center) */}
      {status === "unverified" && (
        <>
          <span className="text-[9px] text-[#9CA3AF] pl-1 font-medium pointer-events-none group-hover:text-[#FF3300]">
            F
          </span>
          <div className="w-[22px] h-[22px] rounded-full bg-[#E2E8F0] border border-[#CBD5E1] shadow-inner shrink-0 z-10 transition-transform duration-150" />
          <span className="text-[9px] text-[#9CA3AF] pr-1 font-medium pointer-events-none group-hover:text-[#25D366]">
            V
          </span>
        </>
      )}

      {/* State: Verified (Label left, knob right) */}
      {status === "verified" && (
        <>
          <span className="text-[10px] font-bold text-[#25D366] pl-1 truncate">
            Verified
          </span>
          <div className="w-[22px] h-[22px] rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-xs shrink-0 z-10 animate-in fade-in zoom-in-75 duration-100">
            <Check className="w-3.5 h-3.5 stroke-[3]" />
          </div>
        </>
      )}
    </div>
  );
};
