"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  Check,
  Eye,
  EyeOff,
  Lock,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
  Shield,
  ShieldCheck,
  User,
  UserPlus,
} from "lucide-react";

type AdminRole = "Super Admin" | "Admin" | "Moderator";
type ActiveTab = "account" | "permission";
type PermissionAction = "view" | "create" | "edit" | "delete";

interface PermissionModule {
  id: string;
  label: string;
  description: string;
}

type PermissionMatrix = Record<string, Record<PermissionAction, boolean>>;

const PERMISSION_MODULES: PermissionModule[] = [
  { id: "dashboard", label: "Dashboard & Analytics", description: "KPIs, sales map, pick list summary" },
  { id: "orders", label: "Orders", description: "Pending, confirmed, courier & invoices" },
  { id: "products", label: "Products & Combos", description: "Catalog CRUD, pricing & bundles" },
  { id: "categories", label: "Categories & Brands", description: "3-tier hierarchy & brand directory" },
  { id: "stock", label: "Stock & Pick List", description: "Low stock, out of stock & fulfillment" },
  { id: "reminders", label: "Reminder & Note", description: "Reminders, notes, feedback & alerts" },
  { id: "banner-news", label: "Banner & News", description: "Home hero banners & topbar marquee" },
  { id: "statistics", label: "Statistics & Coupons", description: "Coupons, flash sales & reports" },
  { id: "transactions", label: "Transactions & Ledger", description: "Payment verification & audit logs" },
  { id: "admin-users", label: "Admin & User Control", description: "Manage staff accounts & permissions" },
  { id: "settings", label: "Settings", description: "Storefront config & security rules" },
];

const ACTIONS: { key: PermissionAction; label: string }[] = [
  { key: "view", label: "View" },
  { key: "create", label: "Create" },
  { key: "edit", label: "Edit" },
  { key: "delete", label: "Delete" },
];

function buildPermissionsForRole(role: AdminRole): PermissionMatrix {
  const matrix: PermissionMatrix = {};
  for (const mod of PERMISSION_MODULES) {
    if (role === "Super Admin") {
      matrix[mod.id] = { view: true, create: true, edit: true, delete: true };
    } else if (role === "Admin") {
      const restricted = mod.id === "admin-users" || mod.id === "settings";
      matrix[mod.id] = {
        view: true,
        create: !restricted,
        edit: !restricted,
        delete: mod.id === "reminders" || mod.id === "banner-news",
      };
    } else {
      const moderatorAllowed = [
        "dashboard",
        "orders",
        "products",
        "stock",
        "reminders",
        "banner-news",
      ].includes(mod.id);
      matrix[mod.id] = {
        view: moderatorAllowed,
        create: mod.id === "reminders",
        edit: mod.id === "orders" || mod.id === "reminders",
        delete: false,
      };
    }
  }
  return matrix;
}

const ROLE_META: Record<
  AdminRole,
  { badge: string; ring: string; description: string }
> = {
  "Super Admin": {
    badge: "bg-[#822DFF] text-white",
    ring: "border-[#822DFF] bg-violet-50/60",
    description: "Unrestricted access across all modules, users & security.",
  },
  Admin: {
    badge: "bg-[#FF00FF] text-white",
    ring: "border-[#FF00FF] bg-fuchsia-50/50",
    description: "Full operational control except super-admin settings.",
  },
  Moderator: {
    badge: "bg-[#1877F2] text-white",
    ring: "border-[#1877F2] bg-blue-50/60",
    description: "Day-to-day order, stock, reminder & content handling.",
  },
};

function getPasswordStrength(pw: string): {
  label: string;
  score: number;
  color: string;
} {
  if (!pw) return { label: "", score: 0, color: "bg-slate-200" };
  let score = 0;
  if (pw.length >= 8) score += 1;
  if (/[A-Z]/.test(pw)) score += 1;
  if (/[0-9]/.test(pw)) score += 1;
  if (/[^A-Za-z0-9]/.test(pw)) score += 1;
  if (score <= 1) return { label: "Weak", score, color: "bg-red-500" };
  if (score === 2) return { label: "Fair", score, color: "bg-amber-500" };
  if (score === 3) return { label: "Good", score, color: "bg-sky-500" };
  return { label: "Strong", score, color: "bg-[#25D366]" };
}

