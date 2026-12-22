"use client";

import React, { useState } from "react";
import { FolderPlus, ImageIcon, X } from "lucide-react";
import { MediaCenterModal } from "@/components/products/add-product/MediaCenterModal";
import { ProjectAppearanceConfig } from "./types";

type MediaFieldKey =
  | "whiteLogoUrl"
  | "blackLogoUrl"
  | "faviconUrl"
  | "invoiceLogoUrl"
  | "qrCodeUrl";

interface AppearanceMediaCardProps {
  config: ProjectAppearanceConfig;
  onChange: (key: MediaFieldKey, value: string | null) => void;
}

const MEDIA_ROWS: Array<{ key: MediaFieldKey; label: string; hint: string }> = [
  { key: "whiteLogoUrl", label: "White Logo :", hint: "Dark headers & hero overlays (PNG/SVG/WebP)" },
  { key: "blackLogoUrl", label: "Black Logo :", hint: "Light headers & white builder backgrounds" },
  { key: "faviconUrl", label: "Favicon :", hint: "Browser tab icon (32x32 / 64x64 ICO/PNG)" },
  { key: "invoiceLogoUrl", label: "Invoice Logo :", hint: "Embedded on printable Build Quote PDFs" },
  { key: "qrCodeUrl", label: "QR Code :", hint: "Rendered on printed/shared build sheets" },
];

export const AppearanceMediaCard: React.FC<AppearanceMediaCardProps> = ({
  config,
  onChange,
}) => {
  const [activeField, setActiveField] = useState<MediaFieldKey | null>(null);

  return (
    <div className="bg-[#F9FAFB] border border-slate-200 rounded-[10px] p-5 flex flex-col gap-3.5">
      {MEDIA_ROWS.map((row) => {
        const previewUrl = config[row.key];
        return (
          <div
            key={row.key}
            className="flex flex-wrap items-center justify-between gap-3 py-1 border-b border-[#E2E8F0] last:border-b-0"
          >
            <div className="min-w-[170px]">
              <p className="text-sm font-semibold text-[#4D4D4D]">{row.label}</p>
              <p className="text-[11px] text-[#9CA3AF]">{row.hint}</p>
            </div>

            <div className="flex items-center gap-4">
              {/* 49x49 Thumbnail Preview */}
              <div className="w-[49px] h-[49px] rounded-[5px] bg-[#F2F2F2] border border-slate-300 overflow-hidden flex items-center justify-center relative group shrink-0">
                {previewUrl ? (
                  <>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={previewUrl}
                      alt={row.label}
                      className="w-full h-full object-contain"
                    />
                    <button
                      type="button"
                      onClick={() => onChange(row.key, null)}
                      className="absolute inset-0 bg-black/50 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                      title="Remove asset"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </>
                ) : (
                  <ImageIcon className="w-5 h-5 text-[#9CA3AF]" />
                )}
              </div>

              {/* 100x30 Browse Button */}
              <button
                type="button"
                onClick={() => setActiveField(row.key)}
                className="w-[100px] h-[30px] rounded-[5px] bg-[#F2F2F2] hover:bg-[#E2EDF4] border border-slate-200 text-xs font-semibold text-[#4D4D4D] flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <FolderPlus className="w-3.5 h-3.5 text-[#1877F2]" />
                <span>Browse</span>
              </button>
            </div>
          </div>
        );
      })}

      <MediaCenterModal
        isOpen={activeField !== null}
        onClose={() => setActiveField(null)}
        filterType="image"
        onSelectMedia={(asset) => {
          if (activeField) {
            onChange(activeField, asset.url);
            setActiveField(null);
          }
        }}
      />
    </div>
  );
};
