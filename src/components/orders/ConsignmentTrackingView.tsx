"use client";

import React, { useState } from "react";
import { Search, CheckCircle2, Clock } from "lucide-react";
import { ConsignmentTrackingInfo } from "./types";
import { SAMPLE_TRACKING_DATA } from "./sampleRecords";

export function ConsignmentTrackingView() {
  const [trackingInput, setTrackingInput] = useState("STE-98213-BD");
  const [activeTracking, setActiveTracking] = useState<ConsignmentTrackingInfo | null>(
    SAMPLE_TRACKING_DATA["STE-98213-BD"] || null
  );

  const handleTrackSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const query = trackingInput.trim();
    const result = SAMPLE_TRACKING_DATA[query] || {
      trackingId: query || "N/A",
      courierName: "General Courier Express",
      status: "In Transit",
      destination: "Dhaka Central Hub",
      updates: [
        {
          title: "Package Picked Up",
          description: "Consignment handed over to courier hub.",
          time: "Today, 10:00 AM",
          completed: true,
        },
        {
          title: "In Transit",
          description: "Sorting in regional fulfillment center.",
          time: "Today, 02:30 PM",
          completed: true,
        },
        {
          title: "Out for Delivery",
          description: "Expected delivery within 24 hours.",
          time: "Pending",
          completed: false,
        },
      ],
    };
    setActiveTracking(result);
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleTrackSearch} className="flex gap-2">
        <input
          type="text"
          value={trackingInput}
          onChange={(e) => setTrackingInput(e.target.value)}
          placeholder="Enter Tracking ID (e.g. STE-98213-BD)"
          className="flex-1 h-10 px-3.5 rounded-lg border border-[#CBD5E1] text-xs font-medium text-[#0C3B79] focus:outline-none focus:border-[#1877F2]"
        />
        <button
          type="submit"
          className="px-4 h-10 rounded-lg bg-[#1877F2] text-white text-xs font-bold hover:bg-[#1664D9] flex items-center gap-1.5 transition-colors"
        >
          <Search className="w-4 h-4" /> Track
        </button>
      </form>

      {activeTracking && (
        <div className="border border-[#E2E8F0] rounded-xl p-5 bg-[#F8FAFC] space-y-5">
          <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
            <div>
              <span className="text-[10px] uppercase font-bold text-[#64748B] block">Courier Partner</span>
              <span className="text-sm font-bold text-[#0C3B79]">{activeTracking.courierName}</span>
            </div>
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#E8FFEA] text-[#22B573]">
              {activeTracking.status}
            </span>
          </div>

          <div className="space-y-4">
            {activeTracking.updates.map((step, idx) => (
              <div key={idx} className="flex items-start gap-3">
                <div className="mt-0.5">
                  {step.completed ? (
                    <CheckCircle2 className="w-4 h-4 text-[#22B573]" />
                  ) : (
                    <Clock className="w-4 h-4 text-[#94A3B8]" />
                  )}
                </div>
                <div className="flex-1">
                  <p className={`text-xs font-bold ${step.completed ? "text-[#0C3B79]" : "text-[#64748B]"}`}>
                    {step.title}
                  </p>
                  <p className="text-[11px] text-[#64748B]">{step.description}</p>
                  <span className="text-[10px] text-[#94A3B8] font-medium">{step.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
