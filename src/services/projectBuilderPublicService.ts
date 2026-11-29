import fs from "node:fs";
import path from "node:path";
import {
  BuildSelectionItem,
  ProjectAppearanceConfig,
  SavedProjectBuild,
} from "@/components/project-builder/types";
import { DEFAULT_APPEARANCE_CONFIG } from "@/components/project-builder/appearancePresets";
import { pbStore, persistPbCoreToDisk, syncPbCoreFromDisk } from "./projectBuilderStore";

const APPEARANCE_STORE_FILE = path.join(process.cwd(), ".data", "appearances.json");

function syncAppearancesFromDisk(): ProjectAppearanceConfig[] {
  try {
    if (fs.existsSync(APPEARANCE_STORE_FILE)) {
      const raw = fs.readFileSync(APPEARANCE_STORE_FILE, "utf-8");
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        pbStore.appearances = parsed;
      }
    }
  } catch {
    // Fall back safely to in-memory seed
  }
  return pbStore.appearances;
}

function persistAppearancesToDisk(rows: ProjectAppearanceConfig[]): void {
  try {
    fs.mkdirSync(path.dirname(APPEARANCE_STORE_FILE), { recursive: true });
    fs.writeFileSync(APPEARANCE_STORE_FILE, JSON.stringify(rows, null, 2), "utf-8");
  } catch {
    // Ignore if filesystem is read-only
  }
}

export function getPublicProjectTree(slug: string) {
  syncPbCoreFromDisk();
  const project = pbStore.projects.find((p) => p.slug === slug && p.isActive && p.isFrontView);
  if (!project) return null;
  const componentTypes = pbStore.types
    .filter((t) => t.projectId === project.id)
    .sort((a, b) => a.displayOrder - b.displayOrder)
    .map((type) => {
      const slots = pbStore.slots
        .filter((s) => s.projectId === project.id && s.componentTypeId === type.id && s.isActive)
        .sort((a, b) => a.displayOrder - b.displayOrder)
        .map((slot) => {
          let products = pbStore.slotProducts
            .filter((sp) => sp.componentSlotId === slot.id && sp.isActive)
            .sort((a, b) => a.serialNumber - b.serialNumber);
          if (project.frontConfig.hideOutOfStock) {
            products = products.filter((sp) => sp.product.stockQty > 0);
          }
          return { ...slot, products };
        });
      return { ...type, slots };
    });

  return { project, componentTypes };
}

export function validatePublicBuild(projectId: string, selections: BuildSelectionItem[]) {
  syncPbCoreFromDisk();
  const project = pbStore.projects.find((p) => p.id === projectId || p.slug === projectId);
  if (!project) return null;

  const activeSlots = pbStore.slots.filter((s) => s.projectId === project.id && s.isActive);
  const selectionMap = new Map(selections.map((s) => [s.slotId, s]));
  const missingRequiredSlots: string[] = [];
  const warnings: string[] = [];
  let subtotal = 0;

  for (const slot of activeSlots) {
    const sel = selectionMap.get(slot.id);
    if (slot.isRequired && (!sel || sel.qty < 1)) {
      missingRequiredSlots.push(slot.name);
      continue;
    }
    if (sel) {
      const sp = pbStore.slotProducts.find(
        (p) => p.componentSlotId === slot.id && p.productId === sel.productId && p.isActive
      );
      if (!sp) {
        warnings.push(`${slot.name}: Selected product is unavailable.`);
        continue;
      }
      if (sp.product.stockQty < sel.qty) {
        warnings.push(`${slot.name}: Requested qty (${sel.qty}) exceeds stock (${sp.product.stockQty}).`);
      }
      if (sel.qty > slot.maxQty) {
        warnings.push(`${slot.name}: Max allowed quantity is ${slot.maxQty}.`);
      }
      subtotal += sp.product.salePrice * sel.qty;
    }
  }

  let bundleDiscount = 0;
  const { bundleDiscountType, bundleDiscountValue } = project.frontConfig;
  if (missingRequiredSlots.length === 0 && subtotal > 0) {
    if (bundleDiscountType === "PERCENT" && bundleDiscountValue > 0) {
      bundleDiscount = Math.round((subtotal * bundleDiscountValue) / 100);
    } else if (bundleDiscountType === "FIXED" && bundleDiscountValue > 0) {
      bundleDiscount = Math.min(subtotal, bundleDiscountValue);
    }
  }

  return {
    isValid: missingRequiredSlots.length === 0 && warnings.length === 0,
    missingRequiredSlots,
    warnings,
    subtotal,
    bundleDiscount,
    grandTotal: Math.max(0, subtotal - bundleDiscount),
  };
}

