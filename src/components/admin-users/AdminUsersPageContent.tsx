"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Eye,
  LogOut,
  Mail,
  MapPin,
  MessageCircle,
  MoreVertical,
  Pencil,
  Phone,
  Plus,
  ShieldCheck,
  X,
} from "lucide-react";

type AdminRole = "Super Admin" | "Admin" | "Moderator";
type AccountStatus = "Active" | "Inactive" | "Suspended";

interface AdminUserRecord {
  id: string;
  name: string;
  email: string;
  phone: string;
  location: string;
  status: AccountStatus;
  lastActive: string;
  role: AdminRole;
  avatarInitials: string;
  avatarBg: string;
}

// TODO: Replace local mock state with /api/admin/users endpoints when backend is wired.
const INITIAL_USERS: AdminUserRecord[] = [
  {
    id: "adm-001",
    name: "Mainul Islam Tuhin",
    email: "tuhin.admin@circuitpointbd.com",
    phone: "01652145236",
    location: "হামদর্দ মোড়, তাহেরপুর, সুন্দরগঞ্জ, গাইবান্ধা",
    status: "Active",
    lastActive: "Oct 24, 2026 • 12:30 AM (23 Minute)",
    role: "Super Admin",
    avatarInitials: "MT",
    avatarBg: "bg-sky-600",
  },
  {
    id: "adm-002",
    name: "MD Abdul Kuddus",
    email: "kuddus.ops@circuitpointbd.com",
    phone: "01711234567",
    location: "মিরপুর ১০, ঢাকা সিটি (DNCC), ঢাকা",
    status: "Active",
    lastActive: "Oct 24, 2026 • 11:45 PM (41 Minute)",
    role: "Admin",
    avatarInitials: "AK",
    avatarBg: "bg-fuchsia-600",
  },
  {
    id: "adm-003",
    name: "Farhana Akter",
    email: "farhana.mod@circuitpointbd.com",
    phone: "01819876543",
    location: "ধানমন্ডি ২৭, ঢাকা সিটি (DSCC), ঢাকা",
    status: "Active",
    lastActive: "Oct 24, 2026 • 10:12 PM (1 Hour)",
    role: "Moderator",
    avatarInitials: "FA",
    avatarBg: "bg-indigo-600",
  },
];

const ROLE_STYLES: Record<AdminRole, string> = {
  "Super Admin": "bg-[#822DFF] border-[#822DFF] text-white",
  Admin: "bg-[#FF00FF] border-[#FF00FF] text-white",
  Moderator: "bg-[#1877F2] border-[#1877F2] text-white",
};

const STATUS_STYLES: Record<AccountStatus, string> = {
  Active: "border-[#007AFF] text-[#007AFF] bg-white hover:bg-blue-50",
  Inactive: "border-slate-200 text-[#64748B] bg-white hover:bg-slate-50",
  Suspended: "border-red-500 text-red-600 bg-red-50/40 hover:bg-red-50",
};

interface UserFormState {
  name: string;
  email: string;
  phone: string;
  location: string;
  role: AdminRole;
  status: AccountStatus;
}

const EMPTY_FORM: UserFormState = {
  name: "",
  email: "",
  phone: "",
  location: "",
  role: "Moderator",
  status: "Active",
};

