"use client";

import React, { useMemo, useState } from "react";
import {
  AlertTriangle,
  Ban,
  Check,
  CheckCircle2,
  Coins,
  Copy,
  Download,
  Eye,
  Mail,
  MapPin,
  MessageCircle,
  Pencil,
  Phone,
  Search,
  ShieldAlert,
  Star,
  UserCheck,
  X,
} from "lucide-react";
import { TablePaginationFooter } from "@/components/dashboard/TablePaginationFooter";

type CustomerStatusFilter =
  | "All"
  | "Unassigned"
  | "Important"
  | "Fraud"
  | "Banned";

type CustomerSegmentFilter =
  | "All"
  | "Lead"
  | "Follow Up"
  | "Wholesale"
  | "Problem";

type SortOption =
  | "newest"
  | "oldest"
  | "ltv-desc"
  | "coins-desc"
  | "orders-desc";

interface CustomerRecord {
  id: string;
  cid: string; // e.g. "#2105"
  name: string;
  email: string;
  phone: string;
  location: string;
  avatarInitials: string;
  avatarBg: string;
  totalOrders: number;
  deliveredOrders: number;
  cancelledOrders: number;
  lifetimeValue: number; // in BDT (?)
  coinBalance: number;
  coinValueBdt: number;
  status: Exclude<CustomerStatusFilter, "All">;
  segments: Exclude<CustomerSegmentFilter, "All">[];
  remarkNote: string;
  joinedAt: string;
  lastOrderAt: string;
}

// TODO: Replace local mock state with /api/admin/customers endpoints when backend is wired.
const INITIAL_CUSTOMERS: CustomerRecord[] = [
  {
    id: "cust-001",
    cid: "#2105",
    name: "MD Rafiqul Islam",
    email: "rafiqul.islam@gmail.com",
    phone: "01712345678",
    location: "??????? ????, ????????, ??????????, ?????????",
    avatarInitials: "RI",
    avatarBg: "bg-sky-600",
    totalOrders: 5,
    deliveredOrders: 4,
    cancelledOrders: 1,
    lifetimeValue: 18450,
    coinBalance: 620,
    coinValueBdt: 310,
    status: "Important",
    segments: ["Wholesale", "Follow Up"],
    remarkNote: "Regular robotics club buyer. Prefers evening delivery.",
    joinedAt: "2026-08-12",
    lastOrderAt: "Oct 24, 2026",
  },
  {
    id: "cust-002",
    cid: "#2104",
    name: "Nusrat Jahan",
    email: "nusrat.jahan@outlook.com",
    phone: "01819876543",
    location: "???????? ??, ???? ???? (DSCC), ????",
    avatarInitials: "NJ",
    avatarBg: "bg-emerald-600",
    totalOrders: 12,
    deliveredOrders: 11,
    cancelledOrders: 1,
    lifetimeValue: 42300,
    coinBalance: 1450,
    coinValueBdt: 725,
    status: "Important",
    segments: ["Wholesale"],
    remarkNote: "University lab coordinator. Issues PO before bulk orders.",
    joinedAt: "2026-05-03",
    lastOrderAt: "Oct 23, 2026",
  },
  {
    id: "cust-003",
    cid: "#2103",
    name: "Tanvir Ahmed",
    email: "tanvir.ahmed@yahoo.com",
    phone: "01911223344",
    location: "?????? ??, ???? ???? (DNCC), ????",
    avatarInitials: "TA",
    avatarBg: "bg-indigo-600",
    totalOrders: 3,
    deliveredOrders: 2,
    cancelledOrders: 1,
    lifetimeValue: 6750,
    coinBalance: 180,
    coinValueBdt: 90,
    status: "Unassigned",
    segments: ["Lead", "Follow Up"],
    remarkNote: "Asked for Arduino Mega starter combo quote.",
    joinedAt: "2026-10-01",
    lastOrderAt: "Oct 21, 2026",
  },
  {
    id: "cust-004",
    cid: "#2102",
    name: "Kamrul Hasan",
    email: "kamrul.fraudcheck@gmail.com",
    phone: "01655443322",
    location: "????????, ????????? ???, ?????????",
    avatarInitials: "KH",
    avatarBg: "bg-amber-600",
    totalOrders: 4,
    deliveredOrders: 1,
    cancelledOrders: 3,
    lifetimeValue: 2150,
    coinBalance: 40,
    coinValueBdt: 20,
    status: "Fraud",
    segments: ["Problem"],
    remarkNote: "Repeatedly refused COD parcel after dispatch.",
    joinedAt: "2026-07-19",
    lastOrderAt: "Oct 15, 2026",
  },
  {
    id: "cust-005",
    cid: "#2101",
    name: "Sadia Afrin",
    email: "sadia.afrin@gmail.com",
    phone: "01755667788",
    location: "???????????, ????? ???, ?????",
    avatarInitials: "SA",
    avatarBg: "bg-violet-600",
    totalOrders: 8,
    deliveredOrders: 8,
    cancelledOrders: 0,
    lifetimeValue: 26900,
    coinBalance: 890,
    coinValueBdt: 445,
    status: "Important",
    segments: ["Lead"],
    remarkNote: "100% delivery rate. Interested in IoT sensor kits.",
    joinedAt: "2026-06-28",
    lastOrderAt: "Oct 22, 2026",
  },
  {
    id: "cust-006",
    cid: "#2100",
    name: "Ashikur Rahman",
    email: "ashik.rahman@gmail.com",
    phone: "01521998877",
    location: "????? ?????, ??????????, ???????",
    avatarInitials: "AR",
    avatarBg: "bg-slate-600",
    totalOrders: 2,
    deliveredOrders: 0,
    cancelledOrders: 2,
    lifetimeValue: 0,
    coinBalance: 0,
    coinValueBdt: 0,
    status: "Banned",
    segments: ["Problem"],
    remarkNote: "Abusive behavior reported by courier rider.",
    joinedAt: "2026-04-11",
    lastOrderAt: "Sep 02, 2026",
  },
  {
    id: "cust-007",
    cid: "#2099",
    name: "Farjana Yasmin",
    email: "farjana.yasmin@gmail.com",
    phone: "01799001122",
    location: "?????? ?????? ?, ???? ???? (DNCC), ????",
    avatarInitials: "FY",
    avatarBg: "bg-teal-600",
    totalOrders: 6,
    deliveredOrders: 5,
    cancelledOrders: 1,
    lifetimeValue: 14200,
    coinBalance: 410,
    coinValueBdt: 205,
    status: "Unassigned",
    segments: ["Follow Up"],
    remarkNote: "Pending warranty confirmation on 12V power supply.",
    joinedAt: "2026-09-05",
    lastOrderAt: "Oct 20, 2026",
  },
  {
    id: "cust-008",
    cid: "#2098",
    name: "Mehedi Hasan",
    email: "mehedi.eee@gmail.com",
    phone: "01844332211",
    location: "????? ???, ?????",
    avatarInitials: "MH",
    avatarBg: "bg-cyan-700",
    totalOrders: 9,
    deliveredOrders: 9,
    cancelledOrders: 0,
    lifetimeValue: 31800,
    coinBalance: 1050,
    coinValueBdt: 525,
    status: "Important",
    segments: ["Wholesale", "Lead"],
    remarkNote: "Reseller partner in Khulna region.",
    joinedAt: "2026-03-22",
    lastOrderAt: "Oct 19, 2026",
  },
];

