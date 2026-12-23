"use client";

import React, { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  Clock,
  Download,
  Eye,
  Package,
  Pencil,
  Plus,
  Search,
  Sparkles,
  Trash2,
  User,
  X,
  XCircle,
  AlertCircle,
} from "lucide-react";
import { TablePaginationFooter } from "@/components/dashboard/TablePaginationFooter";

export type BlogStatus =
  | "Pending Review"
  | "Published"
  | "Needs Revision"
  | "Rejected";

interface HighlightProduct {
  id: string;
  sku: string;
  name: string;
  category: string;
  price: number;
  stock: number;
}

interface BlogSubmissionRecord {
  id: string;
  title: string;
  slug: string;
  authorName: string;
  authorEmail: string;
  category: string;
  excerpt: string;
  content: string;
  coverImageUrl: string;
  views: number;
  submittedAt: string;
  updatedAt: string;
  status: BlogStatus;
  adminNote: string;
  mentionedProductIds: string[];
}

// TODO: Replace with GET /api/admin/products/search when backend is wired.
const CATALOG_PRODUCTS: HighlightProduct[] = [
  {
    id: "prd-101",
    sku: "ESP32-DEV-V1",
    name: "ESP32 WiFi + Bluetooth DevKit V1 (30 Pin)",
    category: "IoT & Wireless",
    price: 520,
    stock: 64,
  },
  {
    id: "prd-102",
    sku: "ARD-UNO-R3",
    name: "Arduino Uno R3 SMD Development Board with Cable",
    category: "Microcontrollers",
    price: 580,
    stock: 112,
  },
  {
    id: "prd-103",
    sku: "L298N-DRV",
    name: "L298N Dual H-Bridge Motor Driver Module",
    category: "Robotics & Motors",
    price: 165,
    stock: 89,
  },
  {
    id: "prd-104",
    sku: "HC-SR04",
    name: "HC-SR04 Ultrasonic Distance Sensor",
    category: "Sensors",
    price: 95,
    stock: 210,
  },
  {
    id: "prd-105",
    sku: "RPI5-8GB",
    name: "Raspberry Pi 5 Model B (8GB RAM)",
    category: "Single Board Computers",
    price: 11800,
    stock: 9,
  },
  {
    id: "prd-106",
    sku: "LIPO-3S-2200",
    name: "11.1V 2200mAh 35C 3S LiPo Battery Pack",
    category: "Power & Battery",
    price: 1850,
    stock: 18,
  },
  {
    id: "prd-107",
    sku: "IMAX-B6-CHG",
    name: "iMAX B6AC V2 Digital LiPo Balance Charger",
    category: "Power & Battery",
    price: 2650,
    stock: 14,
  },
  {
    id: "prd-108",
    sku: "ENC-MOTOR-12V",
    name: "12V 300RPM DC Gear Motor with Optical Encoder",
    category: "Robotics & Motors",
    price: 980,
    stock: 27,
  },
  {
    id: "prd-109",
    sku: "DHT22-SENS",
    name: "DHT22 / AM2302 Digital Temperature & Humidity Sensor",
    category: "Sensors",
    price: 290,
    stock: 76,
  },
];

