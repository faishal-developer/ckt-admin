"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Check,
  ChevronDown,
  ChevronRight,
  Lock,
  Plus,
  RotateCcw,
  Save,
  Search,
  Shield,
  ShieldCheck,
  UserCheck,
  X,
} from "lucide-react";

type PermissionAction = "view" | "create" | "edit" | "delete" | "export";
type ViewMode = "role" | "user";
type AccessFilter = "all" | "full" | "partial" | "none";

interface PermissionModule {
  id: string;
  label: string;
  description: string;
  group: string;
}

type ModulePermissions = Record<PermissionAction, boolean>;
type PermissionMatrix = Record<string, ModulePermissions>;

interface RoleDefinition {
  id: string;
  name: string;
  badgeClass: string;
  description: string;
  isLocked?: boolean;
  userCount: number;
}

interface StaffMember {
  id: string;
  name: string;
  email: string;
  roleId: string;
  initials: string;
  avatarBg: string;
}

const ACTIONS: { key: PermissionAction; label: string }[] = [
  { key: "view", label: "View" },
  { key: "create", label: "Create" },
  { key: "edit", label: "Edit" },
  { key: "delete", label: "Delete" },
  { key: "export", label: "Export" },
];

const PERMISSION_MODULES: PermissionModule[] = [
  // Core & Analytics
  { id: "dashboard", label: "Dashboard Overview", description: "KPIs, sales map, today tasks & summary", group: "Core & Analytics" },
  { id: "search-analytics", label: "Search Analytics", description: "Customer search keyword insights", group: "Core & Analytics" },
  { id: "product-view", label: "Product View Analytics", description: "Traffic & view performance metrics", group: "Core & Analytics" },
  { id: "customer-analytics", label: "Customer Analytics", description: "Retention, cohorts & location stats", group: "Core & Analytics" },

  // Orders & Fulfillment
  { id: "orders", label: "All Orders", description: "Browse, search & filter order records", group: "Orders & Fulfillment" },
  { id: "orders-status", label: "Order Status Actions", description: "Approve, hold, cancel & courier dispatch", group: "Orders & Fulfillment" },
  { id: "pick-list", label: "Pick List & Invoices", description: "Daily product pick list & invoice printing", group: "Orders & Fulfillment" },

  // Catalog & Inventory
  { id: "products", label: "Products", description: "Catalog listing, pricing & visibility", group: "Catalog & Inventory" },
  { id: "combos", label: "Combo / Packages", description: "Bundle creation & package discount rules", group: "Catalog & Inventory" },
  { id: "categories", label: "Categories", description: "3-tier category tree & ordering", group: "Catalog & Inventory" },
  { id: "brands", label: "Brands", description: "Brand directory & logo management", group: "Catalog & Inventory" },
  { id: "stock", label: "Stock & Alerts", description: "Low stock, out of stock & inventory logs", group: "Catalog & Inventory" },

  // Engagement & Content
  { id: "reminders", label: "Reminder & Note", description: "Admin reminders & internal note board", group: "Engagement & Content" },
  { id: "feedback", label: "Customer Feedback", description: "Feedback inbox, status & resolution", group: "Engagement & Content" },
  { id: "home-hero", label: "Home Banner & Videos", description: "Storefront sliding banners & video showcase", group: "Engagement & Content" },
  { id: "hot-news", label: "Topbar Hot News", description: "Scrolling announcement marquee CRUD", group: "Engagement & Content" },
  { id: "promotions", label: "Coupons & Flash Sales", description: "Discount codes & flash sale campaigns", group: "Engagement & Content" },

  // Finance & Administration
  { id: "transactions", label: "Transactions & Ledger", description: "Payment verification & audit notes", group: "Finance & Administration" },
  { id: "admin-users", label: "Admin / Moderator Users", description: "Create, edit, suspend & force logout staff", group: "Finance & Administration" },
  { id: "permissions", label: "Permission Control", description: "Edit RBAC templates & user overrides", group: "Finance & Administration" },
  { id: "settings", label: "General Settings", description: "Site links, appearance & security policies", group: "Finance & Administration" },
];