const STATUS_PILLS: CustomerStatusFilter[] = [
  "All",
  "Unassigned",
  "Important",
  "Fraud",
  "Banned",
];

const SEGMENT_PILLS: CustomerSegmentFilter[] = [
  "All",
  "Lead",
  "Follow Up",
  "Wholesale",
  "Problem",
];

const STATUS_BADGE_STYLES: Record<
  Exclude<CustomerStatusFilter, "All">,
  string
> = {
  Unassigned: "bg-slate-100 text-slate-700 border-slate-300",
  Important: "bg-blue-50 text-[#1877F2] border-blue-200",
  Fraud: "bg-amber-50 text-amber-700 border-amber-300",
  Banned: "bg-red-50 text-red-600 border-red-200",
};

const SEGMENT_BADGE_STYLES: Record<
  Exclude<CustomerSegmentFilter, "All">,
  string
> = {
  Lead: "bg-cyan-50 text-cyan-700 border-cyan-200",
  "Follow Up": "bg-violet-50 text-violet-700 border-violet-200",
  Wholesale: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Problem: "bg-rose-50 text-rose-600 border-rose-200",
};

function formatCurrency(amount: number): string {
  return `?${amount.toLocaleString("en-US")}`;
}

export const CustomersPageContent: React.FC = () => {
  const [customers, setCustomers] =
    useState<CustomerRecord[]>(INITIAL_CUSTOMERS);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("newest");
  const [statusFilter, setStatusFilter] =
    useState<CustomerStatusFilter>("All");
  const [segmentFilter, setSegmentFilter] =
    useState<CustomerSegmentFilter>("All");

  // Selection & pagination
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);

  // Toast feedback
  const [toast, setToast] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Modals
  const [viewingCustomer, setViewingCustomer] =
    useState<CustomerRecord | null>(null);
  const [editingCustomer, setEditingCustomer] =
    useState<CustomerRecord | null>(null);
  const [editStatus, setEditStatus] =
    useState<Exclude<CustomerStatusFilter, "All">>("Unassigned");
  const [editSegments, setEditSegments] = useState<
    Exclude<CustomerSegmentFilter, "All">[]
  >([]);
  const [editRemark, setEditRemark] = useState("");

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  };

  const filteredCustomers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = customers.filter((c) => {
      if (statusFilter !== "All" && c.status !== statusFilter) return false;
      if (segmentFilter !== "All" && !c.segments.includes(segmentFilter)) {
        return false;
      }
      if (!q) return true;
      return (
        c.name.toLowerCase().includes(q) ||
        c.email.toLowerCase().includes(q) ||
        c.phone.toLowerCase().includes(q) ||
        c.cid.toLowerCase().includes(q) ||
        c.location.toLowerCase().includes(q) ||
        c.remarkNote.toLowerCase().includes(q)
      );
    });

    const sorted = [...list].sort((a, b) => {
      switch (sortBy) {
        case "oldest":
          return a.joinedAt.localeCompare(b.joinedAt);
        case "ltv-desc":
          return b.lifetimeValue - a.lifetimeValue;
        case "coins-desc":
          return b.coinBalance - a.coinBalance;
        case "orders-desc":
          return b.totalOrders - a.totalOrders;
        case "newest":
        default:
          return b.joinedAt.localeCompare(a.joinedAt);
      }
    });

    return sorted;
  }, [customers, searchQuery, sortBy, statusFilter, segmentFilter]);

  const totalRecords = filteredCustomers.length;
  const totalPages = Math.max(1, Math.ceil(totalRecords / pageSize));
  const safeCurrentPage = Math.min(currentPage, totalPages);

  const paginatedCustomers = useMemo(() => {
    const start = (safeCurrentPage - 1) * pageSize;
    return filteredCustomers.slice(start, start + pageSize);
  }, [filteredCustomers, safeCurrentPage, pageSize]);

  const allVisibleSelected =
    paginatedCustomers.length > 0 &&
    paginatedCustomers.every((c) => selectedIds.includes(c.id));

  const toggleSelectAllVisible = () => {
    if (allVisibleSelected) {
      const visibleSet = new Set(paginatedCustomers.map((c) => c.id));
      setSelectedIds((prev) => prev.filter((id) => !visibleSet.has(id)));
    } else {
      const merged = new Set([
        ...selectedIds,
        ...paginatedCustomers.map((c) => c.id),
      ]);
      setSelectedIds(Array.from(merged));
    }
  };

  const toggleSelectRow = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleCopyCid = async (cid: string, id: string) => {
    try {
      await navigator.clipboard.writeText(cid);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
    setCopiedId(id);
    showToast(`Copied ${cid}`);
    setTimeout(() => setCopiedId(null), 1500);
  };

  const handleExportCsv = () => {
    const rows =
      selectedIds.length > 0
        ? filteredCustomers.filter((c) => selectedIds.includes(c.id))
        : filteredCustomers;
    const header = [
      "C-ID",
      "Name",
      "Email",
      "Phone",
      "Location",
      "Total Orders",
      "Delivered Orders",
      "Cancelled Orders",
      "Lifetime Value (BDT)",
      "Coin Balance",
      "Coin Value (BDT)",
      "Status",
      "Segments",
      "Remark",
    ];
    const escape = (v: string | number) =>
      `"${String(v).replace(/"/g, '""')}"`;
    const csv = [
      header.map(escape).join(","),
      ...rows.map((c) =>
        [
          c.cid,
          c.name,
          c.email,
          c.phone,
          c.location,
          c.totalOrders,
          c.deliveredOrders,
          c.cancelledOrders,
          c.lifetimeValue,
          c.coinBalance,
          c.coinValueBdt,
          c.status,
          c.segments.join(" | "),
          c.remarkNote,
        ]
          .map(escape)
          .join(",")
      ),
    ].join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "customers-directory.csv";
    link.click();
    URL.revokeObjectURL(url);
    showToast(`Exported ${rows.length} customer(s) to CSV`);
  };

  const openRemarkModal = (customer: CustomerRecord) => {
    setEditingCustomer(customer);
    setEditStatus(customer.status);
    setEditSegments([...customer.segments]);
    setEditRemark(customer.remarkNote);
  };

  const toggleEditSegment = (seg: Exclude<CustomerSegmentFilter, "All">) => {
    setEditSegments((prev) =>
      prev.includes(seg) ? prev.filter((s) => s !== seg) : [...prev, seg]
    );
  };

  const handleSaveRemark = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCustomer) return;
    // TODO: Wire PATCH /api/admin/customers/:id/remark
    setCustomers((prev) =>
      prev.map((c) =>
        c.id === editingCustomer.id
          ? {
              ...c,
              status: editStatus,
              segments: editSegments,
              remarkNote: editRemark.trim(),
            }
          : c
      )
    );
    showToast(`Updated remark for ${editingCustomer.name}`);
    setEditingCustomer(null);
  };

  const handleQuickBanToggle = (customer: CustomerRecord) => {
    const nextStatus: Exclude<CustomerStatusFilter, "All"> =
      customer.status === "Banned" ? "Unassigned" : "Banned";
    // TODO: Wire PATCH /api/admin/customers/:id/remark
    setCustomers((prev) =>
      prev.map((c) =>
        c.id === customer.id ? { ...c, status: nextStatus } : c
      )
    );
    showToast(
      nextStatus === "Banned"
        ? `${customer.name} marked as Banned`
        : `${customer.name} restored to Unassigned`
    );
  };

  const getStatusCount = (pill: CustomerStatusFilter) => {
    if (pill === "All") return customers.length;
    return customers.filter((c) => c.status === pill).length;
  };

  const getSegmentCount = (pill: CustomerSegmentFilter) => {
    if (pill === "All") return customers.length;
    return customers.filter((c) => c.segments.includes(pill)).length;
  };

  return (
    <div className="w-full max-w-[1344px] mx-auto space-y-4 pb-6">
      {/* Toast */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-[#0C3B79] text-white px-4 py-2 text-xs font-semibold shadow-lg">
          <CheckCircle2 className="w-4 h-4 text-emerald-300" />
          <span>{toast}</span>
        </div>
      )}

      {/* Top Filter Card */}
      <div className="w-full max-w-[1082px] bg-white border border-slate-200 rounded-[5px] p-3 sm:p-4 space-y-3 shadow-xs">
        {/* Row 1: Search, Sort By, Export */}
        <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-2.5">
          <div className="relative flex-1 min-w-[220px]">
            <Search className="w-4 h-4 text-[#64748B] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search By Number, Name, ID, Keyword"
              className="w-full h-[40px] pl-10 pr-4 rounded-full bg-[#F9FAFB] border border-slate-200 text-sm text-[#4D4D4D] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#1877F2] hover:border-[#1877F2]/70 transition-colors"
            />
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            aria-label="Sort Customers"
            className="h-[40px] px-4 rounded-full bg-[#F9FAFB] border border-slate-200 text-xs font-semibold text-[#4D4D4D] focus:outline-none focus:border-[#1877F2] cursor-pointer w-full sm:w-auto hover:border-[#1877F2]/70 transition-colors"
          >
            <option value="newest">Sort By: Newest</option>
            <option value="oldest">Sort By: Oldest</option>
            <option value="ltv-desc">Sort By: Highest LTV</option>
            <option value="coins-desc">Sort By: Highest Coins</option>
            <option value="orders-desc">Sort By: Most Orders</option>
          </select>

          <button
            type="button"
            onClick={handleExportCsv}
            className="h-[40px] px-5 rounded-full bg-[#1877F2] hover:bg-[#166FE5] text-white text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer w-full sm:w-auto"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export</span>
          </button>
        </div>

        {/* Row 2: Status Pills */}
        <div className="bg-[#F9FAFB] rounded-[5px] p-2 flex flex-wrap items-center gap-2 border border-gray-200/80">
          {STATUS_PILLS.map((pill) => {
            const active = statusFilter === pill;
            return (
              <button
                key={pill}
                type="button"
                onClick={() => {
                  setStatusFilter(pill);
                  setCurrentPage(1);
                }}
                className={`h-[34px] px-4 rounded-full text-xs font-semibold flex items-center gap-1.5 border transition-colors cursor-pointer ${
                  active
                    ? "bg-[#1877F2] border-[#1877F2] text-white shadow-xs"
                    : "bg-white border-slate-200 text-[#4D4D4D] hover:bg-slate-50"
                }`}
              >
                <span>{pill}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                    active
                      ? "bg-white/20 text-white"
                      : "bg-slate-100 text-[#64748B]"
                  }`}
                >
                  {getStatusCount(pill)}
                </span>
              </button>
            );
          })}
        </div>

        {/* Row 3: Segment / Tag Pills */}
        <div className="flex flex-wrap items-center gap-2 pt-0.5">
          {SEGMENT_PILLS.map((pill) => {
            const active = segmentFilter === pill;
            return (
              <button
                key={pill}
                type="button"
                onClick={() => {
                  setSegmentFilter(pill);
                  setCurrentPage(1);
                }}
                className={`h-[32px] px-4 rounded-full text-xs font-semibold flex items-center gap-1.5 border transition-colors cursor-pointer ${
                  active
                    ? "bg-[#0C3B79] border-[#0C3B79] text-white shadow-xs"
                    : "bg-white border-[#CBD5E1] text-[#4D4D4D] hover:bg-slate-50"
                }`}
              >
                <span>{pill}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                    active
                      ? "bg-white/20 text-white"
                      : "bg-slate-100 text-[#64748B]"
                  }`}
                >
                  {getSegmentCount(pill)}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Scoped Horizontal Scroll Container for Table & Customer Row Cards */}
      <div className="w-full overflow-x-auto pb-2">
        <div className="min-w-[1080px] space-y-3">
          {/* Table Header Strip */}
          <div className="h-[44px] bg-[#F9FAFB] border border-slate-200 rounded-[4px] grid grid-cols-[44px_minmax(340px,2.2fr)_minmax(150px,1fr)_minmax(150px,1fr)_minmax(200px,1.2fr)_140px] items-center px-3 text-xs font-bold text-[#4D4D4D]">
            <div className="flex items-center justify-center">
              <input
                type="checkbox"
                checked={allVisibleSelected}
                onChange={toggleSelectAllVisible}
                aria-label="Select all customers on this page"
                className="w-4 h-4 rounded border-slate-200 accent-[#1877F2] cursor-pointer"
              />
            </div>
            <div>Name (Mail + Mobile + Location)</div>
            <div className="text-center">Life time Value</div>
            <div className="text-center">Coin Value</div>
            <div className="text-center">Remark</div>
            <div className="text-center">Action</div>
          </div>

          {/* Empty State */}
          {paginatedCustomers.length === 0 && (
            <div className="bg-white border-2 border-[#E2E8F0] rounded-[4px] py-14 text-center space-y-2">
              <p className="text-sm font-semibold text-[#4D4D4D]">
                No customers match the selected filters.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setStatusFilter("All");
                  setSegmentFilter("All");
                  setCurrentPage(1);
                }}
                className="text-xs font-semibold text-[#1877F2] hover:underline cursor-pointer"
              >
                Reset all filters
              </button>
            </div>
          )}

          {/* Customer Row Cards */}
          {paginatedCustomers.map((customer, index) => {
            const serial = (safeCurrentPage - 1) * pageSize + index + 1;
            const isSelected = selectedIds.includes(customer.id);
            const deliveryRate =
              customer.totalOrders > 0
                ? Math.round(
                    (customer.deliveredOrders / customer.totalOrders) * 100
                  )
                : 0;

            return (
              <div
                key={customer.id}
                className={`min-h-[198px] bg-white border-2 rounded-[4px] overflow-hidden transition-colors ${
                  isSelected ? "border-[#1877F2]" : "border-[#E2E8F0]"
                }`}
              >
                {/* Top Strip */}
                <div className="min-h-[34px] bg-[#E2E8F0] px-3 py-1 flex flex-wrap items-center justify-between gap-2 text-xs text-[#334155]">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => toggleSelectRow(customer.id)}
                      aria-label={`Select customer ${customer.name}`}
                      className="w-4 h-4 rounded border-slate-200 accent-[#1877F2] cursor-pointer"
                    />

                    {/* C-ID pill with copy */}
                    <button
                      type="button"
                      onClick={() => handleCopyCid(customer.cid, customer.id)}
                      className="h-[24px] px-2.5 rounded-full bg-white border border-[#CBD5E1] text-[11px] font-bold text-[#0C3B79] flex items-center gap-1.5 hover:bg-slate-50 cursor-pointer transition-colors"
                      title="Copy Customer ID"
                    >
                      <span>C-ID: {customer.cid}</span>
                      {copiedId === customer.id ? (
                        <Check className="w-3 h-3 text-emerald-600" />
                      ) : (
                        <Copy className="w-3 h-3 text-[#64748B]" />
                      )}
                    </button>

                    {/* Repeat Order stats */}
                    <div className="h-[24px] px-2.5 rounded-full bg-white/80 border border-[#CBD5E1] text-[11px] font-semibold text-[#334155] flex items-center gap-1">
                      <span>Repeat Order:</span>
                      <span className="font-bold text-[#0C3B79]">
                        {customer.totalOrders}
                      </span>
                      <span>/</span>
                      <span className="font-bold text-emerald-700">
                        {customer.deliveredOrders} ({deliveryRate}%)
                      </span>
                      <span>/</span>
                      <span className="font-bold text-red-600">
                        {customer.cancelledOrders}
                      </span>
                    </div>
                  </div>

                  {/* Right Summary Chips */}
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="px-2 py-0.5 rounded-full bg-white/80 text-[10px] font-semibold text-[#475569] border border-[#CBD5E1]">
                      Joined: {customer.joinedAt}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-white/80 text-[10px] font-semibold text-[#475569] border border-[#CBD5E1]">
                      Last Order: {customer.lastOrderAt}
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="grid grid-cols-[44px_minmax(340px,2.2fr)_minmax(150px,1fr)_minmax(150px,1fr)_minmax(200px,1.2fr)_140px] items-center px-3 py-4 gap-2">
                  {/* SN Badge */}
                  <div className="flex items-center justify-center">
                    <span className="w-[28px] h-[28px] rounded-[2px] bg-[#EEEEEE] text-xs font-bold text-[#4D4D4D] flex items-center justify-center border border-[#D1D5DB]">
                      {serial}
                    </span>
                  </div>

                  {/* Name, Avatar, Mail, Mobile, Location */}
                  <div className="flex items-start gap-3 pr-2">
                    <div
                      className={`w-[54px] h-[54px] rounded-full shrink-0 flex items-center justify-center text-white font-bold text-base ring-2 ring-[#28A8E7] ring-offset-2 ${customer.avatarBg}`}
                    >
                      {customer.avatarInitials}
                    </div>

                    <div className="min-w-0 space-y-1">
                      <div className="font-bold text-sm text-[#1E293B] truncate">
                        {customer.name}
                      </div>

                      <div className="flex items-center gap-1.5 text-xs text-[#475569]">
                        <Mail className="w-3.5 h-3.5 text-[#64748B] shrink-0" />
                        <a
                          href={`mailto:${customer.email}`}
                          className="hover:text-[#1877F2] truncate"
                        >
                          {customer.email}
                        </a>
                      </div>

                      <div className="flex items-center gap-2 text-xs text-[#475569]">
                        <Phone className="w-3.5 h-3.5 text-[#64748B] shrink-0" />
                        <a
                          href={`tel:${customer.phone}`}
                          className="font-medium hover:text-[#1877F2]"
                        >
                          {customer.phone}
                        </a>
                        <a
                          href={`https://wa.me/88${customer.phone}`}
                          target="_blank"
                          rel="noreferrer"
                          title="Open WhatsApp"
                          className="w-5 h-5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center hover:bg-emerald-100 transition-colors"
                        >
                          <MessageCircle className="w-3 h-3" />
                        </a>
                        <a
                          href={`https://m.me/`}
                          target="_blank"
                          rel="noreferrer"
                          title="Open Messenger"
                          className="w-5 h-5 rounded-full bg-blue-50 border border-blue-200 text-[#1877F2] flex items-center justify-center hover:bg-blue-100 transition-colors"
                        >
                          <MessageCircle className="w-3 h-3" />
                        </a>
                      </div>

                      <div className="flex items-start gap-1.5 text-xs text-[#475569]">
                        <MapPin className="w-3.5 h-3.5 text-[#64748B] shrink-0 mt-0.5" />
                        <span className="leading-snug">{customer.location}</span>
                      </div>
                    </div>
                  </div>

                  {/* Lifetime Value */}
                  <div className="flex flex-col items-center justify-center text-center px-2">
                    <span className="text-base font-extrabold text-[#0C3B79]">
                      {formatCurrency(customer.lifetimeValue)}
                    </span>
                    <span className="text-[11px] text-[#64748B]">
                      Avg{" "}
                      {customer.deliveredOrders > 0
                        ? formatCurrency(
                            Math.round(
                              customer.lifetimeValue / customer.deliveredOrders
                            )
                          )
                        : "?0"}{" "}
                      / order
                    </span>
                  </div>

                  {/* Coin Value */}
                  <div className="flex flex-col items-center justify-center text-center px-2">
                    <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-700 text-xs font-bold">
                      <Coins className="w-3.5 h-3.5" />
                      <span>{customer.coinBalance.toLocaleString("en-US")}</span>
                    </div>
                    <span className="text-[11px] text-[#64748B] mt-1">
                      Value: {formatCurrency(customer.coinValueBdt)}
                    </span>
                  </div>

                  {/* Remark (Status + Segments + Note) */}
                  <div className="flex flex-col items-center justify-center text-center gap-1.5 px-2">
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${STATUS_BADGE_STYLES[customer.status]}`}
                      >
                        {customer.status === "Important" && (
                          <Star className="w-3 h-3" />
                        )}
                        {customer.status === "Fraud" && (
                          <AlertTriangle className="w-3 h-3" />
                        )}
                        {customer.status === "Banned" && (
                          <Ban className="w-3 h-3" />
                        )}
                        {customer.status === "Unassigned" && (
                          <UserCheck className="w-3 h-3" />
                        )}
                        {customer.status}
                      </span>
                      <button
                        type="button"
                        onClick={() => openRemarkModal(customer)}
                        className="w-6 h-6 rounded-full border border-[#CBD5E1] bg-white text-[#475569] hover:text-[#1877F2] hover:border-[#1877F2] flex items-center justify-center cursor-pointer transition-colors"
                        title="Quick edit remark"
                      >
                        <Pencil className="w-3 h-3" />
                      </button>
                    </div>

                    {customer.segments.length > 0 && (
                      <div className="flex flex-wrap items-center justify-center gap-1">
                        {customer.segments.map((seg) => (
                          <span
                            key={seg}
                            className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${SEGMENT_BADGE_STYLES[seg]}`}
                          >
                            {seg}
                          </span>
                        ))}
                      </div>
                    )}

                    {customer.remarkNote && (
                      <p className="text-[11px] text-[#64748B] line-clamp-2 max-w-[190px]">
                        {customer.remarkNote}
                      </p>
                    )}
                  </div>

                  {/* Actions */}
                  <div className="flex items-center justify-center gap-2">
                    <button
                      type="button"
                      onClick={() => setViewingCustomer(customer)}
                      className="w-[32px] h-[32px] rounded-full bg-white border border-[#CBD5E1] text-[#475569] hover:text-[#1877F2] hover:border-[#1877F2] flex items-center justify-center cursor-pointer transition-colors"
                      title="View Profile"
                    >
                      <Eye className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => openRemarkModal(customer)}
                      className="w-[32px] h-[32px] rounded-full bg-white border border-[#CBD5E1] text-[#475569] hover:text-[#1877F2] hover:border-[#1877F2] flex items-center justify-center cursor-pointer transition-colors"
                      title="Edit Status & Remark"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleQuickBanToggle(customer)}
                      className={`w-[32px] h-[32px] rounded-full border flex items-center justify-center cursor-pointer transition-colors ${
                        customer.status === "Banned"
                          ? "bg-emerald-50 border-emerald-300 text-emerald-600 hover:bg-emerald-100"
                          : "bg-white border-[#CBD5E1] text-red-500 hover:bg-red-50 hover:border-red-300"
                      }`}
                      title={
                        customer.status === "Banned"
                          ? "Restore Customer"
                          : "Flag / Ban Customer"
                      }
                    >
                      {customer.status === "Banned" ? (
                        <ShieldAlert className="w-4 h-4" />
                      ) : (
                        <Ban className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Common Pagination Bar */}
      <TablePaginationFooter
        selectedCount={selectedIds.length}
        currentPage={safeCurrentPage}
        totalPages={totalPages}
        pageSize={pageSize}
        totalRecords={totalRecords}
        onPageChange={(page) =>
          setCurrentPage(Math.min(Math.max(1, page), totalPages))
        }
        onPageSizeChange={(size) => {
          setPageSize(size);
          setCurrentPage(1);
        }}
        onExportClick={handleExportCsv}
      />

      {/* View Customer Profile Modal */}
      {viewingCustomer && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-white rounded-[8px] border border-[#CBD5E1] shadow-2xl overflow-hidden">
            <div className="px-5 py-3.5 bg-[#0C3B79] text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="font-bold text-sm">Customer Profile</span>
                <span className="px-2 py-0.5 rounded-full bg-white/15 text-[11px] font-semibold">
                  {viewingCustomer.cid}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setViewingCustomer(null)}
                className="p-1 rounded-full hover:bg-white/15 cursor-pointer"
                aria-label="Close profile modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-4">
              <div className="flex items-center gap-3">
                <div
                  className={`w-14 h-14 rounded-full flex items-center justify-center text-white font-bold text-lg ring-2 ring-[#28A8E7] ring-offset-2 ${viewingCustomer.avatarBg}`}
                >
                  {viewingCustomer.avatarInitials}
                </div>
                <div>
                  <h3 className="font-bold text-base text-[#1E293B]">
                    {viewingCustomer.name}
                  </h3>
                  <p className="text-xs text-[#64748B]">
                    {viewingCustomer.email} • {viewingCustomer.phone}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-center">
                <div className="p-3 rounded-[6px] bg-[#F8FAFC] border border-[#E2E8F0]">
                  <div className="text-[11px] text-[#64748B]">
                    Lifetime Value
                  </div>
                  <div className="text-sm font-extrabold text-[#0C3B79]">
                    {formatCurrency(viewingCustomer.lifetimeValue)}
                  </div>
                </div>
                <div className="p-3 rounded-[6px] bg-[#F8FAFC] border border-[#E2E8F0]">
                  <div className="text-[11px] text-[#64748B]">Coin Value</div>
                  <div className="text-sm font-extrabold text-amber-700">
                    {viewingCustomer.coinBalance} (
                    {formatCurrency(viewingCustomer.coinValueBdt)})
                  </div>
                </div>
                <div className="p-3 rounded-[6px] bg-[#F8FAFC] border border-[#E2E8F0] col-span-2 sm:col-span-1">
                  <div className="text-[11px] text-[#64748B]">Orders</div>
                  <div className="text-sm font-extrabold text-[#1E293B]">
                    {viewingCustomer.totalOrders} total /{" "}
                    <span className="text-emerald-600">
                      {viewingCustomer.deliveredOrders}
                    </span>{" "}
                    /{" "}
                    <span className="text-red-600">
                      {viewingCustomer.cancelledOrders}
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-1.5 text-xs text-[#475569]">
                <div className="flex items-start gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#64748B] mt-0.5 shrink-0" />
                  <span>{viewingCustomer.location}</span>
                </div>
                <div className="flex flex-wrap items-center gap-1.5 pt-1">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${STATUS_BADGE_STYLES[viewingCustomer.status]}`}
                  >
                    {viewingCustomer.status}
                  </span>
                  {viewingCustomer.segments.map((seg) => (
                    <span
                      key={seg}
                      className={`px-2 py-0.5 rounded-full text-[10px] font-semibold border ${SEGMENT_BADGE_STYLES[seg]}`}
                    >
                      {seg}
                    </span>
                  ))}
                </div>
                {viewingCustomer.remarkNote && (
                  <div className="mt-2 p-3 rounded-[6px] bg-[#F9FAFB] border border-[#E2E8F0]">
                    <span className="font-semibold text-[#334155]">
                      Remark:{" "}
                    </span>
                    {viewingCustomer.remarkNote}
                  </div>
                )}
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-gray-200">
                <button
                  type="button"
                  onClick={() => {
                    const target = viewingCustomer;
                    setViewingCustomer(null);
                    openRemarkModal(target);
                  }}
                  className="h-[36px] px-4 rounded-full bg-[#1877F2] hover:bg-[#166FE5] text-white text-xs font-bold cursor-pointer"
                >
                  Edit Remark
                </button>
                <button
                  type="button"
                  onClick={() => setViewingCustomer(null)}
                  className="h-[36px] px-4 rounded-full bg-[#E2E8F0] hover:bg-slate-300 text-[#4D4D4D] text-xs font-bold cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Edit Status / Segments / Remark Modal */}
      {editingCustomer && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <form
            onSubmit={handleSaveRemark}
            className="w-full max-w-md bg-white rounded-[8px] border border-[#CBD5E1] shadow-2xl overflow-hidden"
          >
            <div className="px-5 py-3.5 bg-[#1877F2] text-white flex items-center justify-between">
              <span className="font-bold text-sm">
                Update Remark — {editingCustomer.cid}
              </span>
              <button
                type="button"
                onClick={() => setEditingCustomer(null)}
                className="p-1 rounded-full hover:bg-white/15 cursor-pointer"
                aria-label="Close remark modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#334155] mb-1.5">
                  Customer Status
                </label>
                <select
                  value={editStatus}
                  onChange={(e) =>
                    setEditStatus(
                      e.target.value as Exclude<CustomerStatusFilter, "All">
                    )
                  }
                  className="w-full h-[40px] px-3 rounded-[5px] bg-[#F9FAFB] border border-slate-200 text-sm text-[#334155] focus:outline-none focus:border-[#1877F2]"
                >
                  <option value="Unassigned">Unassigned</option>
                  <option value="Important">Important</option>
                  <option value="Fraud">Fraud</option>
                  <option value="Banned">Banned</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#334155] mb-1.5">
                  Segment Tags
                </label>
                <div className="flex flex-wrap gap-2">
                  {(["Lead", "Follow Up", "Wholesale", "Problem"] as const).map(
                    (seg) => {
                      const active = editSegments.includes(seg);
                      return (
                        <button
                          key={seg}
                          type="button"
                          onClick={() => toggleEditSegment(seg)}
                          className={`h-[30px] px-3 rounded-full text-xs font-semibold border cursor-pointer transition-colors ${
                            active
                              ? "bg-[#0C3B79] border-[#0C3B79] text-white"
                              : "bg-white border-[#CBD5E1] text-[#4D4D4D] hover:bg-slate-50"
                          }`}
                        >
                          {seg}
                        </button>
                      );
                    }
                  )}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#334155] mb-1.5">
                  Admin Remark Note
                </label>
                <textarea
                  value={editRemark}
                  onChange={(e) => setEditRemark(e.target.value)}
                  rows={3}
                  placeholder="Write internal follow-up or warning note..."
                  className="w-full p-3 rounded-[5px] bg-[#F9FAFB] border border-slate-200 text-sm text-[#334155] focus:outline-none focus:border-[#1877F2] resize-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-gray-200">
                <button
                  type="button"
                  onClick={() => setEditingCustomer(null)}
                  className="h-[36px] px-4 rounded-full bg-[#E2E8F0] hover:bg-slate-300 text-[#4D4D4D] text-xs font-bold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="h-[36px] px-5 rounded-full bg-[#1877F2] hover:bg-[#166FE5] text-white text-xs font-bold cursor-pointer"
                >
                  Save Remark
                </button>
              </div>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
