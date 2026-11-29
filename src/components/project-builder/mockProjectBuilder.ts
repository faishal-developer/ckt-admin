import {
  BuildProject,
  ProjectComponentSlot,
  ProjectComponentType,
  ProjectGeneralSettings,
  SavedProjectBuild,
} from "./types";
export { MOCK_CATALOG_PRODUCTS, INITIAL_SLOT_PRODUCTS } from "./mockCatalogProducts";

export const DEFAULT_FRONT_CONFIG = (name: string) => ({
  heroTitle: `Build Your Custom ${name}`,
  heroSubtitle: "Select compatible components step-by-step with live stock and bundle savings.",
  bannerImageUrl: "",
  guideSteps: [
    "Pick your Required Basic components first.",
    "Add Important power and control parts.",
    "Optionally include Accessories and checkout as a bundle.",
  ],
  bundleDiscountType: "PERCENT" as const,
  bundleDiscountValue: 5,
  hideOutOfStock: false,
  allowSaveShareBuild: true,
});

export const DEFAULT_PROJECT_SETTINGS = (name: string): ProjectGeneralSettings => ({
  tagline: `Custom ${name} Builder — Circuit Point BD`,
  metaTitle: `Build Your Own ${name} | Circuit Point BD`,
  description: `Assemble a custom ${name} using verified compatible components with live stock.`,
  metaDescription: `Step-by-step ${name} project builder with bundle savings and local warranty.`,
  welcomeText: `Welcome to the ${name} Builder! Choose your components below.`,
  keywords: `${name.toLowerCase()}, robotics, diy kit, circuit point bd`,
  country: "Bangladesh",
  currency: "BDT (৳)",
  timeZone: "Asia/Dhaka (UTC+06:00)",
  dateTimeFormat: "DD/MM/YYYY hh:mm A",
  languages: "English, বাংলা",
  storeEmail: "support@circuitpointbd.com",
  storePhone: "+880 1700-000000",
  address1: "House 12, Road 5, Mirpur-10",
  address2: "Near Metro Station",
  city: "Dhaka",
  zipCode: "1216",
  googleMapEmbed: "https://maps.google.com/?q=Dhaka+Bangladesh",
  bundleDiscountType: "PERCENT",
  bundleDiscountValue: 5,
  outOfStockBehavior: "SHOW_DISABLED",
  allowQuoteRequest: true,
  bannerUrl: "",
  guidePdfUrl: "",
});

const makeProject = (
  id: string,
  name: string,
  slug: string,
  iconUrl: string,
  displayOrder: number
): BuildProject => ({
  id,
  name,
  slug,
  iconUrl,
  frontConfig: DEFAULT_FRONT_CONFIG(name),
  settings: DEFAULT_PROJECT_SETTINGS(name),
  displayOrder,
  isActive: true,
  isFrontView: true,
  createdAt: "2026-11-20T08:00:00Z",
  updatedAt: "2026-11-28T08:00:00Z",
});

export const INITIAL_PROJECTS: BuildProject[] = [
  makeProject("proj-drone", "DRONE", "drone", "https://images.unsplash.com/photo-1508614589041-895b88991e3e?w=200&auto=format&fit=crop&q=60", 1),
  makeProject("proj-plane", "PLANE", "plane", "https://images.unsplash.com/photo-1559066653-edfd1e6f715d?w=200&auto=format&fit=crop&q=60", 2),
  makeProject("proj-soccer-bot", "SOCCER BOT", "soccer-bot", "https://images.unsplash.com/photo-1563770660941-20978e870e26?w=200&auto=format&fit=crop&q=60", 3),
  makeProject("proj-rc-car", "RC CAR", "rc-car", "https://images.unsplash.com/photo-1594787318286-3d835c1d207f?w=200&auto=format&fit=crop&q=60", 4),
  makeProject("proj-rc-boat", "RC BOAT/SHIP", "rc-boat-ship", "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=200&auto=format&fit=crop&q=60", 5),
  makeProject("proj-custom-pc", "Custom PC", "custom-pc", "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=200&auto=format&fit=crop&q=60", 6),
];

