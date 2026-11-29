"use client";

import React from "react";
import { MapPin, ExternalLink, Navigation } from "lucide-react";

interface DeliveryLocationMapCardProps {
  location: string;
  queryParam: string;
  recipientName?: string;
  recipientPhone?: string;
}

export const DeliveryLocationMapCard: React.FC<DeliveryLocationMapCardProps> = ({
  location,
  queryParam,
  recipientName,
  recipientPhone,
}) => {
  const googleMapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    queryParam || location
  )}`;

  return (
    <div className="bg-[#FFFFFF] rounded-[5px] border border-[#E2E8F0] p-4 shadow-xs">
      <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#E2E8F0]">
        <div className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-[#FF3300]" />
          <h3 className="text-sm font-bold text-[#000000]">Delivery Location</h3>
        </div>
        <span className="text-[11px] text-[#1877F2] font-semibold bg-[#DBE5FF] px-2 py-0.5 rounded-full">
          Gazipur Hub
        </span>
      </div>

      {/* Recipient summary if available */}
      {(recipientName || recipientPhone) && (
        <div className="mb-3 p-2.5 rounded-[5px] bg-[#F1F4F7] text-xs space-y-1">
          {recipientName && (
            <p className="font-semibold text-[#000000]">
              Recipient: <span className="font-normal text-[#4D4D4D]">{recipientName}</span>
            </p>
          )}
          {recipientPhone && (
            <p className="font-semibold text-[#000000]">
              Phone: <span className="font-normal text-[#1877F2]">{recipientPhone}</span>
            </p>
          )}
          <p className="font-semibold text-[#000000]">
            Address: <span className="font-normal text-[#4D4D4D]">{location}</span>
          </p>
        </div>
      )}

      {/* Stylized Map Canvas Container */}
      <div className="relative w-full h-36 rounded-[5px] overflow-hidden border border-[#CBD5E1] bg-[#E2E8F0] flex items-center justify-center group">
        {/* Decorative Grid Lines to simulate map terrain */}
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage: `radial-gradient(#94A3B8 1px, transparent 1px), radial-gradient(#94A3B8 1px, #E2E8F0 1px)`,
            backgroundSize: "20px 20px",
            backgroundPosition: "0 0, 10px 10px",
          }}
        />

        {/* River / Road graphical simulation */}
        <div className="absolute inset-x-0 h-4 bg-[#BFDBFE]/60 rotate-12 -translate-y-2 pointer-events-none" />
        <div className="absolute inset-y-0 w-3 bg-[#CBD5E1] -rotate-45 translate-x-12 pointer-events-none" />

        {/* Central Pin Marker */}
        <div className="relative z-10 flex flex-col items-center animate-bounce">
          <div className="bg-[#FF3300] text-white p-1.5 rounded-full shadow-md">
            <MapPin className="w-5 h-5 fill-current" />
          </div>
          <div className="w-2.5 h-1 bg-black/30 rounded-full blur-[1px] mt-0.5" />
        </div>

        {/* Location Overlay Pill */}
        <div className="absolute bottom-2 left-2 right-2 bg-white/90 backdrop-blur-xs py-1 px-2.5 rounded-[4px] border border-[#CBD5E1] shadow-xs flex items-center justify-between">
          <div className="flex items-center gap-1.5 truncate">
            <Navigation className="w-3 h-3 text-[#1877F2] shrink-0" />
            <span className="text-[11px] font-semibold text-[#000000] truncate">
              {location}
            </span>
          </div>
          <span className="text-[9px] text-[#25D366] font-bold shrink-0 uppercase tracking-wider">
            Verified
          </span>
        </div>
      </div>

      {/* External Map Action */}
      <a
        href={googleMapUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3.5 w-full flex items-center justify-center gap-2 py-2 px-3 rounded-[5px] bg-[#1877F2] hover:bg-[#1565C0] text-white text-xs font-semibold shadow-xs transition-colors"
      >
        <span>View on Google Map</span>
        <ExternalLink className="w-3.5 h-3.5" />
      </a>
    </div>
  );
};
