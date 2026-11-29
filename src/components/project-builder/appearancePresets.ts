import { AppearancePresetPalette, ProjectAppearanceConfig } from "./types";

export const APPEARANCE_PRESET_PALETTES: AppearancePresetPalette[] = [
  {
    key: "electric-blue",
    label: "Electric Blue (#1877F2)",
    primaryColor: "#1877F2",
    backgroundColor: "#F8FAFC",
    surfaceColor: "#FFFFFF",
    accentColor: "#E2EDF4",
    textColor: "#1E293B",
  },
  {
    key: "emerald-tech",
    label: "Emerald Tech (#10B981)",
    primaryColor: "#10B981",
    backgroundColor: "#F0FDF4",
    surfaceColor: "#FFFFFF",
    accentColor: "#D1FAE5",
    textColor: "#064E3B",
  },
  {
    key: "amber-industrial",
    label: "Amber Industrial (#F59E0B)",
    primaryColor: "#D97706",
    backgroundColor: "#FFFBEB",
    surfaceColor: "#FFFFFF",
    accentColor: "#FEF3C7",
    textColor: "#451A03",
  },
  {
    key: "crimson-pro",
    label: "Crimson Pro (#DC2626)",
    primaryColor: "#DC2626",
    backgroundColor: "#FEF2F2",
    surfaceColor: "#FFFFFF",
    accentColor: "#FEE2E2",
    textColor: "#450A0A",
  },
  {
    key: "slate-monochrome",
    label: "Slate Monochrome (#1E293B)",
    primaryColor: "#1E293B",
    backgroundColor: "#F1F5F9",
    surfaceColor: "#FFFFFF",
    accentColor: "#E2E8F0",
    textColor: "#0F172A",
  },
];

export const LATIN_FONT_OPTIONS = [
  "Inter",
  "Poppins",
  "Roboto",
  "Plus Jakarta Sans",
  "Montserrat",
];

export const BENGALI_FONT_OPTIONS = [
  "Hind Siliguri",
  "Noto Sans Bengali",
  "Baloo Da 2",
  "Anek Bangla",
];

export const DEFAULT_APPEARANCE_CONFIG: ProjectAppearanceConfig = {
  id: "APR-GLOBAL",
  projectId: null,
  isActive: true,
  isFrontView: true,
  primaryColor: "#1877F2",
  presetPaletteKey: "electric-blue",
  backgroundColor: "#F8FAFC",
  surfaceColor: "#FFFFFF",
  accentColor: "#E2EDF4",
  textColor: "#1E293B",
  fontFamily: "Inter",
  secondaryFontFamily: "Hind Siliguri",
  fontSize: "16px",
  fontWeight: "500",
  whiteLogoUrl: null,
  blackLogoUrl: null,
  faviconUrl: null,
  invoiceLogoUrl: null,
  qrCodeUrl: null,
  updatedAt: "2026-11-28T08:00:00Z",
};
