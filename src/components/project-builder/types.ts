export type BundleDiscountType = "NONE" | "PERCENT" | "FIXED";

export type OutOfStockBehavior = "HIDE" | "SHOW_DISABLED";

export type ProjectProductStatusFilter = "all" | "active" | "inactive";

export interface ProjectGeneralSettings {
  tagline: string;
  metaTitle: string;
  description: string;
  metaDescription: string;
  welcomeText: string;
  keywords: string;
  country: string;
  currency: string;
  timeZone: string;
  dateTimeFormat: string;
  languages: string;
  storeEmail: string;
  storePhone: string;
  address1: string;
  address2: string;
  city: string;
  zipCode: string;
  googleMapEmbed: string;
  bundleDiscountType: BundleDiscountType;
  bundleDiscountValue: number;
  outOfStockBehavior: OutOfStockBehavior;
  allowQuoteRequest: boolean;
  bannerUrl: string;
  guidePdfUrl: string;
}

export interface ProjectFrontConfig {
  heroTitle: string;
  heroSubtitle: string;
  bannerImageUrl: string;
  guideSteps: string[];
  bundleDiscountType: BundleDiscountType;
  bundleDiscountValue: number;
  hideOutOfStock: boolean;
  allowSaveShareBuild: boolean;
}

export interface BuildProject {
  id: string;
  name: string;
  slug: string;
  iconUrl: string | null;
  frontConfig: ProjectFrontConfig;
  settings: ProjectGeneralSettings;
  displayOrder: number;
  isActive: boolean;
  isFrontView: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ProjectComponentType {
  id: string;
  projectId: string;
  badgeCode: string; // 'A', 'B', 'C', 'D', ...
  name: string; // 'Basic', 'Important', 'Accessories', ...
  isRequiredDefault: boolean;
  displayOrder: number;
}

export interface ProjectComponentSlot {
  id: string;
  projectId: string;
  componentTypeId: string;
  name: string;
  helperText?: string | null;
  iconUrl: string | null;
  isRequired: boolean;
  allowMultiple: boolean;
  defaultQty: number;
  maxQty: number;
  displayOrder: number;
  isActive: boolean;
  assignedProductCount?: number;
}

export interface CatalogProductOption {
  id: string;
  code: string; // '#P2026'
  name: string;
  sku: string;
  thumbnail: string | null;
  categoryPath: string;
  regularPrice: number;
  salePrice: number;
  stockQty: number;
  compatibilityTags?: string[];
}

export interface ProjectComponentProduct {
  id: string;
  componentSlotId: string;
  productId: string;
  serialNumber: number;
  isActive: boolean;
  compatibilityTags: string[];
  incompatibleProductIds?: string[];
  product: CatalogProductOption;
}

export interface ProjectStructureData {
  project: BuildProject;
  componentTypes: ProjectComponentType[];
  componentSlots: ProjectComponentSlot[];
}

export interface SlotTemplateOption {
  name: string;
  iconUrl: string | null;
  helperText?: string | null;
}

export interface SlotProductsResponse {
  items: ProjectComponentProduct[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
  counts: {
    all: number;
    active: number;
    inactive: number;
  };
}

export interface UpsertProjectStructurePayload {
  projectId?: string;
  name: string;
  iconUrl: string | null;
  isActive?: boolean;
  componentTypes: Array<{
    id?: string;
    tempId?: string;
    badgeCode: string;
    name: string;
    isRequiredDefault: boolean;
    displayOrder: number;
  }>;
  componentSlots: Array<{
    id?: string;
    componentTypeId: string;
    name: string;
    helperText?: string | null;
    iconUrl: string | null;
    isRequired: boolean;
    allowMultiple: boolean;
    defaultQty: number;
    maxQty: number;
    displayOrder: number;
    isActive: boolean;
  }>;
}

export interface BuildSelectionItem {
  slotId: string;
  productId: string;
  qty: number;
}

export interface SavedProjectBuild {
  id: string;
  shareCode: string;
  projectId: string;
  projectSlug: string;
  selections: BuildSelectionItem[];
  totalPrice: number;
  createdAt: string;
}

export interface ProjectAppearanceConfig {
  id: string;
  projectId: string | null;
  isActive: boolean;
  isFrontView: boolean;
  primaryColor: string;
  presetPaletteKey: string | null;
  backgroundColor: string;
  surfaceColor: string;
  accentColor: string;
  textColor: string;
  fontFamily: string;
  secondaryFontFamily: string;
  fontSize: string;
  fontWeight: string;
  whiteLogoUrl: string | null;
  blackLogoUrl: string | null;
  faviconUrl: string | null;
  invoiceLogoUrl: string | null;
  qrCodeUrl: string | null;
  updatedAt: string;
}

export interface AppearancePresetPalette {
  key: string;
  label: string;
  primaryColor: string;
  backgroundColor: string;
  surfaceColor: string;
  accentColor: string;
  textColor: string;
}

export type SocialPlatformKey =
  | "facebook_page"
  | "facebook_group"
  | "twitter_x"
  | "instagram"
  | "youtube"
  | "whatsapp"
  | "imo"
  | "telegram"
  | "messenger"
  | "tiktok"
  | "linkedin"
  | "pinterest"
  | "custom";

export type SocialPlacement =
  | "header"
  | "footer"
  | "builder_support"
  | "quote_invoice";

export interface ProjectSocialLink {
  id: string;
  projectId: string | null;
  platformKey: SocialPlatformKey;
  name: string;
  url: string;
  rawHandleOrNumber: string | null;
  logoUrl: string | null;
  placements: SocialPlacement[];
  serialNumber: number;
  isActive: boolean;
  openInNewTab: boolean;
  createdAt: string;
  updatedAt: string;
}

export type PaymentCategoryType = "WALLET" | "BANK" | "CASH";

export type PaymentExecutionMode = "MANUAL" | "GATEWAY";

export interface GatewayConfigStub {
  provider: string | null;
  mode: "sandbox" | "live";
  webhookEnabled: boolean;
  credentialsRef: string | null;
}

export type PaymentProviderKey =
  | "manual"
  | "bkash"
  | "nagad"
  | "rocket"
  | "upay"
  | "bank_transfer"
  | "cash"
  | "custom";

export interface PaymentWalletAccount {
  id: string;
  categoryType: PaymentCategoryType;
  providerKey: PaymentProviderKey;
  executionMode: PaymentExecutionMode;
  name: string;
  accountType: string; // 'Personal' | 'Merchant' | 'Agent' | 'Bank A/C' | 'COD'
  accountNumber: string;
  accountHolderInfo: string | null;
  description: string | null;
  logoUrl: string | null;
  qrCodeUrl: string | null;
  instructions: string | null;
  requiresTrxId: boolean;
  requiresSenderNumber: boolean;
  minAmount: number | null;
  maxAmount: number | null;
  allowedProjectIds: string[] | null;
  advancePercent: number;
  serialNumber: number;
  isActive: boolean;
  showOnClient: boolean;
  gatewayConfig: GatewayConfigStub | null;
  createdAt: string;
  updatedAt: string;
}

export type WalletTransactionStatus = "PENDING" | "APPROVED" | "REJECTED";

export interface PaymentWalletTransaction {
  id: string;
  walletAccountId: string;
  walletName: string;
  orderId: string;
  customerName: string;
  customerPhone: string;
  senderAccountNumber: string;
  transactionId: string;
  amount: number;
  proofImageUrl: string | null;
  status: WalletTransactionStatus;
  adminNote: string | null;
  verifiedAt: string | null;
  createdAt: string;
}

export type MaintenanceScope = "FULL_SITE" | "BUILDER_AND_CHECKOUT";

export interface SiteMaintenanceConfig {
  id: number;
  isMaintenanceMode: boolean;
  scope: MaintenanceScope;
  title: string;
  message: string;
  estimatedEndAt: string | null;
  supportContact: string | null;
  allowAdminBypass: boolean;
  bypassToken: string | null;
  updatedBy: string | null;
  updatedAt: string;
}