// TODO: Replace local mock state with GET/PATCH /api/admin/blogs endpoints when backend is wired.
const INITIAL_BLOGS: BlogSubmissionRecord[] = [
  {
    id: "BLG-108",
    title: "ESP32 WiFi Mesh Networking: Complete Hardware Setup Guide",
    slug: "esp32-wifi-mesh-networking-guide",
    authorName: "Engr. Nayeem Islam",
    authorEmail: "nayeem.iot@gmail.com",
    category: "IoT & Wireless",
    excerpt:
      "Step-by-step guide to creating a self-healing ESP32 mesh network for smart agriculture and indoor sensor grids.",
    content:
      "In this guide, we walk through wiring multiple ESP32 nodes, configuring painlessMesh, and reading DHT22 telemetry reliably over long ranges without a central WiFi router.",
    coverImageUrl: "/images/brand-logo.svg",
    views: 18420,
    submittedAt: "Today at 10:15 AM",
    updatedAt: "Today at 10:15 AM",
    status: "Pending Review",
    adminNote: "",
    mentionedProductIds: ["prd-101", "prd-109"],
  },
  {
    id: "BLG-107",
    title: "Building an Autonomous Obstacle Avoidance Robot with Arduino",
    slug: "autonomous-obstacle-avoidance-robot-arduino",
    authorName: "Robotics Club BUET",
    authorEmail: "club.robotics@buet.ac.bd",
    category: "Robotics & AI",
    excerpt:
      "Learn how to pair Arduino Uno R3 with an HC-SR04 ultrasonic sensor and L298N motor driver for fast obstacle detection.",
    content:
      "We cover chassis assembly, wiring the L298N driver safely, tuning ultrasonic echo thresholds, and uploading clean non-blocking Arduino control code.",
    coverImageUrl: "/images/brand-logo.svg",
    views: 12980,
    submittedAt: "Yesterday",
    updatedAt: "Yesterday",
    status: "Pending Review",
    adminNote: "",
    mentionedProductIds: ["prd-102", "prd-103", "prd-104"],
  },
  {
    id: "BLG-106",
    title: "LiPo Battery Safety & Power Management for Drone Pilots",
    slug: "lipo-battery-safety-power-management",
    authorName: "Faishal Mahmud",
    authorEmail: "faishal.fpv@gmail.com",
    category: "Power Systems",
    excerpt:
      "Essential charging, storage voltage, and discharge habits to extend 3S LiPo pack life and prevent overheating.",
    content:
      "Always balance-charge multi-cell LiPo batteries using a dedicated smart charger. Keep storage voltage around 3.8V per cell and inspect packs for puffing before flight.",
    coverImageUrl: "/images/brand-logo.svg",
    views: 34100,
    submittedAt: "Nov 14, 2026",
    updatedAt: "Nov 15, 2026",
    status: "Published",
    adminNote: "Approved and verified battery specs with Power category stock.",
    mentionedProductIds: ["prd-106", "prd-107"],
  },
  {
    id: "BLG-105",
    title: "Raspberry Pi 5 vs Pi 4: Real-World Benchmark in Bangladesh",
    slug: "raspberry-pi-5-vs-pi-4-benchmark",
    authorName: "Tanvir Rahman",
    authorEmail: "tanvir.dev@outlook.com",
    category: "Single Board Computers",
    excerpt:
      "Comparing thermal performance, power draw, and local AI inference speed under typical room temperatures.",
    content:
      "Our benchmark runs Docker, Home Assistant, and OpenCV object detection side by side on Raspberry Pi 5 8GB and Raspberry Pi 4 8GB.",
    coverImageUrl: "/images/brand-logo.svg",
    views: 45800,
    submittedAt: "Nov 12, 2026",
    updatedAt: "Nov 12, 2026",
    status: "Published",
    adminNote: "Featured on homepage blog carousel.",
    mentionedProductIds: ["prd-105"],
  },
  {
    id: "BLG-104",
    title: "PID Controller Tuning on DC Motors Using Optical Encoders",
    slug: "pid-controller-tuning-dc-motors",
    authorName: "Dr. Farhan Kabir",
    authorEmail: "farhan.kabir@uni.edu.bd",
    category: "Embedded Systems",
    excerpt:
      "Practical walkthrough of Kp, Ki, and Kd tuning for smooth speed control on encoder-equipped 12V gear motors.",
    content:
      "Optical encoders give accurate RPM feedback needed for closed-loop PID motor control. We show step responses before and after derivative damping.",
    coverImageUrl: "/images/brand-logo.svg",
    views: 8940,
    submittedAt: "Nov 10, 2026",
    updatedAt: "Nov 11, 2026",
    status: "Needs Revision",
    adminNote: "Please add clearer wiring diagram label for encoder A/B pins.",
    mentionedProductIds: ["prd-108", "prd-102"],
  },
  {
    id: "BLG-103",
    title: "Unverified Cheap Charger Review (Duplicate Draft)",
    slug: "unverified-cheap-charger-review",
    authorName: "Guest Maker",
    authorEmail: "guest123@gmail.com",
    category: "Power Systems",
    excerpt: "Short comparison draft without test measurements.",
    content: "Draft text submitted without voltage or current measurements.",
    coverImageUrl: "/images/brand-logo.svg",
    views: 120,
    submittedAt: "Nov 08, 2026",
    updatedAt: "Nov 09, 2026",
    status: "Rejected",
    adminNote: "Rejected due to missing test data and duplicate topic.",
    mentionedProductIds: [],
  },
];

const CATEGORIES = [
  "IoT & Wireless",
  "Robotics & AI",
  "Power Systems",
  "Single Board Computers",
  "Embedded Systems",
  "Sensors & Modules",
];

const STATUS_FILTERS: ("All" | BlogStatus)[] = [
  "All",
  "Pending Review",
  "Published",
  "Needs Revision",
  "Rejected",
];

const STATUS_BADGE_STYLES: Record<BlogStatus, string> = {
  "Pending Review": "bg-amber-50 text-amber-700 border-amber-300",
  Published: "bg-emerald-50 text-emerald-700 border-emerald-300",
  "Needs Revision": "bg-blue-50 text-[#1877F2] border-blue-200",
  Rejected: "bg-rose-50 text-rose-700 border-rose-200",
};

function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

function formatBdt(amount: number): string {
  return `?${amount.toLocaleString("en-US")}`;
}

