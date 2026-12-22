"use client";

import React from "react";
import { Cpu } from "lucide-react";
import {
  APPEARANCE_PRESET_PALETTES,
  BENGALI_FONT_OPTIONS,
  LATIN_FONT_OPTIONS,
} from "./appearancePresets";
import { ProjectAppearanceConfig } from "./types";

interface AppearanceColorsCardProps {
  config: ProjectAppearanceConfig;
  onChange: <K extends keyof ProjectAppearanceConfig>(
    key: K,
    val: ProjectAppearanceConfig[K]
  ) => void;
  onApplyPreset: (presetKey: string) => void;
}

export const AppearanceColorsCard: React.FC<AppearanceColorsCardProps> = ({
  config,
  onChange,
  onApplyPreset,
}) => {
  return (
    <div className="bg-[#F9FAFB] border border-slate-200 rounded-[10px] p-5 flex flex-col gap-5">
      {/* Row 1: Primary Color & Preset Swatch Selector */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-[#4D4D4D]">
            Main / Primary Color <span className="text-[#F15A24]">★</span>
          </label>
          <div className="h-[49px] bg-white border border-slate-200 rounded-[5px] px-3 flex items-center gap-3">
            <input
              type="color"
              value={config.primaryColor}
              onChange={(e) => onChange("primaryColor", e.target.value)}
              className="w-8 h-8 rounded border border-[#E2E8F0] cursor-pointer shrink-0"
            />
            <input
              type="text"
              value={config.primaryColor}
              onChange={(e) => onChange("primaryColor", e.target.value)}
              className="flex-1 text-sm font-mono text-[#4D4D4D] focus:outline-none"
            />
          </div>
          <span className="text-[11px] text-[#9CA3AF]">Hex Code or Select</span>
        </div>

        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-semibold text-[#4D4D4D]">
            Select Color <span className="text-[#F15A24]">★</span>
          </label>
          <select
            value={config.presetPaletteKey ?? ""}
            onChange={(e) => onApplyPreset(e.target.value)}
            className="h-[49px] bg-white border border-slate-200 rounded-[5px] px-3 text-sm font-medium text-[#4D4D4D] focus:outline-none focus:border-[#1877F2]"
          >
            <option value="">Custom Palette</option>
            {APPEARANCE_PRESET_PALETTES.map((p) => (
              <option key={p.key} value={p.key}>
                {p.label}
              </option>
            ))}
          </select>
          <span className="text-[11px] text-[#9CA3AF]">
            Select a preset theme palette or customize hex codes
          </span>
        </div>
      </div>

      {/* Row 2: Background & Surface Colors */}
      <div className="flex flex-col gap-2">
        <label className="text-sm font-semibold text-[#4D4D4D]">
          Background Color <span className="text-[#FF3300]">*</span>
        </label>
        <div className="h-[49px] bg-white border border-slate-200 rounded-[5px] px-3 flex items-center gap-3">
          <input
            type="color"
            value={config.backgroundColor}
            onChange={(e) => onChange("backgroundColor", e.target.value)}
            className="w-8 h-8 rounded border border-[#E2E8F0] cursor-pointer shrink-0"
          />
          <input
            type="text"
            value={config.backgroundColor}
            onChange={(e) => onChange("backgroundColor", e.target.value)}
            className="flex-1 text-sm font-mono text-[#4D4D4D] focus:outline-none"
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
          {[
            { label: "Card Surface", key: "surfaceColor" as const },
            { label: "Secondary / Accent", key: "accentColor" as const },
            { label: "Primary Text", key: "textColor" as const },
          ].map((token) => (
            <div
              key={token.key}
              className="h-[40px] bg-white border border-[#E2E8F0] rounded-[5px] px-2.5 flex items-center justify-between gap-2"
            >
              <span className="text-[11px] font-semibold text-[#4D4D4D]">{token.label}</span>
              <div className="flex items-center gap-1.5">
                <input
                  type="color"
                  value={config[token.key]}
                  onChange={(e) => onChange(token.key, e.target.value)}
                  className="w-6 h-6 rounded border border-[#E2E8F0] cursor-pointer"
                />
                <span className="text-[11px] font-mono text-[#9CA3AF]">
                  {config[token.key]}
                </span>
              </div>
            </div>
          ))}
        </div>
        <span className="text-[11px] text-[#9CA3AF]">
          Set Page Background &amp; Secondary Accent Colors
        </span>
      </div>

      {/* Row 3: Typography Controls */}
      <div className="flex flex-col gap-1.5">
        <label className="text-sm font-semibold text-[#4D4D4D]">
          Font Style (family, size, weights)
        </label>
        <div className="grid grid-cols-1 md:grid-cols-[1fr_105px_105px] gap-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <select
              value={config.fontFamily}
              onChange={(e) => onChange("fontFamily", e.target.value)}
              className="h-[49px] bg-white border border-slate-200 rounded-[5px] px-3 text-sm text-[#4D4D4D] focus:outline-none focus:border-[#1877F2]"
            >
              {LATIN_FONT_OPTIONS.map((f) => (
                <option key={f} value={f}>
                  {f} (Latin)
                </option>
              ))}
            </select>
            <select
              value={config.secondaryFontFamily}
              onChange={(e) => onChange("secondaryFontFamily", e.target.value)}
              className="h-[49px] bg-white border border-slate-200 rounded-[5px] px-3 text-sm text-[#4D4D4D] focus:outline-none focus:border-[#1877F2]"
            >
              {BENGALI_FONT_OPTIONS.map((f) => (
                <option key={f} value={f}>
                  {f} (বাংলা)
                </option>
              ))}
            </select>
          </div>

          <select
            value={config.fontSize}
            onChange={(e) => onChange("fontSize", e.target.value)}
            className="h-[49px] bg-white border border-slate-200 rounded-[5px] px-2.5 text-sm text-[#4D4D4D] focus:outline-none"
          >
            {["14px", "15px", "16px", "18px"].map((sz) => (
              <option key={sz} value={sz}>
                {sz}
              </option>
            ))}
          </select>

          <select
            value={config.fontWeight}
            onChange={(e) => onChange("fontWeight", e.target.value)}
            className="h-[49px] bg-white border border-slate-200 rounded-[5px] px-2.5 text-sm text-[#4D4D4D] focus:outline-none"
          >
            {["400", "500", "600", "700"].map((wt) => (
              <option key={wt} value={wt}>
                {wt}
              </option>
            ))}
          </select>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-[1fr_105px_105px] gap-3 text-[11px] text-[#9CA3AF]">
          <span>Family (English + বাংলা Pairing)</span>
          <span>Size</span>
          <span>Weight</span>
        </div>
      </div>

      {/* Live Mini-Preview Strip */}
      <div
        className="rounded-[8px] border border-[#E2E8F0] p-4 transition-all"
        style={{
          backgroundColor: config.backgroundColor,
          color: config.textColor,
          fontFamily: `'${config.fontFamily}', '${config.secondaryFontFamily}', sans-serif`,
          fontSize: config.fontSize,
          fontWeight: Number(config.fontWeight),
        }}
      >
        <div className="text-[10px] font-bold uppercase tracking-wider opacity-60 mb-2">
          Live Storefront Mini-Preview
        </div>
        <div
          className="rounded-[6px] p-3 flex flex-wrap items-center justify-between gap-3 border"
          style={{
            backgroundColor: config.surfaceColor,
            borderColor: config.accentColor,
          }}
        >
          <div className="flex items-center gap-2.5">
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center"
              style={{ backgroundColor: config.accentColor, color: config.primaryColor }}
            >
              <Cpu className="w-4 h-4" />
            </div>
            <div>
              <p className="text-sm font-bold">Flight Controller • ফ্লাইট কন্ট্রোলার</p>
              <p className="text-xs opacity-75">SpeedyBee F405 V4 Stack — ২,৫০০ ৳</p>
            </div>
          </div>
          <button
            type="button"
            className="h-[34px] px-4 rounded-full text-xs font-bold text-white"
            style={{ backgroundColor: config.primaryColor }}
          >
            Select Component
          </button>
        </div>
      </div>
    </div>
  );
};