const MODULE_GROUPS = Array.from(new Set(PERMISSION_MODULES.map((m) => m.group)));

function emptyMatrix(value = false): PermissionMatrix {
  const m: PermissionMatrix = {};
  for (const mod of PERMISSION_MODULES) {
    m[mod.id] = { view: value, create: value, edit: value, delete: value, export: value };
  }
  return m;
}

function buildRolePreset(roleId: string): PermissionMatrix {
  if (roleId === "super-admin") return emptyMatrix(true);
  const m = emptyMatrix(false);
  for (const mod of PERMISSION_MODULES) {
    if (roleId === "admin") {
      const restricted = mod.id === "permissions" || mod.id === "settings";
      m[mod.id] = {
        view: true,
        create: !restricted && mod.id !== "admin-users",
        edit: !restricted,
        delete: ["reminders", "feedback", "home-hero", "hot-news", "combos"].includes(mod.id),
        export: true,
      };
    } else if (roleId === "moderator") {
      const viewAllowed = [
        "dashboard",
        "orders",
        "orders-status",
        "pick-list",
        "products",
        "stock",
        "reminders",
        "feedback",
        "home-hero",
        "hot-news",
      ].includes(mod.id);
      const editAllowed = ["orders-status", "reminders", "feedback"].includes(mod.id);
      const createAllowed = ["reminders", "hot-news"].includes(mod.id);
      m[mod.id] = {
        view: viewAllowed,
        create: createAllowed,
        edit: editAllowed,
        delete: false,
        export: mod.id === "pick-list" || mod.id === "orders",
      };
    }
  }
  return m;
}

const INITIAL_ROLES: RoleDefinition[] = [
  {
    id: "super-admin",
    name: "Super Admin",
    badgeClass: "bg-[#822DFF] text-white",
    description: "Unrestricted full access across every module and security setting.",
    isLocked: true,
    userCount: 1,
  },
  {
    id: "admin",
    name: "Admin",
    badgeClass: "bg-[#FF00FF] text-white",
    description: "Operational management across orders, catalog, content, and reports.",
    userCount: 1,
  },
  {
    id: "moderator",
    name: "Moderator",
    badgeClass: "bg-[#1877F2] text-white",
    description: "Daily order processing, stock checks, reminders, and feedback handling.",
    userCount: 1,
  },
];

// TODO: Replace local mock roles/users/matrices with /api/admin/roles and /api/admin/permissions endpoints.
const STAFF_MEMBERS: StaffMember[] = [
  { id: "adm-001", name: "Mainul Islam Tuhin", email: "tuhin.admin@circuitpointbd.com", roleId: "super-admin", initials: "MT", avatarBg: "bg-sky-600" },
  { id: "adm-002", name: "MD Abdul Kuddus", email: "kuddus.ops@circuitpointbd.com", roleId: "admin", initials: "AK", avatarBg: "bg-fuchsia-600" },
  { id: "adm-003", name: "Farhana Akter", email: "farhana.mod@circuitpointbd.com", roleId: "moderator", initials: "FA", avatarBg: "bg-indigo-600" },
];