// TODO: Replace prefill/submit mock state with /api/admin/users endpoints.
export const AddEditAdminUserContent: React.FC = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const editId = searchParams.get("edit");
  const isEditMode = Boolean(editId);

  const [activeTab, setActiveTab] = useState<ActiveTab>("account");
  const [isActive, setIsActive] = useState(true);
  const [frontView, setFrontView] = useState(true);
  const [requirePasswordReset, setRequirePasswordReset] = useState(true);

  const [firstName, setFirstName] = useState(isEditMode ? "Mainul" : "");
  const [lastName, setLastName] = useState(isEditMode ? "Islam Tuhin" : "");
  const [email, setEmail] = useState(
    isEditMode ? "tuhin.admin@circuitpointbd.com" : ""
  );
  const [address, setAddress] = useState(
    isEditMode ? "হামদর্দ মোড়, তাহেরপুর, সুন্দরগঞ্জ, গাইবান্ধা" : ""
  );
  const [phone, setPhone] = useState(isEditMode ? "01652145236" : "");
  const [altPhone, setAltPhone] = useState("");
  const [role, setRole] = useState<AdminRole>(
    isEditMode ? "Super Admin" : "Moderator"
  );
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [permissions, setPermissions] = useState<PermissionMatrix>(() =>
    buildPermissionsForRole(isEditMode ? "Super Admin" : "Moderator")
  );
  const [error, setError] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const pwStrength = useMemo(() => getPasswordStrength(password), [password]);

  const avatarInitials = useMemo(() => {
    const first = firstName.trim()[0] ?? "";
    const last = lastName.trim()[0] ?? "";
    return (first + last).toUpperCase() || "AU";
  }, [firstName, lastName]);

  const totalEnabledPermissions = useMemo(() => {
    let count = 0;
    for (const mod of PERMISSION_MODULES) {
      for (const act of ACTIONS) {
        if (permissions[mod.id]?.[act.key]) count += 1;
      }
    }
    return count;
  }, [permissions]);

  const totalPossiblePermissions = PERMISSION_MODULES.length * ACTIONS.length;

  const handleRoleSelect = (nextRole: AdminRole) => {
    setRole(nextRole);
    setPermissions(buildPermissionsForRole(nextRole));
  };

  const togglePermission = (moduleId: string, action: PermissionAction) => {
    setPermissions((prev) => ({
      ...prev,
      [moduleId]: {
        ...prev[moduleId],
        [action]: !prev[moduleId]?.[action],
      },
    }));
  };

  const toggleModuleAll = (moduleId: string) => {
    const row = permissions[moduleId];
    const allChecked = ACTIONS.every((a) => row?.[a.key]);
    setPermissions((prev) => ({
      ...prev,
      [moduleId]: {
        view: !allChecked,
        create: !allChecked,
        edit: !allChecked,
        delete: !allChecked,
      },
    }));
  };

  const clearAllPermissions = () => {
    const empty: PermissionMatrix = {};
    for (const mod of PERMISSION_MODULES) {
      empty[mod.id] = { view: false, create: false, edit: false, delete: false };
    }
    setPermissions(empty);
  };

  const handleReset = () => {
    setFirstName("");
    setLastName("");
    setEmail("");
    setAddress("");
    setPhone("");
    setAltPhone("");
    setRole("Moderator");
    setPassword("");
    setConfirmPassword("");
    setIsActive(true);
    setFrontView(true);
    setRequirePasswordReset(true);
    setPermissions(buildPermissionsForRole("Moderator"));
    setError(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!firstName.trim() || !lastName.trim()) {
      setActiveTab("account");
      setError("First Name and Last Name are required.");
      return;
    }
    if (!email.trim() || !email.includes("@")) {
      setActiveTab("account");
      setError("Please enter a valid authentication email address.");
      return;
    }
    if (!address.trim()) {
      setActiveTab("account");
      setError("Full address is required.");
      return;
    }
    if (!phone.trim()) {
      setActiveTab("account");
      setError("Active phone number is required.");
      return;
    }
    if (!isEditMode) {
      if (password.length < 8) {
        setActiveTab("account");
        setError("Password must be at least 8 characters long.");
        return;
      }
      if (password !== confirmPassword) {
        setActiveTab("account");
        setError("Password and Confirm Password do not match.");
        return;
      }
    } else if (password && password !== confirmPassword) {
      setActiveTab("account");
      setError("New Password and Confirm Password do not match.");
      return;
    }

    const msg = isEditMode
      ? `Updated ${firstName.trim()} ${lastName.trim()} (${role}) — local preview`
      : `Created ${firstName.trim()} ${lastName.trim()} (${role}) — local preview`;
    setToast(msg);
    window.setTimeout(() => {
      router.push("/admin-users");
    }, 1100);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-[960px] mx-auto space-y-5 pb-10"
    >
      {/* Toast */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-[60] flex items-center gap-2 bg-[#0C3B79] text-white text-[13px] font-medium px-4 py-2.5 rounded-[6px] shadow-lg border border-[#1877F2]">
          <Check className="w-4 h-4 text-[#25D366]" />
          <span>{toast}</span>
        </div>
      )}

      {/* Back Link */}
      <div className="flex items-center justify-between gap-3">
        <Link
          href="/admin-users"
          className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#475569] hover:text-[#1877F2] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Admin / Moderator List</span>
        </Link>
        {isEditMode && (
          <span className="text-[12px] font-medium text-[#64748B] bg-white border border-[#CBD5E1] px-2.5 py-1 rounded-full">
            Editing ID: {editId}
          </span>
        )}
      </div>

      {/* Main Card Container */}
      <div className="bg-white rounded-[8px] border border-[#CBD5E1] shadow-sm overflow-hidden">
        {/* Header Bar */}
        <div className="px-5 sm:px-8 pt-6 pb-5 border-b border-[#E2E8F0] bg-[#F8FAFC]">
          <div className="flex flex-col items-center text-center gap-1.5">
            <div className="inline-flex items-center justify-center gap-2 h-[44px] px-8 rounded-full bg-[#1877F2] text-white font-bold text-[18px] shadow-sm">
              <UserPlus className="w-5 h-5" />
              <span>{isEditMode ? "Edit User" : "Create User"}</span>
            </div>
            <p className="text-[13px] text-[#64748B]">
              Manage admin &amp; moderator accounts, credentials, and module permissions
            </p>
          </div>

          {/* Tabs & Status Toggles Row */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            {/* Account / Permission Tabs */}
            <div className="inline-flex items-center gap-2">
              <button
                type="button"
                onClick={() => setActiveTab("account")}
                className={`h-[38px] px-6 rounded-full border text-[13.5px] font-semibold flex items-center gap-2 cursor-pointer transition-colors ${
                  activeTab === "account"
                    ? "bg-[#1877F2] border-[#1877F2] text-white shadow-xs"
                    : "bg-white border-[#1877F2] text-[#1877F2] hover:bg-blue-50"
                }`}
              >
                <User className="w-4 h-4" />
                <span>Account</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("permission")}
                className={`h-[38px] px-6 rounded-full border text-[13.5px] font-semibold flex items-center gap-2 cursor-pointer transition-colors ${
                  activeTab === "permission"
                    ? "bg-[#1877F2] border-[#1877F2] text-white shadow-xs"
                    : "bg-white border-[#1877F2] text-[#1877F2] hover:bg-blue-50"
                }`}
              >
                <Shield className="w-4 h-4" />
                <span>Permission</span>
                <span
                  className={`text-[11px] px-1.5 py-0.5 rounded-full ${
                    activeTab === "permission"
                      ? "bg-white/20 text-white"
                      : "bg-blue-50 text-[#1877F2]"
                  }`}
                >
                  {totalEnabledPermissions}/{totalPossiblePermissions}
                </span>
              </button>
            </div>

            {/* Right Toggles */}
            <div className="flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => setFrontView((v) => !v)}
                className="flex items-center gap-2 text-[13px] font-medium text-[#334155] cursor-pointer"
                aria-pressed={frontView}
              >
                <span>Front View:</span>
                <span
                  className={`relative inline-flex h-[26px] w-[52px] items-center rounded-full border transition-colors ${
                    frontView
                      ? "bg-white border-slate-300"
                      : "bg-slate-100 border-slate-200"
                  }`}
                >
                  <span
                    className={`inline-block h-[20px] w-[20px] rounded-full transition-transform ${
                      frontView
                        ? "translate-x-[28px] bg-[#25D366]"
                        : "translate-x-[3px] bg-[#9CA3AF]"
                    }`}
                  />
                </span>
              </button>

              <button
                type="button"
                onClick={() => setIsActive((v) => !v)}
                className="flex items-center gap-2 text-[13px] font-medium text-[#334155] cursor-pointer"
                aria-pressed={isActive}
              >
                <span>{isActive ? "Active" : "Inactive"}</span>
                <span
                  className={`relative inline-flex h-[28px] w-[56px] items-center rounded-full border transition-colors ${
                    isActive
                      ? "bg-white border-slate-300"
                      : "bg-slate-100 border-slate-200"
                  }`}
                >
                  <span
                    className={`inline-block h-[22px] w-[22px] rounded-full transition-transform ${
                      isActive
                        ? "translate-x-[30px] bg-[#25D366]"
                        : "translate-x-[3px] bg-red-500"
                    }`}
                  />
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Error Banner */}
        {error && (
          <div className="mx-5 sm:mx-8 mt-5 rounded-[6px] border border-red-200 bg-red-50 px-4 py-2.5 text-[13px] font-medium text-red-700">
            {error}
          </div>
        )}

        {/* Body */}
        <div className="p-5 sm:p-8 bg-[#F9FAFB]">
          {activeTab === "account" ? (
            <div className="space-y-6">
              {/* Live Profile Summary Strip */}
              <div className="flex flex-wrap items-center gap-4 bg-white border border-[#E2E8F0] rounded-[6px] p-4">
                <div className="w-12 h-12 rounded-full border-2 border-[#28A8E7] bg-[#0C3B79] text-white font-bold text-[15px] flex items-center justify-center shrink-0">
                  {avatarInitials}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-[15px] font-bold text-[#0F172A] truncate">
                    {`${firstName} ${lastName}`.trim() || "New Staff Member"}
                  </div>
                  <div className="text-[12px] text-[#64748B] truncate">
                    {email.trim() || "Authentication email not set"}
                  </div>
                </div>
                <span
                  className={`inline-flex items-center h-[28px] px-4 rounded-full text-[12px] font-semibold ${ROLE_META[role].badge}`}
                >
                  {role}
                </span>
              </div>

              {/* Section 1: Personal Information */}
              <section className="bg-white border border-[#E2E8F0] rounded-[6px] p-5 space-y-4">
                <h2 className="text-[14px] font-bold text-[#0F172A] border-b border-[#E2E8F0] pb-2 flex items-center gap-2">
                  <User className="w-4 h-4 text-[#1877F2]" />
                  <span>Personal Information</span>
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[13px] font-semibold text-[#334155] mb-1">
                      First Name <span className="text-[#FF3300]">*</span>
                    </label>
                    <input
                      type="text"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="e.g. Mainul"
                      className="w-full h-[44px] px-3.5 rounded-[5px] border border-[#CBD5E1] bg-white text-[14px] text-[#0F172A] focus:outline-none focus:border-[#1877F2] focus:ring-2 focus:ring-[#1877F2]/15"
                    />
                    <p className="mt-1 text-[11px] text-[#64748B]">
                      User First Name
                    </p>
                  </div>

                  <div>
                    <label className="block text-[13px] font-semibold text-[#334155] mb-1">
                      Last Name <span className="text-[#FF3300]">*</span>
                    </label>
                    <input
                      type="text"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      placeholder="e.g. Islam Tuhin"
                      className="w-full h-[44px] px-3.5 rounded-[5px] border border-[#CBD5E1] bg-white text-[14px] text-[#0F172A] focus:outline-none focus:border-[#1877F2] focus:ring-2 focus:ring-[#1877F2]/15"
                    />
                    <p className="mt-1 text-[11px] text-[#64748B]">
                      User Last Name
                    </p>
                  </div>
                </div>

                <div>
                  <label className="block text-[13px] font-semibold text-[#334155] mb-1">
                    Email <span className="text-[#FF3300]">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="staff@circuitpointbd.com"
                      className="w-full h-[44px] pl-10 pr-3.5 rounded-[5px] border border-[#CBD5E1] bg-white text-[14px] text-[#0F172A] focus:outline-none focus:border-[#1877F2] focus:ring-2 focus:ring-[#1877F2]/15"
                    />
                  </div>
                  <p className="mt-1 text-[11px] text-[#64748B]">
                    Authentication &amp; login identity
                  </p>
                </div>

                <div>
                  <label className="block text-[13px] font-semibold text-[#334155] mb-1">
                    Address <span className="text-[#FF3300]">*</span>
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="হামদর্দ মোড়, তাহেরপুর, সুন্দরগঞ্জ, গাইবান্ধা"
                      className="w-full h-[44px] pl-10 pr-3.5 rounded-[5px] border border-[#CBD5E1] bg-white text-[14px] text-[#0F172A] focus:outline-none focus:border-[#1877F2] focus:ring-2 focus:ring-[#1877F2]/15"
                    />
                  </div>
                  <p className="mt-1 text-[11px] text-[#64748B]">
                    Full Address (English or Bengali supported)
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[13px] font-semibold text-[#334155] mb-1">
                      Phone <span className="text-[#FF3300]">*</span>
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="01XXXXXXXXX"
                        className="w-full h-[44px] pl-10 pr-3.5 rounded-[5px] border border-[#CBD5E1] bg-white text-[14px] text-[#0F172A] focus:outline-none focus:border-[#1877F2] focus:ring-2 focus:ring-[#1877F2]/15"
                      />
                    </div>
                    <p className="mt-1 text-[11px] text-[#64748B]">
                      Active Phone Number
                    </p>
                  </div>

                  <div>
                    <label className="block text-[13px] font-semibold text-[#334155] mb-1">
                      Alt. Phone
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="tel"
                        value={altPhone}
                        onChange={(e) => setAltPhone(e.target.value)}
                        placeholder="Optional backup number"
                        className="w-full h-[44px] pl-10 pr-3.5 rounded-[5px] border border-[#CBD5E1] bg-white text-[14px] text-[#0F172A] focus:outline-none focus:border-[#1877F2] focus:ring-2 focus:ring-[#1877F2]/15"
                      />
                    </div>
                    <p className="mt-1 text-[11px] text-[#64748B]">
                      Secondary contact number
                    </p>
                  </div>
                </div>
              </section>

              {/* Section 2: Role Assignment */}
              <section className="bg-white border border-[#E2E8F0] rounded-[6px] p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-2">
                  <h2 className="text-[14px] font-bold text-[#0F172A] flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#1877F2]" />
                    <span>
                      Role <span className="text-[#FF3300]">*</span>
                    </span>
                  </h2>
                  <button
                    type="button"
                    onClick={() => setActiveTab("permission")}
                    className="text-[12px] font-semibold text-[#1877F2] hover:underline cursor-pointer"
                  >
                    Customize permissions →
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {(["Super Admin", "Admin", "Moderator"] as AdminRole[]).map(
                    (option) => {
                      const selected = role === option;
                      return (
                        <button
                          key={option}
                          type="button"
                          onClick={() => handleRoleSelect(option)}
                          className={`text-left p-4 rounded-[6px] border-2 transition-all cursor-pointer ${
                            selected
                              ? ROLE_META[option].ring
                              : "border-[#E2E8F0] bg-white hover:border-[#CBD5E1]"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 mb-1.5">
                            <span
                              className={`inline-flex items-center h-[24px] px-3 rounded-full text-[11.5px] font-semibold ${ROLE_META[option].badge}`}
                            >
                              {option}
                            </span>
                            {selected && (
                              <span className="w-5 h-5 rounded-full bg-[#25D366] text-white flex items-center justify-center">
                                <Check className="w-3 h-3 stroke-[3]" />
                              </span>
                            )}
                          </div>
                          <p className="text-[12px] text-[#475569] leading-snug">
                            {ROLE_META[option].description}
                          </p>
                        </button>
                      );
                    }
                  )}
                </div>
              </section>

              {/* Section 3: Password & Security */}
              <section className="bg-white border border-[#E2E8F0] rounded-[6px] p-5 space-y-4">
                <h2 className="text-[14px] font-bold text-[#0F172A] border-b border-[#E2E8F0] pb-2 flex items-center gap-2">
                  <Lock className="w-4 h-4 text-[#1877F2]" />
                  <span>Password &amp; Credentials</span>
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[13px] font-semibold text-[#334155] mb-1">
                      {isEditMode ? "New Password (optional)" : "Password"}{" "}
                      {!isEditMode && <span className="text-[#FF3300]">*</span>}
                    </label>
                    <div className="relative">
                      <input
                        type={showPassword ? "text" : "password"}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder={
                          isEditMode
                            ? "Leave blank to keep current"
                            : "Minimum 8 characters"
                        }
                        className="w-full h-[44px] px-3.5 pr-10 rounded-[5px] border border-[#CBD5E1] bg-white text-[14px] text-[#0F172A] focus:outline-none focus:border-[#1877F2] focus:ring-2 focus:ring-[#1877F2]/15"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((s) => !s)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#0F172A] cursor-pointer"
                        aria-label="Toggle password visibility"
                      >
                        {showPassword ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                    {password && (
                      <div className="mt-2 flex items-center gap-2">
                        <div className="flex-1 h-1.5 bg-slate-200 rounded-full overflow-hidden flex gap-0.5">
                          {[1, 2, 3, 4].map((step) => (
                            <div
                              key={step}
                              className={`flex-1 h-full transition-colors ${
                                pwStrength.score >= step
                                  ? pwStrength.color
                                  : "bg-slate-200"
                              }`}
                            />
                          ))}
                        </div>
                        <span className="text-[11px] font-semibold text-[#475569]">
                          {pwStrength.label}
                        </span>
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="block text-[13px] font-semibold text-[#334155] mb-1">
                      Confirm Password{" "}
                      {!isEditMode && <span className="text-[#FF3300]">*</span>}
                    </label>
                    <div className="relative">
                      <input
                        type={showConfirmPassword ? "text" : "password"}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Re-enter password"
                        className="w-full h-[44px] px-3.5 pr-10 rounded-[5px] border border-[#CBD5E1] bg-white text-[14px] text-[#0F172A] focus:outline-none focus:border-[#1877F2] focus:ring-2 focus:ring-[#1877F2]/15"
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword((s) => !s)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#0F172A] cursor-pointer"
                        aria-label="Toggle confirm password visibility"
                      >
                        {showConfirmPassword ? (
                          <EyeOff className="w-4 h-4" />
                        ) : (
                          <Eye className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                    {confirmPassword && password !== confirmPassword && (
                      <p className="mt-1 text-[11px] text-red-600 font-medium">
                        Passwords do not match
                      </p>
                    )}
                  </div>
                </div>

                <label className="inline-flex items-center gap-2 text-[13px] text-[#334155] cursor-pointer pt-1">
                  <input
                    type="checkbox"
                    checked={requirePasswordReset}
                    onChange={(e) => setRequirePasswordReset(e.target.checked)}
                    className="w-4 h-4 accent-[#1877F2]"
                  />
                  <span>Require password change on first login</span>
                </label>
              </section>
            </div>
          ) : (
            /* Permission Tab */
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 bg-white border border-[#E2E8F0] rounded-[6px] p-4">
                <div>
                  <h2 className="text-[15px] font-bold text-[#0F172A]">
                    Set Permissions
                  </h2>
                  <p className="text-[12px] text-[#64748B]">
                    Preset for <strong className="text-[#0F172A]">{role}</strong> —{" "}
                    {totalEnabledPermissions} of {totalPossiblePermissions} enabled
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {(["Super Admin", "Admin", "Moderator"] as AdminRole[]).map(
                    (preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => handleRoleSelect(preset)}
                        className={`h-[30px] px-3 rounded-full text-[11.5px] font-semibold border cursor-pointer transition-colors ${
                          role === preset
                            ? ROLE_META[preset].badge + " border-transparent"
                            : "bg-white border-[#CBD5E1] text-[#475569] hover:bg-slate-50"
                        }`}
                      >
                        {preset}
                      </button>
                    )
                  )}
                  <button
                    type="button"
                    onClick={clearAllPermissions}
                    className="h-[30px] px-3 rounded-full text-[11.5px] font-semibold border border-red-200 text-red-600 hover:bg-red-50 cursor-pointer"
                  >
                    Clear All
                  </button>
                </div>
              </div>

              <div className="bg-white border border-[#E2E8F0] rounded-[6px] overflow-x-auto">
                <table className="w-full min-w-[640px] border-collapse text-left">
                  <thead>
                    <tr className="bg-[#F1F5F9] border-b border-[#E2E8F0] text-[12px] font-bold text-[#475569] uppercase tracking-wider">
                      <th className="py-3 px-4">Module</th>
                      {ACTIONS.map((act) => (
                        <th key={act.key} className="py-3 px-3 text-center w-[82px]">
                          {act.label}
                        </th>
                      ))}
                      <th className="py-3 px-3 text-center w-[72px]">All</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2E8F0]">
                    {PERMISSION_MODULES.map((mod) => {
                      const row = permissions[mod.id] ?? {
                        view: false,
                        create: false,
                        edit: false,
                        delete: false,
                      };
                      const allChecked = ACTIONS.every((a) => row[a.key]);
                      return (
                        <tr
                          key={mod.id}
                          className="hover:bg-[#F8FAFC] transition-colors"
                        >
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
                                onChange={() => togglePermission(mod.id, act.key)}
                                aria-label={`${mod.label} ${act.label}`}
                                className="w-4 h-4 accent-[#1877F2] cursor-pointer"
                              />
                            </td>
                          ))}
                          <td className="py-3 px-3 text-center">
                            <button
                              type="button"
                              onClick={() => toggleModuleAll(mod.id)}
                              className={`h-[24px] px-2.5 rounded text-[11px] font-semibold border cursor-pointer transition-colors ${
                                allChecked
                                  ? "bg-[#1877F2] border-[#1877F2] text-white"
                                  : "bg-white border-[#CBD5E1] text-[#475569] hover:bg-slate-50"
                              }`}
                            >
                              {allChecked ? "All" : "Set"}
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Action Footer */}
        <div className="px-5 sm:px-8 py-4 border-t border-[#E2E8F0] bg-white flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleReset}
            className="h-[40px] px-4 rounded-full border border-[#CBD5E1] text-[#475569] hover:bg-slate-100 text-[13px] font-semibold inline-flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Form</span>
          </button>

          <div className="flex items-center gap-3">
            <Link
              href="/admin-users"
              className="h-[40px] px-5 rounded-full border border-[#CBD5E1] bg-white hover:bg-slate-50 text-[#475569] text-[13px] font-semibold inline-flex items-center"
            >
              Cancel
            </Link>
            <button
              type="submit"
              className="h-[40px] px-7 rounded-full bg-[#1877F2] hover:bg-[#1464CC] text-white text-[13.5px] font-bold shadow-xs cursor-pointer transition-colors"
            >
              {isEditMode ? "Save Changes" : "Create User"}
            </button>
          </div>
        </div>
      </div>
    </form>
  );
};