export const AdminUsersPageContent: React.FC = () => {
  const [users, setUsers] = useState<AdminUserRecord[]>(INITIAL_USERS);
  const [toast, setToast] = useState<string | null>(null);

  // Add / Edit modal
  const [isUserModalOpen, setIsUserModalOpen] = useState(false);
  const [editingUserId, setEditingUserId] = useState<string | null>(null);
  const [form, setForm] = useState<UserFormState>(EMPTY_FORM);
  const [formError, setFormError] = useState<string | null>(null);

  // Quick role edit popover/modal
  const [roleEditingUser, setRoleEditingUser] = useState<AdminUserRecord | null>(
    null
  );

  // View user modal
  const [viewingUser, setViewingUser] = useState<AdminUserRecord | null>(null);

  // Security settings modal
  const [isSecurityOpen, setIsSecurityOpen] = useState(false);
  const [require2FA, setRequire2FA] = useState(true);
  const [sessionTimeoutMinutes, setSessionTimeoutMinutes] = useState("60");
  const [maxLoginAttempts, setMaxLoginAttempts] = useState("5");

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 2800);
  };

  const openEditModal = (user: AdminUserRecord) => {
    setEditingUserId(user.id);
    setForm({
      name: user.name,
      email: user.email,
      phone: user.phone,
      location: user.location,
      role: user.role,
      status: user.status,
    });
    setFormError(null);
    setIsUserModalOpen(true);
  };

  const handleSaveUser = (e: React.FormEvent) => {
    e.preventDefault();
    const name = form.name.trim();
    const email = form.email.trim();
    const phone = form.phone.trim();
    if (!name || !email || !phone) {
      setFormError("Name, email, and mobile number are required.");
      return;
    }

    if (editingUserId) {
      setUsers((prev) =>
        prev.map((u) =>
          u.id === editingUserId
            ? {
                ...u,
                name,
                email,
                phone,
                location: form.location.trim() || u.location,
                role: form.role,
                status: form.status,
              }
            : u
        )
      );
      showToast(`Updated ${name}`);
    } else {
      const initials = name
        .split(/\s+/)
        .slice(0, 2)
        .map((p) => p[0]?.toUpperCase() ?? "")
        .join("");
      const newUser: AdminUserRecord = {
        id: `adm-${Date.now()}`,
        name,
        email,
        phone,
        location: form.location.trim() || "Dhaka, Bangladesh",
        role: form.role,
        status: form.status,
        lastActive: "Just added • Not logged in yet",
        avatarInitials: initials || "AU",
        avatarBg:
          form.role === "Super Admin"
            ? "bg-violet-600"
            : form.role === "Admin"
              ? "bg-fuchsia-600"
              : "bg-blue-600",
      };
      setUsers((prev) => [newUser, ...prev]);
      showToast(`Added ${name} as ${form.role}`);
    }

    setIsUserModalOpen(false);
    setEditingUserId(null);
    setFormError(null);
  };

  const cycleStatus = (user: AdminUserRecord) => {
    const next: AccountStatus =
      user.status === "Active"
        ? "Inactive"
        : user.status === "Inactive"
          ? "Suspended"
          : "Active";
    setUsers((prev) =>
      prev.map((u) => (u.id === user.id ? { ...u, status: next } : u))
    );
    showToast(`${user.name} status set to ${next}`);
  };

  const handleChangeRole = (userId: string, role: AdminRole) => {
    setUsers((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, role } : u))
    );
    setRoleEditingUser(null);
    showToast(`Role updated to ${role}`);
  };

  const handleForceLogout = (user: AdminUserRecord) => {
    showToast(`Active session revoked for ${user.name} (local preview)`);
  };

  return (
    <div className="w-full space-y-6">
      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-[60] bg-[#0C3B79] text-white text-[13px] font-medium px-4 py-2.5 rounded-[6px] shadow-lg border border-[#1877F2]">
          {toast}
        </div>
      )}

      {/* Top Action Bar Card (Figma: 1080 × 60) */}
      <div className="w-full min-h-[60px] bg-white rounded-[5px] shadow-[0_1px_4px_rgba(0,0,0,0.08)] border border-[#E2E8F0] px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-[20px] sm:text-[24px] font-bold text-[#1877F2] tracking-tight">
          User Control
        </h1>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/admin-users/new"
            className="h-[40px] px-5 rounded-[5px] bg-[#F1F4F7] border border-slate-200 hover:bg-blue-50 text-[#1877F2] text-[13.5px] font-semibold flex items-center gap-2 cursor-pointer transition-colors"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            <span>Add New/Edit User</span>
          </Link>

          <button
            type="button"
            onClick={() => setIsSecurityOpen(true)}
            className="h-[40px] px-5 rounded-[5px] bg-[#F1F4F7] border border-slate-200 hover:bg-blue-50 text-[#1877F2] text-[13.5px] font-semibold flex items-center gap-2 cursor-pointer transition-colors"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Security Setting</span>
          </button>
        </div>
      </div>

      {/* Table Wrapper */}
      <div className="w-full overflow-x-auto pb-2">
        <div className="min-w-[1020px] divide-y divide-slate-200 border border-slate-200 rounded-[5px] overflow-hidden bg-white">
          {/* Table Header Strip (Figma: h-[42px], bg-[#F9FAFB], border-slate-200) */}
          <div className="h-[42px] bg-[#F9FAFB] border border-slate-200 rounded-[2px] px-6 grid grid-cols-[minmax(380px,1.5fr)_minmax(240px,1fr)_220px_140px] items-center gap-4 text-[13px] font-semibold text-[#4D4D4D]">
            <span className="pl-20">Name (Mail + Mobile + Location)</span>
            <span className="text-center">Status</span>
            <span className="text-center">Remark</span>
            <span className="text-center">Action</span>
          </div>

          {/* User Row Cards (Figma: min-h-[148px], bg-white, border-2 border-[#E2E8F0], rounded-[4px]) */}
          <div className="space-y-4">
            {users.map((user) => (
              <div
                key={user.id}
                className="min-h-[148px] bg-white border-2 border-[#E2E8F0] rounded-[4px] shadow-[0_2px_6px_rgba(15,23,42,0.04)] px-6 py-4 grid grid-cols-[minmax(380px,1.5fr)_minmax(240px,1fr)_220px_140px] items-center gap-4 hover:border-[#CBD5E1] transition-colors"
              >
                {/* Name + Mail + Mobile + Location */}
                <div className="flex items-start gap-5 min-w-0">
                  {/* Avatar with #28A8E7 ring */}
                  <div
                    className={`w-[58px] h-[58px] rounded-full border-2 border-[#28A8E7] shrink-0 mt-1 flex items-center justify-center text-white font-bold text-[17px] ${user.avatarBg}`}
                  >
                    {user.avatarInitials}
                  </div>

                  <div className="min-w-0 space-y-2">
                    <h2 className="text-[16px] font-bold text-[#585858] leading-tight truncate">
                      {user.name}
                    </h2>

                    <div className="flex items-center gap-2 text-[12.5px] text-[#94A3B8] min-w-0">
                      <Mail className="w-4 h-4 shrink-0 text-[#94A3B8]" />
                      <span className="truncate">{user.email}</span>
                    </div>

                    <div className="flex items-center gap-2.5 flex-wrap">
                      <div className="inline-flex items-center gap-2 text-[12.5px] text-[#64748B]">
                        <span className="w-[24px] h-[24px] rounded-full border border-[#4285F4] text-[#007AFF] flex items-center justify-center shrink-0">
                          <Phone className="w-3.5 h-3.5" />
                        </span>
                        <span className="font-medium text-[#64748B]">
                          {user.phone}
                        </span>
                      </div>

                      <span
                        title="Messenger"
                        className="w-[24px] h-[24px] rounded-full border border-[#4285F4] text-[#28A8E7] flex items-center justify-center shrink-0"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                      </span>
                      <span
                        title="WhatsApp"
                        className="w-[24px] h-[24px] rounded-full border border-[#00E510] text-[#00E510] flex items-center justify-center shrink-0"
                      >
                        <Phone className="w-3 h-3" />
                      </span>
                    </div>

                    <div className="flex items-center gap-2 text-[12px] text-[#94A3B8] min-w-0">
                      <span className="w-[24px] h-[24px] rounded-full border border-slate-300 text-[#777777] flex items-center justify-center shrink-0">
                        <MapPin className="w-3.5 h-3.5" />
                      </span>
                      <span className="truncate">{user.location}</span>
                    </div>
                  </div>
                </div>

                {/* Status Column */}
                <div className="flex flex-col items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => cycleStatus(user)}
                    title="Click to cycle status (Active / Inactive / Suspended)"
                    className={`w-[150px] h-[30px] rounded-full border text-[12.5px] font-semibold cursor-pointer transition-colors ${STATUS_STYLES[user.status]}`}
                  >
                    {user.status}
                  </button>
                  <span className="text-[11.5px] font-medium text-[#585858] text-center">
                    {user.lastActive}
                  </span>
                </div>

                {/* Remark / Role Column */}
                <div className="flex items-center justify-center gap-2">
                  <span
                    className={`w-[150px] h-[30px] rounded-full border text-[12.5px] font-semibold flex items-center justify-center ${ROLE_STYLES[user.role]}`}
                  >
                    {user.role}
                  </span>
                  <button
                    type="button"
                    onClick={() => setRoleEditingUser(user)}
                    title="Change role"
                    className="w-[30px] h-[30px] rounded-full bg-[#F8F6F6] hover:bg-slate-200 text-[#777777] flex items-center justify-center cursor-pointer transition-colors shrink-0"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Action Column (View / Logout / More) */}
                <div className="flex items-center justify-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setViewingUser(user)}
                    title="View user details"
                    className="w-[30px] h-[30px] rounded-[5px] bg-[#F8F6F6] hover:bg-blue-50 text-[#777777] hover:text-[#1877F2] flex items-center justify-center cursor-pointer transition-colors"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleForceLogout(user)}
                    title="Force logout / revoke session"
                    className="w-[30px] h-[30px] rounded-[5px] bg-[#F8F6F6] hover:bg-amber-50 text-[#777777] hover:text-amber-600 flex items-center justify-center cursor-pointer transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => openEditModal(user)}
                    title="Edit user"
                    className="w-[30px] h-[30px] rounded-[5px] bg-[#F8F6F6] hover:bg-slate-200 text-[#777777] flex items-center justify-center cursor-pointer transition-colors"
                  >
                    <MoreVertical className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Add / Edit User Modal */}
      {isUserModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[1px] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-[500px] bg-white rounded-[8px] border border-[#E2E8F0] shadow-xl overflow-hidden">
            <div className="px-5 py-3.5 border-b border-[#E2E8F0] flex items-center justify-between bg-[#F9FAFB]">
              <h2 className="text-[15px] font-bold text-[#0F172A]">
                {editingUserId ? "Edit Admin / Moderator" : "Add New Admin / Moderator"}
              </h2>
              <button
                type="button"
                onClick={() => setIsUserModalOpen(false)}
                className="p-1 rounded hover:bg-slate-200 text-[#64748B] cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleSaveUser} className="p-5 space-y-3.5">
              {formError && (
                <div className="text-[12px] text-red-700 bg-red-50 border border-red-200 rounded-[5px] px-3 py-2">
                  {formError}
                </div>
              )}

              <div>
                <label className="block text-[12px] font-semibold text-[#334155] mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  placeholder="e.g. Mainul Islam Tuhin"
                  className="w-full h-[38px] px-3 rounded-[5px] border border-[#CBD5E1] text-[13px] focus:outline-none focus:border-[#1877F2]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[12px] font-semibold text-[#334155] mb-1">
                    Email *
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    placeholder="user@circuitpointbd.com"
                    className="w-full h-[38px] px-3 rounded-[5px] border border-[#CBD5E1] text-[13px] focus:outline-none focus:border-[#1877F2]"
                  />
                </div>
                <div>
                  <label className="block text-[12px] font-semibold text-[#334155] mb-1">
                    Mobile Number *
                  </label>
                  <input
                    type="text"
                    value={form.phone}
                    onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                    placeholder="01XXXXXXXXX"
                    className="w-full h-[38px] px-3 rounded-[5px] border border-[#CBD5E1] text-[13px] focus:outline-none focus:border-[#1877F2]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[12px] font-semibold text-[#334155] mb-1">
                  Location
                </label>
                <input
                  type="text"
                  value={form.location}
                  onChange={(e) => setForm((f) => ({ ...f, location: e.target.value }))}
                  placeholder="Area, City, District"
                  className="w-full h-[38px] px-3 rounded-[5px] border border-[#CBD5E1] text-[13px] focus:outline-none focus:border-[#1877F2]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[12px] font-semibold text-[#334155] mb-1">
                    Role (Remark)
                  </label>
                  <select
                    value={form.role}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, role: e.target.value as AdminRole }))
                    }
                    className="w-full h-[38px] px-3 rounded-[5px] border border-[#CBD5E1] text-[13px] bg-white focus:outline-none focus:border-[#1877F2]"
                  >
                    <option value="Super Admin">Super Admin</option>
                    <option value="Admin">Admin</option>
                    <option value="Moderator">Moderator</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[12px] font-semibold text-[#334155] mb-1">
                    Account Status
                  </label>
                  <select
                    value={form.status}
                    onChange={(e) =>
                      setForm((f) => ({
                        ...f,
                        status: e.target.value as AccountStatus,
                      }))
                    }
                    className="w-full h-[38px] px-3 rounded-[5px] border border-[#CBD5E1] text-[13px] bg-white focus:outline-none focus:border-[#1877F2]"
                  >
                    <option value="Active">Active</option>
                    <option value="Inactive">Inactive</option>
                    <option value="Suspended">Suspended</option>
                  </select>
                </div>
              </div>

              <div className="pt-3 flex items-center justify-end gap-2.5 border-t border-[#E2E8F0]">
                <button
                  type="button"
                  onClick={() => setIsUserModalOpen(false)}
                  className="h-[36px] px-4 rounded-full border border-[#CBD5E1] text-[13px] font-medium text-[#475569] hover:bg-slate-100 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="h-[36px] px-5 rounded-full bg-[#1877F2] hover:bg-[#1464CC] text-white text-[13px] font-semibold cursor-pointer"
                >
                  {editingUserId ? "Save Changes" : "Create User"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Quick Role Switcher Modal */}
      {roleEditingUser && (
        <div
          className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-[340px] bg-white rounded-[8px] border border-[#E2E8F0] shadow-xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-[14px] font-bold text-[#0F172A]">
                Update Role: {roleEditingUser.name}
              </h3>
              <button
                type="button"
                onClick={() => setRoleEditingUser(null)}
                className="p-1 rounded hover:bg-slate-100 text-[#64748B] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-2">
              {(["Super Admin", "Admin", "Moderator"] as AdminRole[]).map(
                (role) => (
                  <button
                    key={role}
                    type="button"
                    onClick={() => handleChangeRole(roleEditingUser.id, role)}
                    className={`w-full h-[36px] rounded-full border text-[13px] font-semibold cursor-pointer transition-opacity hover:opacity-90 ${ROLE_STYLES[role]}`}
                  >
                    {role}
                  </button>
                )
              )}
            </div>
          </div>
        </div>
      )}

      {/* View User Details Modal */}
      {viewingUser && (
        <div
          className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-[420px] bg-white rounded-[8px] border border-[#E2E8F0] shadow-xl overflow-hidden">
            <div className="px-5 py-3.5 border-b border-[#E2E8F0] flex items-center justify-between bg-[#F9FAFB]">
              <h3 className="text-[15px] font-bold text-[#0F172A]">
                User Profile
              </h3>
              <button
                type="button"
                onClick={() => setViewingUser(null)}
                className="p-1 rounded hover:bg-slate-200 text-[#64748B] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 space-y-3 text-[13px] text-[#334155]">
              <div className="flex items-center gap-3">
                <div
                  className={`w-12 h-12 rounded-full border-2 border-[#28A8E7] text-white font-bold flex items-center justify-center ${viewingUser.avatarBg}`}
                >
                  {viewingUser.avatarInitials}
                </div>
                <div>
                  <div className="font-bold text-[15px] text-[#0F172A]">
                    {viewingUser.name}
                  </div>
                  <div className="text-[12px] text-[#64748B]">
                    {viewingUser.role} · {viewingUser.status}
                  </div>
                </div>
              </div>
              <div className="border-t border-[#E2E8F0] pt-3 space-y-1.5">
                <p><strong>Email:</strong> {viewingUser.email}</p>
                <p><strong>Mobile:</strong> {viewingUser.phone}</p>
                <p><strong>Location:</strong> {viewingUser.location}</p>
                <p><strong>Last Active:</strong> {viewingUser.lastActive}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Security Settings Modal */}
      {isSecurityOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[1px] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-[440px] bg-white rounded-[8px] border border-[#E2E8F0] shadow-xl overflow-hidden">
            <div className="px-5 py-3.5 border-b border-[#E2E8F0] flex items-center justify-between bg-[#F9FAFB]">
              <h2 className="text-[15px] font-bold text-[#0F172A] flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#1877F2]" />
                <span>Admin Security Settings</span>
              </h2>
              <button
                type="button"
                onClick={() => setIsSecurityOpen(false)}
                className="p-1 rounded hover:bg-slate-200 text-[#64748B] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 space-y-4 text-[13px]">
              <label className="flex items-center justify-between gap-3 cursor-pointer">
                <span className="font-medium text-[#334155]">
                  Require 2FA for Admin / Super Admin
                </span>
                <input
                  type="checkbox"
                  checked={require2FA}
                  onChange={(e) => setRequire2FA(e.target.checked)}
                  className="w-4 h-4 accent-[#1877F2]"
                />
              </label>

              <div>
                <label className="block text-[12px] font-semibold text-[#334155] mb-1">
                  Idle Session Timeout (minutes)
                </label>
                <input
                  type="number"
                  min={5}
                  value={sessionTimeoutMinutes}
                  onChange={(e) => setSessionTimeoutMinutes(e.target.value)}
                  className="w-full h-[38px] px-3 rounded-[5px] border border-[#CBD5E1] text-[13px] focus:outline-none focus:border-[#1877F2]"
                />
              </div>

              <div>
                <label className="block text-[12px] font-semibold text-[#334155] mb-1">
                  Max Failed Login Attempts
                </label>
                <input
                  type="number"
                  min={3}
                  max={10}
                  value={maxLoginAttempts}
                  onChange={(e) => setMaxLoginAttempts(e.target.value)}
                  className="w-full h-[38px] px-3 rounded-[5px] border border-[#CBD5E1] text-[13px] focus:outline-none focus:border-[#1877F2]"
                />
              </div>

              <div className="pt-3 flex justify-end gap-2 border-t border-[#E2E8F0]">
                <button
                  type="button"
                  onClick={() => setIsSecurityOpen(false)}
                  className="h-[36px] px-4 rounded-full border border-[#CBD5E1] text-[#475569] hover:bg-slate-100 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsSecurityOpen(false);
                    showToast("Security settings saved (local preview)");
                  }}
                  className="h-[36px] px-5 rounded-full bg-[#1877F2] hover:bg-[#1464CC] text-white font-semibold cursor-pointer"
                >
                  Save Settings
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