export const PermissionsPageContent: React.FC = () => {
  const [viewMode, setViewMode] = useState<ViewMode>("role");
  const [roles, setRoles] = useState<RoleDefinition[]>(INITIAL_ROLES);
  const [selectedRoleId, setSelectedRoleId] = useState<string>("admin");
  const [selectedUserId, setSelectedUserId] = useState<string>("adm-002");

  const [roleMatrices, setRoleMatrices] = useState<Record<string, PermissionMatrix>>({
    "super-admin": buildRolePreset("super-admin"),
    admin: buildRolePreset("admin"),
    moderator: buildRolePreset("moderator"),
  });
  const [userOverrides, setUserOverrides] = useState<Record<string, PermissionMatrix>>({});

  const [search, setSearch] = useState("");
  const [accessFilter, setAccessFilter] = useState<AccessFilter>("all");
  const [collapsedGroups, setCollapsedGroups] = useState<Record<string, boolean>>({});
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // Create custom role modal
  const [isNewRoleOpen, setIsNewRoleOpen] = useState(false);
  const [newRoleName, setNewRoleName] = useState("");
  const [newRoleDesc, setNewRoleDesc] = useState("");

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2800);
  };

  const activeRole = useMemo(
    () => roles.find((r) => r.id === selectedRoleId) ?? roles[0],
    [roles, selectedRoleId]
  );

  const activeUser = useMemo(
    () => STAFF_MEMBERS.find((u) => u.id === selectedUserId) ?? STAFF_MEMBERS[0],
    [selectedUserId]
  );

  const activeUserRole = useMemo(
    () => roles.find((r) => r.id === activeUser.roleId) ?? roles[0],
    [roles, activeUser]
  );

  const isLockedSuperAdmin =
    viewMode === "role" ? Boolean(activeRole.isLocked) : Boolean(activeUserRole.isLocked);

  const activeMatrix: PermissionMatrix = useMemo(() => {
    if (viewMode === "role") {
      return roleMatrices[activeRole.id] ?? emptyMatrix(false);
    }
    return userOverrides[activeUser.id] ?? roleMatrices[activeUser.roleId] ?? emptyMatrix(false);
  }, [viewMode, roleMatrices, activeRole.id, userOverrides, activeUser.id, activeUser.roleId]);

  const isUsingUserOverride = viewMode === "user" && Boolean(userOverrides[activeUser.id]);

  const totalEnabled = useMemo(() => {
    let n = 0;
    for (const mod of PERMISSION_MODULES) {
      const row = activeMatrix[mod.id];
      if (!row) continue;
      for (const act of ACTIONS) {
        if (row[act.key]) n += 1;
      }
    }
    return n;
  }, [activeMatrix]);

  const totalPossible = PERMISSION_MODULES.length * ACTIONS.length;

  const updateCurrentMatrix = (updater: (current: PermissionMatrix) => PermissionMatrix) => {
    if (isLockedSuperAdmin) return;
    setHasUnsavedChanges(true);
    if (viewMode === "role") {
      setRoleMatrices((prev) => ({
        ...prev,
        [activeRole.id]: updater(prev[activeRole.id] ?? emptyMatrix(false)),
      }));
    } else {
      setUserOverrides((prev) => {
        const base = prev[activeUser.id] ?? roleMatrices[activeUser.roleId] ?? emptyMatrix(false);
        return {
          ...prev,
          [activeUser.id]: updater(base),
        };
      });
    }
  };

  const togglePermission = (moduleId: string, action: PermissionAction) => {
    updateCurrentMatrix((curr) => ({
      ...curr,
      [moduleId]: {
        ...curr[moduleId],
        [action]: !curr[moduleId]?.[action],
      },
    }));
  };

  const toggleModuleAll = (moduleId: string) => {
    updateCurrentMatrix((curr) => {
      const row = curr[moduleId];
      const allOn = ACTIONS.every((a) => row?.[a.key]);
      return {
        ...curr,
        [moduleId]: {
          view: !allOn,
          create: !allOn,
          edit: !allOn,
          delete: !allOn,
          export: !allOn,
        },
      };
    });
  };

  const toggleGroupAll = (groupName: string) => {
    const mods = PERMISSION_MODULES.filter((m) => m.group === groupName);
    const allOn = mods.every((m) => ACTIONS.every((a) => activeMatrix[m.id]?.[a.key]));
    updateCurrentMatrix((curr) => {
      const next = { ...curr };
      for (const m of mods) {
        next[m.id] = {
          view: !allOn,
          create: !allOn,
          edit: !allOn,
          delete: !allOn,
          export: !allOn,
        };
      }
      return next;
    });
  };

  const applyQuickAction = (kind: "grant-all" | "view-only" | "revoke-all") => {
    updateCurrentMatrix(() => {
      const next = emptyMatrix(false);
      for (const mod of PERMISSION_MODULES) {
        if (kind === "grant-all") {
          next[mod.id] = { view: true, create: true, edit: true, delete: true, export: true };
        } else if (kind === "view-only") {
          next[mod.id] = { view: true, create: false, edit: false, delete: false, export: false };
        }
      }
      return next;
    });
  };

  const handleReset = () => {
    if (viewMode === "role") {
      setRoleMatrices((prev) => ({
        ...prev,
        [activeRole.id]: buildRolePreset(activeRole.id),
      }));
      showToast(`Reset ${activeRole.name} permissions to defaults`);
    } else {
      setUserOverrides((prev) => {
        const next = { ...prev };
        delete next[activeUser.id];
        return next;
      });
      showToast(`Cleared custom override for ${activeUser.name}`);
    }
    setHasUnsavedChanges(false);
  };

  const handleSave = () => {
    setHasUnsavedChanges(false);
    const target = viewMode === "role" ? activeRole.name : activeUser.name;
    showToast(`Saved permissions for ${target} (local preview)`);
  };

  const handleCreateRole = (e: React.FormEvent) => {
    e.preventDefault();
    const name = newRoleName.trim();
    if (!name) return;
    const id = `custom-${Date.now()}`;
    const created: RoleDefinition = {
      id,
      name,
      badgeClass: "bg-[#0C3B79] text-white",
      description: newRoleDesc.trim() || "Custom operational role template.",
      userCount: 0,
    };
    setRoles((prev) => [...prev, created]);
    setRoleMatrices((prev) => ({ ...prev, [id]: buildRolePreset("moderator") }));
    setSelectedRoleId(id);
    setViewMode("role");
    setNewRoleName("");
    setNewRoleDesc("");
    setIsNewRoleOpen(false);
    showToast(`Created role "${name}"`);
  };

  const filteredModules = useMemo(() => {
    const q = search.trim().toLowerCase();
    return PERMISSION_MODULES.filter((mod) => {
      const matchQuery =
        !q ||
        mod.label.toLowerCase().includes(q) ||
        mod.description.toLowerCase().includes(q) ||
        mod.group.toLowerCase().includes(q);
      if (!matchQuery) return false;
      const row = activeMatrix[mod.id];
      const count = ACTIONS.filter((a) => row?.[a.key]).length;
      if (accessFilter === "full") return count === ACTIONS.length;
      if (accessFilter === "partial") return count > 0 && count < ACTIONS.length;
      if (accessFilter === "none") return count === 0;
      return true;
    });
  }, [search, accessFilter, activeMatrix]);

  return (
    <div className="w-full max-w-[1180px] mx-auto space-y-5 pb-12">
      {/* Toast */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-[60] flex items-center gap-2 bg-[#0C3B79] text-white text-[13px] font-medium px-4 py-2.5 rounded-[6px] shadow-lg border border-[#1877F2]">
          <Check className="w-4 h-4 text-[#25D366]" />
          <span>{toast}</span>
        </div>
      )}

      {/* Breadcrumb Back Link */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Link
          href="/admin-users"
          className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#475569] hover:text-[#1877F2] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Admin / Moderator</span>
        </Link>

        <div className="inline-flex items-center gap-2 text-[12px] font-semibold text-[#334155] bg-white border border-[#CBD5E1] px-3 py-1 rounded-full">
          <ShieldCheck className="w-3.5 h-3.5 text-[#1877F2]" />
          <span>
            {totalEnabled} / {totalPossible} Permissions Enabled
          </span>
        </div>
      </div>

      {/* Header Card */}
      <div className="bg-white rounded-[8px] border border-[#E2E8F0] shadow-xs p-4 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-[20px] sm:text-[23px] font-bold text-[#1877F2] tracking-tight flex items-center gap-2">
              <Shield className="w-5 h-5" />
              <span>Role &amp; Permission Control</span>
            </h1>
            <p className="text-[13px] text-[#64748B] mt-0.5">
              Configure module-level access for admin &amp; moderator roles or individual staff overrides.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setIsNewRoleOpen(true)}
              className="h-[38px] px-4 rounded-full border border-[#1877F2] text-[#1877F2] bg-white hover:bg-blue-50 text-[13px] font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>New Role</span>
            </button>

            <button
              type="button"
              onClick={handleReset}
              disabled={isLockedSuperAdmin}
              className="h-[38px] px-4 rounded-full border border-[#CBD5E1] text-[#475569] bg-white hover:bg-slate-50 disabled:opacity-45 text-[13px] font-semibold inline-flex items-center gap-1.5 cursor-pointer disabled:cursor-not-allowed transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{viewMode === "user" ? "Reset to Role" : "Reset"}</span>
            </button>

            <button
              type="button"
              onClick={handleSave}
              disabled={isLockedSuperAdmin}
              className="h-[38px] px-5 rounded-full bg-[#1877F2] hover:bg-[#1464CC] disabled:opacity-45 text-white text-[13px] font-semibold inline-flex items-center gap-1.5 shadow-xs cursor-pointer disabled:cursor-not-allowed transition-colors"
            >
              <Save className="w-4 h-4" />
              <span>Save Changes</span>
            </button>
          </div>
        </div>

        {/* Mode Switcher */}
        <div className="pt-3 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex rounded-full bg-[#F1F5F9] p-1 border border-[#E2E8F0]">
            <button
              type="button"
              onClick={() => setViewMode("role")}
              className={`h-[32px] px-5 rounded-full text-[13px] font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                viewMode === "role"
                  ? "bg-[#1877F2] text-white shadow-xs"
                  : "text-[#475569] hover:text-[#0F172A]"
              }`}
            >
              <Shield className="w-3.5 h-3.5" />
              <span>By Role</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("user")}
              className={`h-[32px] px-5 rounded-full text-[13px] font-semibold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                viewMode === "user"
                  ? "bg-[#1877F2] text-white shadow-xs"
                  : "text-[#475569] hover:text-[#0F172A]"
              }`}
            >
              <UserCheck className="w-3.5 h-3.5" />
              <span>By User</span>
            </button>
          </div>

          {hasUnsavedChanges && (
            <span className="text-[12px] font-semibold text-amber-700 bg-amber-50 border border-amber-200 px-3 py-1 rounded-full">
              Unsaved changes pending
            </span>
          )}
        </div>
      </div>

      {/* Role or User Selector Strip */}
      {viewMode === "role" ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {roles.map((r) => {
            const selected = r.id === activeRole.id;
            return (
              <button
                key={r.id}
                type="button"
                onClick={() => setSelectedRoleId(r.id)}
                className={`text-left rounded-[8px] border-2 p-4 bg-white transition-all cursor-pointer ${
                  selected
                    ? "border-[#1877F2] shadow-sm ring-2 ring-[#1877F2]/10"
                    : "border-[#E2E8F0] hover:border-[#CBD5E1]"
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span
                    className={`inline-flex items-center h-[24px] px-3 rounded-full text-[11.5px] font-semibold ${r.badgeClass}`}
                  >
                    {r.name}
                  </span>
                  <span className="text-[11.5px] font-medium text-[#64748B] flex items-center gap-1">
                    {r.isLocked && <Lock className="w-3 h-3 text-[#822DFF]" />}
                    {r.userCount} {r.userCount === 1 ? "user" : "users"}
                  </span>
                </div>
                <p className="text-[12px] text-[#475569] leading-snug">
                  {r.description}
                </p>
              </button>
            );
          })}
        </div>
      ) : (
        <div className="bg-white rounded-[8px] border border-[#E2E8F0] p-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2.5">
            {STAFF_MEMBERS.map((u) => {
              const selected = u.id === activeUser.id;
              const hasOverride = Boolean(userOverrides[u.id]);
              return (
                <button
                  key={u.id}
                  type="button"
                  onClick={() => setSelectedUserId(u.id)}
                  className={`flex items-center gap-2.5 pl-2 pr-4 py-1.5 rounded-full border text-left cursor-pointer transition-colors ${
                    selected
                      ? "bg-blue-50 border-[#1877F2] text-[#0F172A]"
                      : "bg-white border-[#CBD5E1] text-[#334155] hover:bg-slate-50"
                  }`}
                >
                  <span
                    className={`w-7 h-7 rounded-full text-white text-[11px] font-bold flex items-center justify-center ${u.avatarBg}`}
                  >
                    {u.initials}
                  </span>
                  <span className="text-[13px] font-semibold">{u.name}</span>
                  {hasOverride && (
                    <span className="text-[10px] font-bold bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded-full">
                      Custom
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="text-[12px] text-[#64748B]">
            Inherits:{" "}
            <span
              className={`inline-flex items-center h-[22px] px-2.5 rounded-full text-[11px] font-semibold ${activeUserRole.badgeClass}`}
            >
              {activeUserRole.name}
            </span>
            {isUsingUserOverride && (
              <span className="ml-2 text-amber-700 font-semibold">
                (Override active)
              </span>
            )}
          </div>
        </div>
      )}

      {/* Locked Super Admin Notice */}
      {isLockedSuperAdmin && (
        <div className="rounded-[6px] border border-violet-200 bg-violet-50 px-4 py-2.5 text-[12.5px] font-medium text-violet-900 flex items-center gap-2">
          <Lock className="w-4 h-4 text-[#822DFF] shrink-0" />
          <span>
            <strong>Super Admin</strong> has permanently locked full access across all modules to prevent accidental lockout.
          </span>
        </div>
      )}

      {/* Search & Filter Toolbar */}
      <div className="bg-white rounded-[8px] border border-[#E2E8F0] p-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5 flex-1 min-w-[240px]">
          <div className="relative flex-1 min-w-[200px] max-w-[340px]">
            <Search className="w-4 h-4 text-[#94A3B8] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search module or permission..."
              className="w-full h-[36px] pl-9 pr-3 rounded-full border border-[#CBD5E1] text-[13px] bg-[#F8FAFC] focus:outline-none focus:bg-white focus:border-[#1877F2]"
            />
          </div>

          <div className="inline-flex items-center gap-1.5 flex-wrap">
            {(
              [
                { key: "all", label: "All" },
                { key: "full", label: "Full" },
                { key: "partial", label: "Partial" },
                { key: "none", label: "No Access" },
              ] as { key: AccessFilter; label: string }[]
            ).map((f) => (
              <button
                key={f.key}
                type="button"
                onClick={() => setAccessFilter(f.key)}
                className={`h-[30px] px-3 rounded-full text-[12px] font-semibold border cursor-pointer transition-colors ${
                  accessFilter === f.key
                    ? "bg-[#1877F2] border-[#1877F2] text-white"
                    : "bg-white border-[#CBD5E1] text-[#475569] hover:bg-slate-50"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <button
            type="button"
            disabled={isLockedSuperAdmin}
            onClick={() => applyQuickAction("grant-all")}
            className="h-[30px] px-3 rounded-full text-[11.5px] font-semibold border border-emerald-300 text-emerald-700 bg-emerald-50 hover:bg-emerald-100 disabled:opacity-45 cursor-pointer disabled:cursor-not-allowed"
          >
            Grant All
          </button>
          <button
            type="button"
            disabled={isLockedSuperAdmin}
            onClick={() => applyQuickAction("view-only")}
            className="h-[30px] px-3 rounded-full text-[11.5px] font-semibold border border-blue-200 text-[#1877F2] bg-blue-50 hover:bg-blue-100 disabled:opacity-45 cursor-pointer disabled:cursor-not-allowed"
          >
            View Only
          </button>
          <button
            type="button"
            disabled={isLockedSuperAdmin}
            onClick={() => applyQuickAction("revoke-all")}
            className="h-[30px] px-3 rounded-full text-[11.5px] font-semibold border border-red-200 text-red-600 bg-red-50 hover:bg-red-100 disabled:opacity-45 cursor-pointer disabled:cursor-not-allowed"
          >
            Revoke All
          </button>
        </div>
      </div>

      {/* Grouped Permission Matrix */}
      <div className="space-y-3">
        {MODULE_GROUPS.map((groupName) => {
          const mods = filteredModules.filter((m) => m.group === groupName);
          if (mods.length === 0) return null;

          const allGroupMods = PERMISSION_MODULES.filter((m) => m.group === groupName);
          const groupEnabled = allGroupMods.reduce(
            (sum, m) => sum + ACTIONS.filter((a) => activeMatrix[m.id]?.[a.key]).length,
            0
          );
          const groupTotal = allGroupMods.length * ACTIONS.length;
          const isCollapsed = Boolean(collapsedGroups[groupName]);
          const allGroupChecked = groupEnabled === groupTotal;

          return (
            <div
              key={groupName}
              className="bg-white rounded-[8px] border border-[#E2E8F0] shadow-xs overflow-hidden"
            >
              {/* Group Header */}
              <div className="px-4 py-3 bg-[#F8FAFC] border-b border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() =>
                    setCollapsedGroups((prev) => ({
                      ...prev,
                      [groupName]: !prev[groupName],
                    }))
                  }
                  className="flex items-center gap-2 text-[14px] font-bold text-[#0F172A] cursor-pointer"
                >
                  {isCollapsed ? (
                    <ChevronRight className="w-4 h-4 text-[#64748B]" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-[#64748B]" />
                  )}
                  <span>{groupName}</span>
                  <span className="text-[11px] font-semibold bg-white border border-[#CBD5E1] text-[#475569] px-2 py-0.5 rounded-full">
                    {groupEnabled}/{groupTotal}
                  </span>
                </button>

                <button
                  type="button"
                  disabled={isLockedSuperAdmin}
                  onClick={() => toggleGroupAll(groupName)}
                  className={`h-[26px] px-3 rounded-full text-[11px] font-semibold border cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed transition-colors ${
                    allGroupChecked
                      ? "bg-[#25D366] border-[#25D366] text-white"
                      : "bg-white border-[#CBD5E1] text-[#475569] hover:bg-slate-100"
                  }`}
                >
                  {allGroupChecked ? "All Enabled" : "Enable Group"}
                </button>
              </div>

              {!isCollapsed && (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[700px] border-collapse text-left">
                    <thead>
                      <tr className="border-b border-[#E2E8F0] text-[11.5px] font-bold text-[#64748B] uppercase tracking-wider bg-white">
                        <th className="py-2.5 px-4">Module</th>
                        {ACTIONS.map((act) => (
                          <th key={act.key} className="py-2.5 px-3 text-center w-[80px]">
                            {act.label}
                          </th>
                        ))}
                        <th className="py-2.5 px-3 text-center w-[76px]">All</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2E8F0]">
                      {mods.map((mod) => {
                        const row = activeMatrix[mod.id] ?? {
                          view: false,
                          create: false,
                          edit: false,
                          delete: false,
                          export: false,
                        };
                        const allRowChecked = ACTIONS.every((a) => row[a.key]);
                        return (
                          <tr key={mod.id} className="hover:bg-[#F8FAFC] transition-colors">
                            <td className="py-3 px-4">
                              <div className="text-[13.5px] font-semibold text-[#0F172A]">
                                {mod.label}
                              </div>
                              <div className="text-[11.5px] text-[#64748B]">
                                {mod.description}
                              </div>
                            </td>
                            {ACTIONS.map((act) => (
                              <td key={act.key} className="py-3 px-3 text-center">
                                <input
                                  type="checkbox"
                                  checked={Boolean(row[act.key])}
                                  disabled={isLockedSuperAdmin}
                                  onChange={() => togglePermission(mod.id, act.key)}
                                  aria-label={`${mod.label} ${act.label}`}
                                  className="w-4 h-4 accent-[#1877F2] cursor-pointer disabled:cursor-not-allowed disabled:opacity-60"
                                />
                              </td>
                            ))}
                            <td className="py-3 px-3 text-center">
                              <button
                                type="button"
                                disabled={isLockedSuperAdmin}
                                onClick={() => toggleModuleAll(mod.id)}
                                className={`h-[24px] px-2.5 rounded-full text-[11px] font-semibold border cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed transition-colors ${
                                  allRowChecked
                                    ? "bg-[#1877F2] border-[#1877F2] text-white"
                                    : "bg-white border-[#CBD5E1] text-[#475569] hover:bg-slate-50"
                                }`}
                              >
                                {allRowChecked ? "All" : "Set"}
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          );
        })}

        {filteredModules.length === 0 && (
          <div className="bg-white rounded-[8px] border border-[#E2E8F0] p-10 text-center text-[13.5px] text-[#64748B]">
            No modules match your current search or filter.
          </div>
        )}
      </div>

      {/* Create Custom Role Modal */}
      {isNewRoleOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[1px] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-[420px] bg-white rounded-[8px] border border-[#E2E8F0] shadow-xl overflow-hidden">
            <div className="px-5 py-3.5 border-b border-[#E2E8F0] bg-[#F9FAFB] flex items-center justify-between">
              <h2 className="text-[15px] font-bold text-[#0F172A]">
                Create Custom Role
              </h2>
              <button
                type="button"
                onClick={() => setIsNewRoleOpen(false)}
                className="p-1 rounded hover:bg-slate-200 text-[#64748B] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleCreateRole} className="p-5 space-y-4">
              <div>
                <label className="block text-[12.5px] font-semibold text-[#334155] mb-1">
                  Role Name <span className="text-[#FF3300]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={newRoleName}
                  onChange={(e) => setNewRoleName(e.target.value)}
                  placeholder="e.g. Order Manager"
                  className="w-full h-[38px] px-3 rounded-[5px] border border-[#CBD5E1] text-[13.5px] focus:outline-none focus:border-[#1877F2]"
                />
              </div>
              <div>
                <label className="block text-[12.5px] font-semibold text-[#334155] mb-1">
                  Description
                </label>
                <textarea
                  rows={2}
                  value={newRoleDesc}
                  onChange={(e) => setNewRoleDesc(e.target.value)}
                  placeholder="Brief summary of responsibilities..."
                  className="w-full px-3 py-2 rounded-[5px] border border-[#CBD5E1] text-[13px] focus:outline-none focus:border-[#1877F2]"
                />
              </div>
              <div className="pt-2 flex justify-end gap-2 border-t border-[#E2E8F0]">
                <button
                  type="button"
                  onClick={() => setIsNewRoleOpen(false)}
                  className="h-[36px] px-4 rounded-full border border-[#CBD5E1] text-[13px] font-medium text-[#475569] hover:bg-slate-100 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="h-[36px] px-5 rounded-full bg-[#1877F2] hover:bg-[#1464CC] text-white text-[13px] font-semibold cursor-pointer"
                >
                  Create Role
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