export const BlogPanelContent: React.FC = () => {
  const searchParams = useSearchParams();
  const initialStatusParam = searchParams.get("status");
  const validInitialStatus: "All" | BlogStatus = STATUS_FILTERS.includes(
    initialStatusParam as "All" | BlogStatus
  )
    ? (initialStatusParam as "All" | BlogStatus)
    : "All";

  const [blogs, setBlogs] = useState<BlogSubmissionRecord[]>(INITIAL_BLOGS);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState<"All" | BlogStatus>(
    validInitialStatus
  );
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const [toast, setToast] = useState<string | null>(null);

  // Sync URL query status changes (e.g. clicking sidebar submenu)
  const [lastParam, setLastParam] = useState<string | null>(initialStatusParam);
  if (initialStatusParam !== lastParam) {
    setLastParam(initialStatusParam);
    setStatusFilter(validInitialStatus);
    setCurrentPage(1);
  }

  // Review / Edit / Highlight Products modal state
  const [editingBlog, setEditingBlog] = useState<BlogSubmissionRecord | null>(
    null
  );
  const [modalTab, setModalTab] = useState<"content" | "products" | "preview">(
    "content"
  );
  const [productSearch, setProductSearch] = useState("");

  // Editable draft fields inside modal
  const [draftTitle, setDraftTitle] = useState("");
  const [draftSlug, setDraftSlug] = useState("");
  const [draftCategory, setDraftCategory] = useState(CATEGORIES[0]);
  const [draftExcerpt, setDraftExcerpt] = useState("");
  const [draftContent, setDraftContent] = useState("");
  const [draftCoverUrl, setDraftCoverUrl] = useState("");
  const [draftStatus, setDraftStatus] = useState<BlogStatus>("Pending Review");
  const [draftAdminNote, setDraftAdminNote] = useState("");
  const [draftProductIds, setDraftProductIds] = useState<string[]>([]);

  const productMap = useMemo(() => {
    const map = new Map<string, HighlightProduct>();
    for (const p of CATALOG_PRODUCTS) {
      map.set(p.id, p);
    }
    return map;
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  };

  const openEditor = (
    blog: BlogSubmissionRecord,
    tab: "content" | "products" | "preview" = "content"
  ) => {
    setEditingBlog(blog);
    setModalTab(tab);
    setProductSearch("");
    setDraftTitle(blog.title);
    setDraftSlug(blog.slug);
    setDraftCategory(blog.category);
    setDraftExcerpt(blog.excerpt);
    setDraftContent(blog.content);
    setDraftCoverUrl(blog.coverImageUrl);
    setDraftStatus(blog.status);
    setDraftAdminNote(blog.adminNote);
    setDraftProductIds([...blog.mentionedProductIds]);
  };

  const filteredBlogs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return blogs.filter((b) => {
      if (statusFilter !== "All" && b.status !== statusFilter) return false;
      if (categoryFilter !== "All" && b.category !== categoryFilter) return false;
      if (!q) return true;
      return (
        b.id.toLowerCase().includes(q) ||
        b.title.toLowerCase().includes(q) ||
        b.authorName.toLowerCase().includes(q) ||
        b.authorEmail.toLowerCase().includes(q) ||
        b.category.toLowerCase().includes(q)
      );
    });
  }, [blogs, searchQuery, statusFilter, categoryFilter]);

  const totalRecords = filteredBlogs.length;
  const totalPages = Math.max(1, Math.ceil(totalRecords / pageSize));
  const safeCurrentPage = Math.min(currentPage, totalPages);
  const paginatedBlogs = useMemo(() => {
    const start = (safeCurrentPage - 1) * pageSize;
    return filteredBlogs.slice(start, start + pageSize);
  }, [filteredBlogs, safeCurrentPage, pageSize]);

  const filteredCatalog = useMemo(() => {
    const q = productSearch.trim().toLowerCase();
    if (!q) return CATALOG_PRODUCTS;
    return CATALOG_PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
    );
  }, [productSearch]);

  const handleToggleProduct = (productId: string) => {
    setDraftProductIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const handleMoveProduct = (index: number, direction: -1 | 1) => {
    setDraftProductIds((prev) => {
      const nextIndex = index + direction;
      if (nextIndex < 0 || nextIndex >= prev.length) return prev;
      const copy = [...prev];
      const [moved] = copy.splice(index, 1);
      copy.splice(nextIndex, 0, moved);
      return copy;
    });
  };

  const handleSaveBlog = (overrideStatus?: BlogStatus) => {
    if (!editingBlog) return;
    if (!draftTitle.trim()) {
      showToast("Blog title cannot be empty.");
      return;
    }
    const finalStatus = overrideStatus ?? draftStatus;
    const nowLabel = "Just now";
    // TODO: Wire PATCH /api/admin/blogs/:id (including mentionedProductIds)
    // and PATCH /api/admin/blogs/:id/status
    setBlogs((prev) =>
      prev.map((b) =>
        b.id === editingBlog.id
          ? {
              ...b,
              title: draftTitle.trim(),
              slug: draftSlug.trim() || slugify(draftTitle),
              category: draftCategory,
              excerpt: draftExcerpt.trim(),
              content: draftContent.trim(),
              coverImageUrl: draftCoverUrl.trim(),
              status: finalStatus,
              adminNote: draftAdminNote.trim(),
              mentionedProductIds: draftProductIds,
              updatedAt: nowLabel,
            }
          : b
      )
    );
    showToast(
      overrideStatus === "Published"
        ? `${editingBlog.id} approved & published with ${draftProductIds.length} highlighted product(s).`
        : `Saved changes for ${editingBlog.id} (${finalStatus}).`
    );
    setEditingBlog(null);
  };

  const handleQuickStatus = (blog: BlogSubmissionRecord, status: BlogStatus) => {
    // TODO: Wire PATCH /api/admin/blogs/:id/status
    setBlogs((prev) =>
      prev.map((b) =>
        b.id === blog.id ? { ...b, status, updatedAt: "Just now" } : b
      )
    );
    showToast(`${blog.id} marked as ${status}.`);
  };

  const handleDelete = (blog: BlogSubmissionRecord) => {
    // TODO: Wire DELETE /api/admin/blogs/:id
    setBlogs((prev) => prev.filter((b) => b.id !== blog.id));
    setSelectedIds((prev) => prev.filter((id) => id !== blog.id));
    showToast(`Deleted ${blog.id}.`);
  };

  const handleExportCsv = () => {
    const rows =
      selectedIds.length > 0
        ? filteredBlogs.filter((b) => selectedIds.includes(b.id))
        : filteredBlogs;
    const header = [
      "ID",
      "Title",
      "Author",
      "Author Email",
      "Category",
      "Status",
      "Views",
      "Highlighted Product SKUs",
      "Submitted At",
      "Updated At",
    ];
    const esc = (v: string | number) => `"${String(v).replace(/"/g, '""')}"`;
    const csv = [
      header.map(esc).join(","),
      ...rows.map((b) =>
        [
          b.id,
          b.title,
          b.authorName,
          b.authorEmail,
          b.category,
          b.status,
          b.views,
          b.mentionedProductIds
            .map((id) => productMap.get(id)?.sku ?? id)
            .join(" | "),
          b.submittedAt,
          b.updatedAt,
        ]
          .map(esc)
          .join(",")
      ),
    ].join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "blogs-moderation.csv";
    link.click();
    URL.revokeObjectURL(url);
    showToast(`Exported ${rows.length} blog(s) to CSV.`);
  };

  const counts = useMemo(() => {
    return {
      total: blogs.length,
      pending: blogs.filter((b) => b.status === "Pending Review").length,
      published: blogs.filter((b) => b.status === "Published").length,
      withProducts: blogs.filter((b) => b.mentionedProductIds.length > 0).length,
      totalViews: blogs.reduce((sum, b) => sum + b.views, 0),
    };
  }, [blogs]);

  const allVisibleSelected =
    paginatedBlogs.length > 0 &&
    paginatedBlogs.every((b) => selectedIds.includes(b.id));

  const toggleSelectAll = () => {
    if (allVisibleSelected) {
      const visible = new Set(paginatedBlogs.map((b) => b.id));
      setSelectedIds((prev) => prev.filter((id) => !visible.has(id)));
    } else {
      setSelectedIds((prev) =>
        Array.from(new Set([...prev, ...paginatedBlogs.map((b) => b.id)]))
      );
    }
  };

  const toggleSelectRow = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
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

      {/* Header */}
      <div className="bg-white border border-[#E2E8F0] rounded-[6px] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 shadow-xs">
        <div>
          <div className="flex items-center gap-2 text-[11px] font-semibold text-[#64748B] uppercase tracking-wider">
            <span>Editorial</span>
            <span>/</span>
            <span className="text-[#1877F2]">Blog Moderation</span>
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-[#0C3B79] tracking-tight mt-0.5">
            Blog Submissions &amp; Product Highlights
          </h1>
          <p className="text-xs sm:text-sm text-[#64748B] mt-0.5">
            Users submit blogs from the storefront. Review, edit, approve, and
            mention products to highlight on each blog details page.
          </p>
        </div>

        <button
          type="button"
          onClick={handleExportCsv}
          className="h-[38px] px-5 rounded-full bg-[#1877F2] hover:bg-[#166FE5] text-white text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer shrink-0"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Export CSV</span>
        </button>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="bg-white rounded-[6px] p-4 border border-[#E2E8F0] shadow-xs">
          <span className="text-[11px] font-semibold text-[#64748B] uppercase">
            Pending Approval
          </span>
          <div className="mt-1.5 flex items-baseline gap-2">
            <span className="text-2xl font-black text-amber-600">
              {counts.pending}
            </span>
            <span className="text-[11px] font-semibold text-amber-700">
              Awaiting review
            </span>
          </div>
        </div>
        <div className="bg-white rounded-[6px] p-4 border border-[#E2E8F0] shadow-xs">
          <span className="text-[11px] font-semibold text-[#64748B] uppercase">
            Published Live
          </span>
          <div className="mt-1.5 flex items-baseline gap-2">
            <span className="text-2xl font-black text-emerald-600">
              {counts.published}
            </span>
            <span className="text-[11px] font-semibold text-emerald-700">
              Of {counts.total} total
            </span>
          </div>
        </div>
        <div className="bg-white rounded-[6px] p-4 border border-[#E2E8F0] shadow-xs">
          <span className="text-[11px] font-semibold text-[#64748B] uppercase">
            With Highlighted Products
          </span>
          <div className="mt-1.5 flex items-baseline gap-2">
            <span className="text-2xl font-black text-[#1877F2]">
              {counts.withProducts}
            </span>
            <span className="text-[11px] font-semibold text-[#64748B]">
              Linked posts
            </span>
          </div>
        </div>
        <div className="bg-white rounded-[6px] p-4 border border-[#E2E8F0] shadow-xs">
          <span className="text-[11px] font-semibold text-[#64748B] uppercase">
            Total Views
          </span>
          <div className="mt-1.5 flex items-baseline gap-2">
            <span className="text-2xl font-black text-[#0C3B79]">
              {(counts.totalViews / 1000).toFixed(1)}K
            </span>
            <span className="text-[11px] font-semibold text-[#64748B]">
              Lifetime reads
            </span>
          </div>
        </div>
      </div>

      {/* Filter Card */}
      <div className="bg-white border border-slate-200 rounded-[5px] p-3 sm:p-4 space-y-3 shadow-xs">
        <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-2.5">
          <div className="relative flex-1 min-w-[220px]">
            <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search by Blog ID, Title, Author, Email, Category..."
              className="w-full h-[40px] pl-10 pr-4 rounded-full bg-[#F9FAFB] border border-slate-200 text-sm text-[#334155] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#1877F2] hover:border-[#1877F2]/70 transition-colors"
            />
          </div>

          <select
            value={categoryFilter}
            onChange={(e) => {
              setCategoryFilter(e.target.value);
              setCurrentPage(1);
            }}
            aria-label="Filter by blog category"
            className="h-[40px] px-4 rounded-full bg-[#F9FAFB] border border-slate-200 text-xs font-semibold text-[#334155] focus:outline-none focus:border-[#1877F2] cursor-pointer hover:border-[#1877F2]/70 transition-colors"
          >
            <option value="All">All Categories</option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="bg-[#F9FAFB] rounded-[5px] p-2 border border-gray-200 flex flex-wrap items-center gap-2">
          {STATUS_FILTERS.map((status) => {
            const active = statusFilter === status;
            const count =
              status === "All"
                ? blogs.length
                : blogs.filter((b) => b.status === status).length;
            return (
              <button
                key={status}
                type="button"
                onClick={() => {
                  setStatusFilter(status);
                  setCurrentPage(1);
                }}
                className={`h-[34px] px-4 rounded-full text-xs font-semibold flex items-center gap-1.5 border transition-colors cursor-pointer ${
                  active
                    ? "bg-[#1877F2] border-[#1877F2] text-white shadow-xs"
                    : "bg-white border-slate-200 text-[#4D4D4D] hover:bg-slate-50"
                }`}
              >
                <span>{status}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                    active
                      ? "bg-white/20 text-white"
                      : "bg-slate-100 text-[#64748B]"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Blog Table (Scoped Horizontal Scroll) */}
      <div className="w-full overflow-x-auto pb-2">
        <div className="min-w-[1080px] space-y-0 divide-y divide-slate-200">
          {/* Header Strip */}
          <div className="h-[44px] bg-[#F9FAFB] border border-slate-200 rounded-[4px] grid grid-cols-[44px_minmax(320px,2.2fr)_minmax(180px,1.1fr)_minmax(210px,1.3fr)_140px_190px] items-center px-3 text-xs font-bold text-[#4D4D4D]">
            <div className="flex items-center justify-center">
              <input
                type="checkbox"
                checked={allVisibleSelected}
                onChange={toggleSelectAll}
                aria-label="Select all blogs on this page"
                className="w-4 h-4 rounded border-slate-200 accent-[#1877F2] cursor-pointer"
              />
            </div>
            <div>Blog Submission (Title + Category)</div>
            <div>Submitted By (Client)</div>
            <div>Highlighted Products</div>
            <div className="text-center">Status</div>
            <div className="text-center">Action</div>
          </div>

          {paginatedBlogs.length === 0 && (
            <div className="bg-white border-2 border-[#E2E8F0] rounded-[4px] py-14 text-center space-y-2">
              <p className="text-sm font-semibold text-[#4D4D4D]">
                No blog submissions match the selected filters.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setCategoryFilter("All");
                  setStatusFilter("All");
                  setCurrentPage(1);
                }}
                className="text-xs font-semibold text-[#1877F2] hover:underline cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          )}

          {paginatedBlogs.map((blog, index) => {
            const serial = (safeCurrentPage - 1) * pageSize + index + 1;
            const isSelected = selectedIds.includes(blog.id);
            const mentionedProducts = blog.mentionedProductIds
              .map((id) => productMap.get(id))
              .filter(Boolean) as HighlightProduct[];

            return (
              <div
                key={blog.id}
                className={`bg-white border-2 rounded-[4px] overflow-hidden transition-colors ${
                  isSelected ? "border-[#1877F2]" : "border-[#E2E8F0]"
                }`}
              >
                {/* Top Strip */}
                <div className="h-[34px] bg-[#E2E8F0] px-3 flex items-center justify-between text-[11px] text-[#334155]">
                  <div className="flex items-center gap-2.5">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => toggleSelectRow(blog.id)}
                      aria-label={`Select blog ${blog.id}`}
                      className="w-4 h-4 rounded border-slate-200 accent-[#1877F2] cursor-pointer"
                    />
                    <span className="px-2 py-0.5 rounded-[2px] bg-white border border-[#CBD5E1] font-bold text-[#4D4D4D]">
                      {serial}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-white border border-[#CBD5E1] font-mono font-bold text-[#0C3B79]">
                      {blog.id}
                    </span>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/80 border border-[#CBD5E1] font-semibold">
                      <Clock className="w-3 h-3 text-[#64748B]" />
                      {blog.submittedAt}
                    </span>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/80 border border-[#CBD5E1] font-semibold">
                      <Eye className="w-3 h-3 text-[#64748B]" />
                      {blog.views.toLocaleString("en-US")} views
                    </span>
                  </div>
                  <span className="text-[10px] font-semibold text-[#475569]">
                    Updated: {blog.updatedAt}
                  </span>
                </div>

                {/* Body */}
                <div className="grid grid-cols-[44px_minmax(320px,2.2fr)_minmax(180px,1.1fr)_minmax(210px,1.3fr)_140px_190px] items-center px-3 py-4 gap-3">
                  <div />

                  {/* Blog Title & Excerpt */}
                  <div className="min-w-0 space-y-1 pr-2">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded-full bg-blue-50 text-[#1877F2] text-[10px] font-bold border border-blue-200 shrink-0">
                        {blog.category}
                      </span>
                      <span className="text-[10px] font-semibold text-[#64748B] truncate">
                        Client Submission
                      </span>
                    </div>
                    <h3 className="text-sm font-bold text-[#0C3B79] leading-snug">
                      {blog.title}
                    </h3>
                    <p className="text-xs text-[#64748B] line-clamp-2">
                      {blog.excerpt}
                    </p>
                    {blog.adminNote && (
                      <p className="text-[11px] text-[#475569] bg-[#F8FAFC] border border-[#E2E8F0] rounded px-2 py-1 mt-1">
                        <span className="font-bold">Admin Note: </span>
                        {blog.adminNote}
                      </p>
                    )}
                  </div>

                  {/* Author */}
                  <div className="min-w-0 space-y-0.5">
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#1E293B]">
                      <User className="w-3.5 h-3.5 text-[#1877F2] shrink-0" />
                      <span className="truncate">{blog.authorName}</span>
                    </div>
                    <div className="text-[11px] text-[#64748B] truncate pl-5">
                      {blog.authorEmail}
                    </div>
                  </div>

                  {/* Highlighted Products */}
                  <div className="space-y-1.5">
                    {mentionedProducts.length > 0 ? (
                      <div className="flex flex-wrap gap-1">
                        {mentionedProducts.slice(0, 2).map((p) => (
                          <span
                            key={p.id}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[10px] font-semibold max-w-[190px]"
                            title={`${p.name} (${formatBdt(p.price)})`}
                          >
                            <Package className="w-3 h-3 shrink-0" />
                            <span className="truncate">{p.sku}</span>
                          </span>
                        ))}
                        {mentionedProducts.length > 2 && (
                          <span className="px-2 py-0.5 rounded-full bg-slate-100 border border-slate-200 text-[#475569] text-[10px] font-bold">
                            +{mentionedProducts.length - 2} more
                          </span>
                        )}
                      </div>
                    ) : (
                      <span className="text-[11px] text-amber-700 font-medium">
                        No products linked yet
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={() => openEditor(blog, "products")}
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-[#1877F2] hover:underline cursor-pointer"
                    >
                      <Plus className="w-3 h-3" />
                      <span>
                        {mentionedProducts.length > 0
                          ? `Manage Products (${mentionedProducts.length})`
                          : "Mention Products"}
                      </span>
                    </button>
                  </div>

                  {/* Status */}
                  <div className="flex flex-col items-center justify-center gap-1">
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold border ${STATUS_BADGE_STYLES[blog.status]}`}
                    >
                      {blog.status === "Published" && (
                        <CheckCircle2 className="w-3 h-3" />
                      )}
                      {blog.status === "Pending Review" && (
                        <Clock className="w-3 h-3" />
                      )}
                      {blog.status === "Needs Revision" && (
                        <AlertCircle className="w-3 h-3" />
                      )}
                      {blog.status === "Rejected" && (
                        <XCircle className="w-3 h-3" />
                      )}
                      {blog.status}
                    </span>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center justify-center gap-1.5">
                    {blog.status !== "Published" && (
                      <button
                        type="button"
                        onClick={() => handleQuickStatus(blog, "Published")}
                        title="Approve & Publish"
                        className="w-[30px] h-[30px] rounded-full bg-emerald-50 border border-emerald-300 text-emerald-700 hover:bg-emerald-100 flex items-center justify-center cursor-pointer transition-colors"
                      >
                        <CheckCircle2 className="w-4 h-4" />
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => openEditor(blog, "content")}
                      title="Review & Edit Blog"
                      className="w-[30px] h-[30px] rounded-full bg-white border border-[#CBD5E1] text-[#475569] hover:text-[#1877F2] hover:border-[#1877F2] flex items-center justify-center cursor-pointer transition-colors"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => openEditor(blog, "preview")}
                      title="Preview Blog Details & Highlighted Products"
                      className="w-[30px] h-[30px] rounded-full bg-white border border-[#CBD5E1] text-[#475569] hover:text-[#1877F2] hover:border-[#1877F2] flex items-center justify-center cursor-pointer transition-colors"
                    >
                      <Eye className="w-3.5 h-3.5" />
                    </button>

                    {blog.status !== "Rejected" && (
                      <button
                        type="button"
                        onClick={() => handleQuickStatus(blog, "Rejected")}
                        title="Reject Submission"
                        className="w-[30px] h-[30px] rounded-full bg-white border border-[#CBD5E1] text-amber-600 hover:bg-amber-50 hover:border-amber-300 flex items-center justify-center cursor-pointer transition-colors"
                      >
                        <XCircle className="w-3.5 h-3.5" />
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => handleDelete(blog)}
                      title="Delete Blog"
                      className="w-[30px] h-[30px] rounded-full bg-white border border-[#CBD5E1] text-red-500 hover:bg-red-50 hover:border-red-300 flex items-center justify-center cursor-pointer transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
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

      {/* Review / Edit / Highlight Products Modal */}
      {editingBlog && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5">
          <div className="w-full max-w-4xl max-h-[92vh] bg-white rounded-[8px] border border-[#CBD5E1] shadow-2xl flex flex-col overflow-hidden">
            {/* Modal Header */}
            <div className="px-5 py-3.5 bg-[#0C3B79] text-white flex items-center justify-between shrink-0">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-sm">
                    Review &amp; Edit Blog
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-white/15 font-mono text-[11px] font-semibold">
                    {editingBlog.id}
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-white/15 text-[10px] font-semibold">
                    By {editingBlog.authorName}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setEditingBlog(null)}
                className="p-1 rounded-full hover:bg-white/15 cursor-pointer"
                aria-label="Close blog modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Tabs */}
            <div className="px-5 py-2.5 bg-[#F8FAFC] border-b border-[#E2E8F0] flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setModalTab("content")}
                className={`h-[34px] px-4 rounded-full text-xs font-bold flex items-center gap-1.5 border cursor-pointer transition-colors ${
                  modalTab === "content"
                    ? "bg-[#1877F2] border-[#1877F2] text-white"
                    : "bg-white border-[#CBD5E1] text-[#475569] hover:bg-slate-50"
                }`}
              >
                <Pencil className="w-3.5 h-3.5" />
                <span>Edit &amp; Moderate</span>
              </button>
              <button
                type="button"
                onClick={() => setModalTab("products")}
                className={`h-[34px] px-4 rounded-full text-xs font-bold flex items-center gap-1.5 border cursor-pointer transition-colors ${
                  modalTab === "products"
                    ? "bg-[#1877F2] border-[#1877F2] text-white"
                    : "bg-white border-[#CBD5E1] text-[#475569] hover:bg-slate-50"
                }`}
              >
                <Package className="w-3.5 h-3.5" />
                <span>Mentioned Products ({draftProductIds.length})</span>
              </button>
              <button
                type="button"
                onClick={() => setModalTab("preview")}
                className={`h-[34px] px-4 rounded-full text-xs font-bold flex items-center gap-1.5 border cursor-pointer transition-colors ${
                  modalTab === "preview"
                    ? "bg-[#1877F2] border-[#1877F2] text-white"
                    : "bg-white border-[#CBD5E1] text-[#475569] hover:bg-slate-50"
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Details Page Preview</span>
              </button>
            </div>

            {/* Modal Body */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {modalTab === "content" && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <label className="block text-xs font-bold text-[#334155] mb-1">
                        Blog Title *
                      </label>
                      <input
                        type="text"
                        value={draftTitle}
                        onChange={(e) => setDraftTitle(e.target.value)}
                        className="w-full h-[42px] px-3.5 rounded-[5px] bg-[#F9FAFB] border border-slate-200 text-sm text-[#1E293B] focus:outline-none focus:border-[#1877F2]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#334155] mb-1">
                        URL Slug
                      </label>
                      <input
                        type="text"
                        value={draftSlug}
                        onChange={(e) => setDraftSlug(e.target.value)}
                        placeholder={slugify(draftTitle)}
                        className="w-full h-[40px] px-3 rounded-[5px] bg-[#F9FAFB] border border-slate-200 text-xs font-mono text-[#334155] focus:outline-none focus:border-[#1877F2]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#334155] mb-1">
                        Category
                      </label>
                      <select
                        value={draftCategory}
                        onChange={(e) => setDraftCategory(e.target.value)}
                        className="w-full h-[40px] px-3 rounded-[5px] bg-[#F9FAFB] border border-slate-200 text-sm text-[#334155] focus:outline-none focus:border-[#1877F2]"
                      >
                        {CATEGORIES.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#334155] mb-1">
                        Approval Status
                      </label>
                      <select
                        value={draftStatus}
                        onChange={(e) =>
                          setDraftStatus(e.target.value as BlogStatus)
                        }
                        className="w-full h-[40px] px-3 rounded-[5px] bg-[#F9FAFB] border border-slate-200 text-sm text-[#334155] focus:outline-none focus:border-[#1877F2]"
                      >
                        <option value="Pending Review">Pending Review</option>
                        <option value="Published">Published (Approved)</option>
                        <option value="Needs Revision">Needs Revision</option>
                        <option value="Rejected">Rejected</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#334155] mb-1">
                        Cover Image URL
                      </label>
                      <input
                        type="text"
                        value={draftCoverUrl}
                        onChange={(e) => setDraftCoverUrl(e.target.value)}
                        className="w-full h-[40px] px-3 rounded-[5px] bg-[#F9FAFB] border border-slate-200 text-xs text-[#334155] focus:outline-none focus:border-[#1877F2]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#334155] mb-1">
                      Short Excerpt
                    </label>
                    <textarea
                      value={draftExcerpt}
                      onChange={(e) => setDraftExcerpt(e.target.value)}
                      rows={2}
                      className="w-full p-3 rounded-[5px] bg-[#F9FAFB] border border-slate-200 text-sm text-[#334155] focus:outline-none focus:border-[#1877F2] resize-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#334155] mb-1">
                      Blog Content
                    </label>
                    <textarea
                      value={draftContent}
                      onChange={(e) => setDraftContent(e.target.value)}
                      rows={5}
                      className="w-full p-3 rounded-[5px] bg-[#F9FAFB] border border-slate-200 text-sm text-[#334155] focus:outline-none focus:border-[#1877F2]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#334155] mb-1">
                      Admin Moderation Note (optional feedback for author)
                    </label>
                    <textarea
                      value={draftAdminNote}
                      onChange={(e) => setDraftAdminNote(e.target.value)}
                      rows={2}
                      placeholder="e.g., Added missing wiring diagram note or approved for homepage."
                      className="w-full p-3 rounded-[5px] bg-amber-50/40 border border-amber-300 text-xs text-[#334155] focus:outline-none focus:border-[#1877F2] resize-none"
                    />
                  </div>
                </div>
              )}

              {modalTab === "products" && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                  {/* Left: Search Catalog */}
                  <div className="space-y-3">
                    <div>
                      <h4 className="text-xs font-bold text-[#0C3B79] uppercase tracking-wider">
                        Search Store Products to Mention
                      </h4>
                      <p className="text-[11px] text-[#64748B]">
                        Selected products will be highlighted on the storefront
                        blog details page.
                      </p>
                    </div>

                    <div className="relative">
                      <Search className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="text"
                        value={productSearch}
                        onChange={(e) => setProductSearch(e.target.value)}
                        placeholder="Search by product name, SKU, or category..."
                        className="w-full h-[38px] pl-9 pr-3 rounded-full bg-[#F9FAFB] border border-slate-200 text-xs text-[#334155] focus:outline-none focus:border-[#1877F2] hover:border-[#1877F2]/70 transition-colors"
                      />
                    </div>

                    <div className="border border-[#E2E8F0] rounded-[6px] divide-y divide-[#E2E8F0] max-h-[340px] overflow-y-auto">
                      {filteredCatalog.map((product) => {
                        const selected = draftProductIds.includes(product.id);
                        return (
                          <div
                            key={product.id}
                            className={`p-3 flex items-center justify-between gap-3 ${
                              selected ? "bg-blue-50/60" : "bg-white"
                            }`}
                          >
                            <div className="min-w-0">
                              <div className="text-xs font-bold text-[#1E293B] truncate">
                                {product.name}
                              </div>
                              <div className="text-[11px] text-[#64748B]">
                                {product.sku} • {product.category} •{" "}
                                <span className="font-bold text-[#0C3B79]">
                                  {formatBdt(product.price)}
                                </span>
                              </div>
                            </div>

                            <button
                              type="button"
                              onClick={() => handleToggleProduct(product.id)}
                              className={`h-[30px] px-3 rounded-full text-[11px] font-bold shrink-0 cursor-pointer border transition-colors ${
                                selected
                                  ? "bg-emerald-600 border-emerald-600 text-white hover:bg-emerald-700"
                                  : "bg-white border-[#1877F2] text-[#1877F2] hover:bg-blue-50"
                              }`}
                            >
                              {selected ? "Mentioned" : "+ Mention"}
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Right: Selected Order */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-xs font-bold text-[#0C3B79] uppercase tracking-wider">
                          Highlighted Order ({draftProductIds.length})
                        </h4>
                        <p className="text-[11px] text-[#64748B]">
                          Use arrows to control display order on the blog page.
                        </p>
                      </div>
                      {draftProductIds.length > 0 && (
                        <button
                          type="button"
                          onClick={() => setDraftProductIds([])}
                          className="text-[11px] font-semibold text-red-600 hover:underline cursor-pointer"
                        >
                          Clear all
                        </button>
                      )}
                    </div>

                    {draftProductIds.length === 0 ? (
                      <div className="border-2 border-dashed border-[#CBD5E1] rounded-[6px] p-8 text-center text-xs text-[#64748B]">
                        No products mentioned yet. Select products from the left
                        list to highlight them inside this blog post.
                      </div>
                    ) : (
                      <div className="space-y-2 max-h-[385px] overflow-y-auto pr-1">
                        {draftProductIds.map((pid, idx) => {
                          const p = productMap.get(pid);
                          if (!p) return null;
                          return (
                            <div
                              key={pid}
                              className="p-3 rounded-[6px] bg-[#F8FAFC] border border-[#CBD5E1] flex items-center justify-between gap-2"
                            >
                              <div className="flex items-center gap-2.5 min-w-0">
                                <span className="w-6 h-6 rounded-full bg-[#0C3B79] text-white text-[10px] font-bold flex items-center justify-center shrink-0">
                                  {idx + 1}
                                </span>
                                <div className="min-w-0">
                                  <div className="text-xs font-bold text-[#1E293B] truncate">
                                    {p.name}
                                  </div>
                                  <div className="text-[11px] text-[#64748B]">
                                    {p.sku} • {formatBdt(p.price)} •{" "}
                                    <span className="text-emerald-700 font-semibold">
                                      {p.stock} in stock
                                    </span>
                                  </div>
                                </div>
                              </div>

                              <div className="flex items-center gap-1 shrink-0">
                                <button
                                  type="button"
                                  onClick={() => handleMoveProduct(idx, -1)}
                                  disabled={idx === 0}
                                  title="Move up"
                                  className="w-6 h-6 rounded border border-[#CBD5E1] bg-white text-[#475569] disabled:opacity-30 flex items-center justify-center cursor-pointer"
                                >
                                  <ArrowUp className="w-3 h-3" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleMoveProduct(idx, 1)}
                                  disabled={idx === draftProductIds.length - 1}
                                  title="Move down"
                                  className="w-6 h-6 rounded border border-[#CBD5E1] bg-white text-[#475569] disabled:opacity-30 flex items-center justify-center cursor-pointer"
                                >
                                  <ArrowDown className="w-3 h-3" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleToggleProduct(pid)}
                                  title="Remove product"
                                  className="w-6 h-6 rounded border border-red-200 bg-red-50 text-red-600 flex items-center justify-center cursor-pointer"
                                >
                                  <Trash2 className="w-3 h-3" />
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {modalTab === "preview" && (
                <div className="space-y-5">
                  <div className="border border-[#E2E8F0] rounded-[8px] p-5 bg-[#F9FAFB] space-y-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-blue-50 border border-blue-200 text-[#1877F2] text-[11px] font-bold">
                        {draftCategory}
                      </span>
                      <span
                        className={`px-2.5 py-0.5 rounded-full border text-[11px] font-bold ${STATUS_BADGE_STYLES[draftStatus]}`}
                      >
                        {draftStatus}
                      </span>
                      <span className="text-[11px] text-[#64748B]">
                        By {editingBlog.authorName}
                      </span>
                    </div>

                    <h2 className="text-lg font-extrabold text-[#0C3B79]">
                      {draftTitle}
                    </h2>
                    <p className="text-xs font-medium text-[#475569]">
                      {draftExcerpt}
                    </p>
                    <div className="pt-2 border-t border-[#E2E8F0] text-sm text-[#334155] leading-relaxed whitespace-pre-line">
                      {draftContent}
                    </div>
                  </div>

                  {/* Highlighted Products Storefront Preview */}
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-[#1877F2]" />
                      <h3 className="text-sm font-extrabold text-[#0C3B79]">
                        Products Used / Highlighted in This Blog (
                        {draftProductIds.length})
                      </h3>
                    </div>

                    {draftProductIds.length === 0 ? (
                      <p className="text-xs text-[#64748B]">
                        No highlighted products attached yet. Switch to the{" "}
                        <strong>Mentioned Products</strong> tab to link store
                        items.
                      </p>
                    ) : (
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                        {draftProductIds.map((pid) => {
                          const p = productMap.get(pid);
                          if (!p) return null;
                          return (
                            <div
                              key={pid}
                              className="p-3.5 rounded-[8px] bg-white border border-[#1877F2]/30 shadow-2xs flex flex-col justify-between gap-2"
                            >
                              <div>
                                <div className="text-[10px] font-mono font-bold text-[#64748B]">
                                  {p.sku}
                                </div>
                                <div className="text-xs font-bold text-[#0C3B79] mt-0.5 leading-snug">
                                  {p.name}
                                </div>
                              </div>
                              <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                                <span className="text-sm font-extrabold text-[#1877F2]">
                                  {formatBdt(p.price)}
                                </span>
                                <span className="px-2.5 py-1 rounded-full bg-[#1877F2] text-white text-[10px] font-bold">
                                  View Product
                                </span>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="px-5 py-3.5 bg-[#F8FAFC] border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2 shrink-0">
              <button
                type="button"
                onClick={() => handleSaveBlog("Needs Revision")}
                className="h-[38px] px-4 rounded-full bg-white border border-[#1877F2] text-[#1877F2] hover:bg-blue-50 text-xs font-bold cursor-pointer"
              >
                Request Revision
              </button>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setEditingBlog(null)}
                  className="h-[38px] px-4 rounded-full bg-[#E2E8F0] hover:bg-slate-300 text-[#4D4D4D] text-xs font-bold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => handleSaveBlog()}
                  className="h-[38px] px-5 rounded-full bg-[#0C3B79] hover:bg-[#092d5c] text-white text-xs font-bold cursor-pointer"
                >
                  Save Changes
                </button>
                <button
                  type="button"
                  onClick={() => handleSaveBlog("Published")}
                  className="h-[38px] px-5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Approve &amp; Publish</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