export const INITIAL_COMPONENT_TYPES: ProjectComponentType[] = [
  { id: "type-drone-a", projectId: "proj-drone", badgeCode: "A", name: "Basic", isRequiredDefault: true, displayOrder: 1 },
  { id: "type-drone-b", projectId: "proj-drone", badgeCode: "B", name: "Important", isRequiredDefault: false, displayOrder: 2 },
  { id: "type-drone-c", projectId: "proj-drone", badgeCode: "C", name: "Accessories", isRequiredDefault: false, displayOrder: 3 },
  { id: "type-plane-a", projectId: "proj-plane", badgeCode: "A", name: "Basic", isRequiredDefault: true, displayOrder: 1 },
  { id: "type-plane-b", projectId: "proj-plane", badgeCode: "B", name: "Important", isRequiredDefault: false, displayOrder: 2 },
  { id: "type-plane-c", projectId: "proj-plane", badgeCode: "C", name: "Accessories", isRequiredDefault: false, displayOrder: 3 },
  { id: "type-soccer-a", projectId: "proj-soccer-bot", badgeCode: "A", name: "Basic", isRequiredDefault: true, displayOrder: 1 },
  { id: "type-soccer-b", projectId: "proj-soccer-bot", badgeCode: "B", name: "Important", isRequiredDefault: false, displayOrder: 2 },
  { id: "type-soccer-c", projectId: "proj-soccer-bot", badgeCode: "C", name: "Accessories", isRequiredDefault: false, displayOrder: 3 },
  { id: "type-car-a", projectId: "proj-rc-car", badgeCode: "A", name: "Basic", isRequiredDefault: true, displayOrder: 1 },
  { id: "type-car-b", projectId: "proj-rc-car", badgeCode: "B", name: "Important", isRequiredDefault: false, displayOrder: 2 },
  { id: "type-car-c", projectId: "proj-rc-car", badgeCode: "C", name: "Accessories", isRequiredDefault: false, displayOrder: 3 },
  { id: "type-boat-a", projectId: "proj-rc-boat", badgeCode: "A", name: "Basic", isRequiredDefault: true, displayOrder: 1 },
  { id: "type-boat-b", projectId: "proj-rc-boat", badgeCode: "B", name: "Important", isRequiredDefault: false, displayOrder: 2 },
  { id: "type-pc-a", projectId: "proj-custom-pc", badgeCode: "A", name: "Basic", isRequiredDefault: true, displayOrder: 1 },
  { id: "type-pc-b", projectId: "proj-custom-pc", badgeCode: "B", name: "Important", isRequiredDefault: false, displayOrder: 2 },
  { id: "type-pc-c", projectId: "proj-custom-pc", badgeCode: "C", name: "Accessories", isRequiredDefault: false, displayOrder: 3 },
];

