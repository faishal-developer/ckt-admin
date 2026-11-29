import {
  DEFAULT_FRONT_CONFIG,
  DEFAULT_PROJECT_SETTINGS,
} from "@/components/project-builder/mockProjectBuilder";
import {
  BuildProject,
  ProjectComponentSlot,
  ProjectComponentType,
  ProjectFrontConfig,
  ProjectGeneralSettings,
  ProjectStructureData,
  UpsertProjectStructurePayload,
} from "@/components/project-builder/types";
import { pbStore, persistPbCoreToDisk, syncPbCoreFromDisk } from "./projectBuilderStore";

export {
  getPublicProjectTree,
  validatePublicBuild,
  createSharedBuild,
  getSharedBuild,
} from "./projectBuilderPublicService";

export {
  getSlotTemplates,
  getSlotProducts,
  getCatalogProducts,
  assignProductsToSlot,
  updateSlotProduct,
  reorderSlotProducts,
  removeSlotProduct,
  bulkRemoveSlotProducts,
  exportSlotProductsCsv,
} from "./projectBuilderSlotService";

function slugify(input: string): string {
  return (
    input
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || `project-${Date.now()}`
  );
}

export function getProjects(includeInactive = true): BuildProject[] {
  syncPbCoreFromDisk();
  return pbStore.projects
    .filter((p) => (includeInactive ? true : p.isActive && p.isFrontView))
    .sort((a, b) => a.displayOrder - b.displayOrder);
}

export function getProjectStructure(projectId: string): ProjectStructureData | null {
  syncPbCoreFromDisk();
  const project = pbStore.projects.find((p) => p.id === projectId || p.slug === projectId);
  if (!project) return null;

  const componentTypes = pbStore.types
    .filter((t) => t.projectId === project.id)
    .sort((a, b) => a.displayOrder - b.displayOrder);

  const componentSlots = pbStore.slots
    .filter((s) => s.projectId === project.id)
    .sort((a, b) => a.displayOrder - b.displayOrder)
    .map((slot) => ({
      ...slot,
      assignedProductCount: pbStore.slotProducts.filter((sp) => sp.componentSlotId === slot.id).length,
    }));

  return { project, componentTypes, componentSlots };
}

export function upsertProjectStructure(payload: UpsertProjectStructurePayload): ProjectStructureData {
  const now = new Date().toISOString();
  const trimmedName = payload.name.trim();
  if (!trimmedName) {
    throw new Error("Project name is required.");
  }

  let project = payload.projectId
    ? pbStore.projects.find((p) => p.id === payload.projectId)
    : undefined;

  if (project) {
    project.name = trimmedName;
    project.slug = slugify(trimmedName);
    project.iconUrl = payload.iconUrl;
    if (typeof payload.isActive === "boolean") project.isActive = payload.isActive;
    project.updatedAt = now;
  } else {
    project = {
      id: `proj-${Date.now()}`,
      name: trimmedName,
      slug: slugify(trimmedName),
      iconUrl: payload.iconUrl,
      frontConfig: DEFAULT_FRONT_CONFIG(trimmedName),
      settings: DEFAULT_PROJECT_SETTINGS(trimmedName),
      displayOrder: pbStore.projects.length + 1,
      isActive: payload.isActive ?? true,
      isFrontView: true,
      createdAt: now,
      updatedAt: now,
    };
    pbStore.projects.push(project);
  }

  const projectId = project.id;
  const tempToRealTypeId = new Map<string, string>();

  const nextTypes: ProjectComponentType[] = payload.componentTypes.map((t, idx) => {
    const realId = t.id && !t.id.startsWith("temp-") ? t.id : `type-${Date.now()}-${idx}`;
    if (t.id) tempToRealTypeId.set(t.id, realId);
    if (t.tempId) tempToRealTypeId.set(t.tempId, realId);
    return {
      id: realId,
      projectId,
      badgeCode: t.badgeCode || String.fromCharCode(65 + idx),
      name: t.name.trim() || `Type ${idx + 1}`,
      isRequiredDefault: Boolean(t.isRequiredDefault),
      displayOrder: t.displayOrder || idx + 1,
    };
  });

  pbStore.types = pbStore.types.filter((t) => t.projectId !== projectId);
  pbStore.types.push(...nextTypes);

  const incomingSlotIds = new Set<string>();
  const nextSlots: ProjectComponentSlot[] = payload.componentSlots.map((s, idx) => {
    const realId = s.id && !s.id.startsWith("temp-") ? s.id : `slot-${Date.now()}-${idx}`;
    const resolvedTypeId = tempToRealTypeId.get(s.componentTypeId) || s.componentTypeId;
    incomingSlotIds.add(realId);
    return {
      id: realId,
      projectId,
      componentTypeId: resolvedTypeId,
      name: s.name.trim(),
      helperText: s.helperText ?? null,
      iconUrl: s.iconUrl ?? null,
      isRequired: Boolean(s.isRequired),
      allowMultiple: Boolean(s.allowMultiple),
      defaultQty: Math.max(1, Number(s.defaultQty) || 1),
      maxQty: Math.max(1, Number(s.maxQty) || 1),
      displayOrder: s.displayOrder || idx + 1,
      isActive: s.isActive ?? true,
    };
  });

  const removedSlotIds = new Set(
    pbStore.slots
      .filter((s) => s.projectId === projectId && !incomingSlotIds.has(s.id))
      .map((s) => s.id)
  );
  if (removedSlotIds.size > 0) {
    pbStore.slotProducts = pbStore.slotProducts.filter(
      (sp) => !removedSlotIds.has(sp.componentSlotId)
    );
  }

  pbStore.slots = pbStore.slots.filter((s) => s.projectId !== projectId);
  pbStore.slots.push(...nextSlots);
  persistPbCoreToDisk();

  return getProjectStructure(projectId)!;
}

