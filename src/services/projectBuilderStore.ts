import {
  INITIAL_COMPONENT_SLOTS,
  INITIAL_COMPONENT_TYPES,
  INITIAL_PROJECTS,
  INITIAL_SAVED_BUILDS,
  INITIAL_SLOT_PRODUCTS,
} from "@/components/project-builder/mockProjectBuilder";
import { DEFAULT_APPEARANCE_CONFIG } from "@/components/project-builder/appearancePresets";
import { INITIAL_SOCIAL_LINKS } from "@/components/project-builder/socialLinkPresets";
import {
  INITIAL_WALLET_ACCOUNTS,
  INITIAL_WALLET_TRANSACTIONS,
} from "@/components/project-builder/paymentWalletPresets";
import {
  BuildProject,
  PaymentWalletAccount,
  PaymentWalletTransaction,
  ProjectAppearanceConfig,
  ProjectComponentProduct,
  ProjectComponentSlot,
  ProjectComponentType,
  ProjectSocialLink,
  SavedProjectBuild,
  SiteMaintenanceConfig,
} from "@/components/project-builder/types";

export const pbStore = {
  projects: structuredClone(INITIAL_PROJECTS) as BuildProject[],
  types: structuredClone(INITIAL_COMPONENT_TYPES) as ProjectComponentType[],
  slots: structuredClone(INITIAL_COMPONENT_SLOTS) as ProjectComponentSlot[],
  slotProducts: structuredClone(INITIAL_SLOT_PRODUCTS) as ProjectComponentProduct[],
  savedBuilds: structuredClone(INITIAL_SAVED_BUILDS) as SavedProjectBuild[],
  appearances: [structuredClone(DEFAULT_APPEARANCE_CONFIG)] as ProjectAppearanceConfig[],
  socialLinks: structuredClone(INITIAL_SOCIAL_LINKS) as ProjectSocialLink[],
  walletAccounts: structuredClone(INITIAL_WALLET_ACCOUNTS) as PaymentWalletAccount[],
  walletTransactions: structuredClone(INITIAL_WALLET_TRANSACTIONS) as PaymentWalletTransaction[],
  maintenance: {
    id: 1,
    isMaintenanceMode: false,
    scope: "FULL_SITE",
    title: "We’re Under Scheduled Maintenance",
    message:
      "Our team is upgrading the system and payment/builder services to serve you better. We’ll be back shortly.",
    estimatedEndAt: null,
    supportContact: "+880 1700-000000",
    allowAdminBypass: true,
    bypassToken: "ckt-preview-2026",
    updatedBy: "Admin",
    updatedAt: "2026-11-28T08:00:00Z",
  } as SiteMaintenanceConfig,
};

export function syncPbCoreFromDisk(): void {
  // Pure client-side dummy mode: in-memory state only
}

export function persistPbCoreToDisk(): void {
  // Pure client-side dummy mode: in-memory state only
}