export const INITIAL_COMPONENT_SLOTS: ProjectComponentSlot[] = [
  { id: "slot-drone-fc", projectId: "proj-drone", componentTypeId: "type-drone-a", name: "Flight Controller", helperText: "Main flight stack / F4 or F7", iconUrl: null, isRequired: true, allowMultiple: false, defaultQty: 1, maxQty: 1, displayOrder: 1, isActive: true },
  { id: "slot-drone-motor", projectId: "proj-drone", componentTypeId: "type-drone-a", name: "Motor", helperText: "Brushless quad motors (4x recommended)", iconUrl: null, isRequired: true, allowMultiple: true, defaultQty: 4, maxQty: 8, displayOrder: 2, isActive: true },
  { id: "slot-drone-esc", projectId: "proj-drone", componentTypeId: "type-drone-a", name: "ESC", helperText: "4-in-1 or individual ESC", iconUrl: null, isRequired: true, allowMultiple: false, defaultQty: 1, maxQty: 4, displayOrder: 3, isActive: true },
  { id: "slot-drone-frame", projectId: "proj-drone", componentTypeId: "type-drone-a", name: "Frame", helperText: "Carbon fiber 5-inch or cinewhoop", iconUrl: null, isRequired: true, allowMultiple: false, defaultQty: 1, maxQty: 1, displayOrder: 4, isActive: true },
  { id: "slot-drone-prop", projectId: "proj-drone", componentTypeId: "type-drone-a", name: "Propellers", helperText: "Matched CW/CCW props", iconUrl: null, isRequired: true, allowMultiple: true, defaultQty: 4, maxQty: 16, displayOrder: 5, isActive: true },
  { id: "slot-drone-cam", projectId: "proj-drone", componentTypeId: "type-drone-a", name: "Camera", helperText: "FPV analog or digital camera", iconUrl: null, isRequired: false, allowMultiple: false, defaultQty: 1, maxQty: 1, displayOrder: 6, isActive: true },
  { id: "slot-drone-gps", projectId: "proj-drone", componentTypeId: "type-drone-a", name: "GPS", helperText: "M8N / M10 Rescue GPS module", iconUrl: null, isRequired: false, allowMultiple: false, defaultQty: 1, maxQty: 1, displayOrder: 7, isActive: true },
  { id: "slot-drone-vtx", projectId: "proj-drone", componentTypeId: "type-drone-a", name: "VTX", helperText: "5.8GHz Video Transmitter", iconUrl: null, isRequired: false, allowMultiple: false, defaultQty: 1, maxQty: 1, displayOrder: 8, isActive: true },
  { id: "slot-drone-bat", projectId: "proj-drone", componentTypeId: "type-drone-b", name: "LiPo Battery", helperText: "4S or 6S high-C LiPo", iconUrl: null, isRequired: false, allowMultiple: true, defaultQty: 1, maxQty: 4, displayOrder: 1, isActive: true },
  { id: "slot-drone-rx", projectId: "proj-drone", componentTypeId: "type-drone-b", name: "Receiver (ELRS)", helperText: "2.4GHz ExpressLRS Receiver", iconUrl: null, isRequired: false, allowMultiple: false, defaultQty: 1, maxQty: 1, displayOrder: 2, isActive: true },
  { id: "slot-drone-strap", projectId: "proj-drone", componentTypeId: "type-drone-c", name: "Battery Strap", helperText: "Kevlar reinforced anti-slip strap", iconUrl: null, isRequired: false, allowMultiple: true, defaultQty: 2, maxQty: 10, displayOrder: 1, isActive: true },
  { id: "slot-drone-ant", projectId: "proj-drone", componentTypeId: "type-drone-c", name: "Antenna", helperText: "5.8GHz RHCP / LHCP SMA Antenna", iconUrl: null, isRequired: false, allowMultiple: false, defaultQty: 1, maxQty: 2, displayOrder: 2, isActive: true },
  { id: "slot-plane-fc", projectId: "proj-plane", componentTypeId: "type-plane-a", name: "Flight Controller", helperText: "Fixed-wing INAV / ArduPilot FC", iconUrl: null, isRequired: true, allowMultiple: false, defaultQty: 1, maxQty: 1, displayOrder: 1, isActive: true },
  { id: "slot-plane-motor", projectId: "proj-plane", componentTypeId: "type-plane-a", name: "Motor", helperText: "Outrunner fixed-wing motor", iconUrl: null, isRequired: true, allowMultiple: false, defaultQty: 1, maxQty: 2, displayOrder: 2, isActive: true },
  { id: "slot-soccer-mcu", projectId: "proj-soccer-bot", componentTypeId: "type-soccer-a", name: "Microcontroller", helperText: "Arduino Uno / ESP32 DevKit", iconUrl: null, isRequired: true, allowMultiple: false, defaultQty: 1, maxQty: 1, displayOrder: 1, isActive: true },
  { id: "slot-soccer-driver", projectId: "proj-soccer-bot", componentTypeId: "type-soccer-a", name: "Motor Driver", helperText: "BTS7960 43A High-Current Driver", iconUrl: null, isRequired: true, allowMultiple: true, defaultQty: 2, maxQty: 4, displayOrder: 2, isActive: true },
  { id: "slot-pc-cpu", projectId: "proj-custom-pc", componentTypeId: "type-pc-a", name: "Processor (CPU)", iconUrl: null, isRequired: true, allowMultiple: false, defaultQty: 1, maxQty: 1, displayOrder: 1, isActive: true },
  { id: "slot-pc-mobo", projectId: "proj-custom-pc", componentTypeId: "type-pc-a", name: "Motherboard", iconUrl: null, isRequired: true, allowMultiple: false, defaultQty: 1, maxQty: 1, displayOrder: 2, isActive: true },
];

export const INITIAL_SAVED_BUILDS: SavedProjectBuild[] = [];