export function getProjectSettings(projectId: string) {
  syncPbCoreFromDisk();
  const project = pbStore.projects.find((p) => p.id === projectId || p.slug === projectId);
  if (!project) return null;
  return {
    id: project.id,
    name: project.name,
    slug: project.slug,
    isActive: project.isActive,
    isFrontView: project.isFrontView,
    settings: project.settings,
  };
}

export function updateProjectSettings(
  projectId: string,
  payload: {
    name?: string;
    isActive?: boolean;
    isFrontView?: boolean;
    settings?: Partial<ProjectGeneralSettings>;
  }
): BuildProject | null {
  const project = pbStore.projects.find((p) => p.id === projectId);
  if (!project) return null;
  if (typeof payload.name === "string" && payload.name.trim()) {
    project.name = payload.name.trim();
    project.slug = slugify(project.name);
  }
  if (typeof payload.isActive === "boolean") project.isActive = payload.isActive;
  if (typeof payload.isFrontView === "boolean") project.isFrontView = payload.isFrontView;
  if (payload.settings) {
    project.settings = { ...project.settings, ...payload.settings };
    project.frontConfig = {
      ...project.frontConfig,
      heroTitle: project.settings.tagline || project.frontConfig.heroTitle,
      heroSubtitle: project.settings.welcomeText || project.frontConfig.heroSubtitle,
      bannerImageUrl: project.settings.bannerUrl,
      bundleDiscountType: project.settings.bundleDiscountType,
      bundleDiscountValue: project.settings.bundleDiscountValue,
      hideOutOfStock: project.settings.outOfStockBehavior === "HIDE",
    };
  }
  project.updatedAt = new Date().toISOString();
  persistPbCoreToDisk();
  return project;
}

export function updateProjectFrontConfig(
  projectId: string,
  frontConfig: Partial<ProjectFrontConfig>
): BuildProject | null {
  syncPbCoreFromDisk();
  const project = pbStore.projects.find((p) => p.id === projectId);
  if (!project) return null;
  project.frontConfig = { ...project.frontConfig, ...frontConfig };
  project.updatedAt = new Date().toISOString();
  persistPbCoreToDisk();
  return project;
}

export function deleteProject(projectId: string): boolean {
  syncPbCoreFromDisk();
  const exists = pbStore.projects.some((p) => p.id === projectId);
  if (!exists) return false;
  const projectSlotIds = new Set(
    pbStore.slots.filter((s) => s.projectId === projectId).map((s) => s.id)
  );
  pbStore.projects = pbStore.projects.filter((p) => p.id !== projectId);
  pbStore.types = pbStore.types.filter((t) => t.projectId !== projectId);
  pbStore.slots = pbStore.slots.filter((s) => s.projectId !== projectId);
  pbStore.slotProducts = pbStore.slotProducts.filter(
    (sp) => !projectSlotIds.has(sp.componentSlotId)
  );
  persistPbCoreToDisk();
  return true;
}