export function createSharedBuild(projectId: string, selections: BuildSelectionItem[]): SavedProjectBuild | null {
  syncPbCoreFromDisk();
  const validation = validatePublicBuild(projectId, selections);
  const project = pbStore.projects.find((p) => p.id === projectId || p.slug === projectId);
  if (!project || !validation) return null;

  const shareCode = `BLD-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
  const record: SavedProjectBuild = {
    id: `sb-${Date.now()}`,
    shareCode,
    projectId: project.id,
    projectSlug: project.slug,
    selections,
    totalPrice: validation.grandTotal,
    createdAt: new Date().toISOString(),
  };
  pbStore.savedBuilds.push(record);
  persistPbCoreToDisk();
  return record;
}

export function getSharedBuild(shareCode: string): SavedProjectBuild | null {
  syncPbCoreFromDisk();
  return pbStore.savedBuilds.find((b) => b.shareCode.toUpperCase() === shareCode.toUpperCase()) ?? null;
}

export function getAppearanceConfig(projectId: string | null): ProjectAppearanceConfig {
  const appearances = syncAppearancesFromDisk();
  const globalRow =
    appearances.find((a) => a.projectId === null) ?? DEFAULT_APPEARANCE_CONFIG;
  if (!projectId) return globalRow;
  const override = appearances.find((a) => a.projectId === projectId);
  if (!override) {
    return {
      ...globalRow,
      id: `APR-${projectId.toUpperCase().slice(0, 10)}`,
      projectId,
    };
  }
  return {
    ...globalRow,
    ...override,
    whiteLogoUrl: override.whiteLogoUrl ?? globalRow.whiteLogoUrl,
    blackLogoUrl: override.blackLogoUrl ?? globalRow.blackLogoUrl,
    faviconUrl: override.faviconUrl ?? globalRow.faviconUrl,
    invoiceLogoUrl: override.invoiceLogoUrl ?? globalRow.invoiceLogoUrl,
    qrCodeUrl: override.qrCodeUrl ?? globalRow.qrCodeUrl,
  };
}

export function upsertAppearanceConfig(
  payload: Partial<ProjectAppearanceConfig> & { projectId?: string | null }
): ProjectAppearanceConfig {
  const appearances = syncAppearancesFromDisk();
  const targetProjectId = payload.projectId || null;
  const existingIdx = appearances.findIndex((a) => a.projectId === targetProjectId);
  const base =
    existingIdx >= 0
      ? appearances[existingIdx]
      : getAppearanceConfig(targetProjectId);

  const next: ProjectAppearanceConfig = {
    ...base,
    ...payload,
    projectId: targetProjectId,
    id:
      base.id ||
      (targetProjectId ? `APR-${targetProjectId.toUpperCase().slice(0, 10)}` : "APR-GLOBAL"),
    updatedAt: new Date().toISOString(),
  };

  if (existingIdx >= 0) {
    appearances[existingIdx] = next;
  } else {
    appearances.push(next);
  }
  persistAppearancesToDisk(appearances);
  return next;
}

export function getPublicAppearanceConfig(slug?: string | null): ProjectAppearanceConfig {
  const appearances = syncAppearancesFromDisk();
  const globalRow =
    appearances.find((a) => a.projectId === null) ?? DEFAULT_APPEARANCE_CONFIG;
  const activeGlobal =
    globalRow.isActive && globalRow.isFrontView ? globalRow : DEFAULT_APPEARANCE_CONFIG;

  if (!slug) {
    return activeGlobal;
  }
  const project = pbStore.projects.find((p) => p.slug === slug);
  if (!project) return activeGlobal;
  const override = appearances.find((a) => a.projectId === project.id);
  if (override && override.isActive && override.isFrontView) {
    return getAppearanceConfig(project.id);
  }
  return activeGlobal;
}
