"use client";

import React, { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  CheckCircle2,
  ChevronDown,
  Download,
  Mail,
  MailOpen,
  MoreVertical,
  Phone,
  Plus,
  Search,
  SquarePen,
  Trash2,
  X,
} from "lucide-react";

type ReminderTab = "reminder" | "note" | "feedback" | "notification";
type FeedbackStatusFilter = "all" | "unread" | "read" | "solved";
type FeedbackStatus = Exclude<FeedbackStatusFilter, "all">;

interface FeedbackEntry {
  id: string;
  customerName: string;
  message: string;
  createdTime: string;
  createdDate: string;
  phone: string;
  email: string;
  status: FeedbackStatus;
}

const INITIAL_FEEDBACK: FeedbackEntry[] = [
  {
    id: "fb-101",
    customerName: "Abdul Kuddus",
    message:
      "A formal appreciation for the fast delivery inside Dhaka City (DNCC). The Arduino Uno R3 DIP kit arrived well-packed with anti-static protection and all jumper wires intact.",
    createdTime: "10:23:11 PM",
    createdDate: "05/06/2026",
    phone: "+880 1711-234567",
    email: "abdul.kuddus@example.com",
    status: "unread",
  },
  {
    id: "fb-102",
    customerName: "Farhana Akter",
    message:
      "My ESP32-WROOM-32 module works smoothly, though the invoice copy was missing inside the parcel. Could you email a PDF copy for our university lab reimbursement?",
    createdTime: "04:15:20 PM",
    createdDate: "05/06/2026",
    phone: "+880 1819-876543",
    email: "farhana.akter@example.com",
    status: "unread",
  },
  {
    id: "fb-103",
    customerName: "Tanvir Hasan",
    message:
      "Please stock more Raspberry Pi 5 8GB boards and official active coolers. Our robotics club wants to place a bulk order next week.",
    createdTime: "11:30:22 AM",
    createdDate: "04/06/2026",
    phone: "+880 1912-345678",
    email: "tanvir.hasan@example.com",
    status: "read",
  },
  {
    id: "fb-104",
    customerName: "Nusrat Jahan",
    message:
      "One SG90 servo motor from order #CKT-4821 was slightly loose. Support quickly dispatched a replacement the next morning — very satisfied with the service.",
    createdTime: "09:05:44 AM",
    createdDate: "02/06/2026",
    phone: "+880 1615-998877",
    email: "nusrat.jahan@example.com",
    status: "solved",
  },
];

const FEEDBACK_FILTER_ITEMS: Array<{ id: FeedbackStatusFilter; label: string }> = [
  { id: "all", label: "All" },
  { id: "unread", label: "Unread" },
  { id: "read", label: "Read" },
  { id: "solved", label: "Solved/Action" },
];

interface ReminderEntry {
  id: string;
  tab: ReminderTab;
  createdTime: string;
  createdDate: string;
  title: string;
  description: string;
  scheduleDate: string;
  scheduleTime: string;
  isActive: boolean;
}

interface NoteEntry {
  id: string;
  type: "Important" | "General" | "Reminder";
  createdLabel: string;
  updatedLabel: string;
  title: string;
  lines: string[];
}

const INITIAL_NOTES: NoteEntry[] = [
  {
    id: "note-1",
    type: "Important",
    createdLabel: "Oct 24, 2026 · 10:23 PM",
    updatedLabel: "Oct 24, 2026 · 10:23 PM",
    title: "Important Meeting customer issues",
    lines: [
      "1/ Verify ESP32 and Arduino Uno R3 restock quantities with Dhaka warehouse.",
      "2/ Confirm anti-static packaging policy for all Raspberry Pi and SMD sensor orders.",
      "3/ Review delayed Pathao Courier parcels inside Dhaka City (DNCC / DSCC).",
      "4/ Prepare Q4 pricing revision sheet for bulk university lab orders.",
      "5/ Follow up on bKash merchant settlement report before Friday close.",
    ],
  },
  {
    id: "note-2",
    type: "Important",
    createdLabel: "Oct 24, 2026 · 10:23 PM",
    updatedLabel: "Oct 24, 2026 · 10:23 PM",
    title: "Warehouse Dispatch Checklist",
    lines: [
      "1/ Check pick list summary (unique products vs total units) before packing.",
      "2/ Double-check LiPo battery packs for proper protective foam wrapping.",
      "3/ Label fragile sensor shipments clearly with Fragile sticker.",
      "4/ Sync consignment tracking IDs back into the admin panel immediately.",
    ],
  },
];

const INITIAL_ENTRIES: ReminderEntry[] = [
  {
    id: "rem-1",
    tab: "reminder",
    createdTime: "10:23:11 PM",
    createdDate: "05/06/2026",
    title: "Important Meeting",
    description:
      "Arduino UNO R3 (DIP) Made in Italy - Board with USB Cable...",
    scheduleDate: "Oct 24, 2026 · Mon",
    scheduleTime: "10:23 PM",
    isActive: true,
  },
  {
    id: "rem-2",
    tab: "reminder",
    createdTime: "09:15:40 AM",
    createdDate: "05/06/2026",
    title: "ESP32 Supplier Follow-up",
    description:
      "Confirm batch pricing and DHL tracking number for 200 ESP32-WROOM modules.",
    scheduleDate: "Oct 25, 2026 · Tue",
    scheduleTime: "11:00 AM",
    isActive: true,
  },
  {
    id: "rem-3",
    tab: "reminder",
    createdTime: "04:42:05 PM",
    createdDate: "04/06/2026",
    title: "Monthly Bank Reconciliation",
    description:
      "Verify bKash, Nagad, and merchant bank settlements before closing ledger.",
    scheduleDate: "Oct 28, 2026 · Fri",
    scheduleTime: "05:30 PM",
    isActive: false,
  },
  {
    id: "note-1",
    tab: "note",
    createdTime: "02:10:00 PM",
    createdDate: "05/06/2026",
    title: "Warehouse Packing Note",
    description:
      "Use anti-static bags for all Raspberry Pi and SMD sensor boards.",
    scheduleDate: "Jun 05, 2026 · Mon",
    scheduleTime: "02:10 PM",
    isActive: true,
  },
  {
    id: "fb-1",
    tab: "feedback",
    createdTime: "11:30:22 AM",
    createdDate: "05/06/2026",
    title: "Fast Delivery Appreciation",
    description:
      "Customer Tanvir praised same-day delivery inside Dhaka City (DNCC).",
    scheduleDate: "Jun 05, 2026 · Mon",
    scheduleTime: "11:30 AM",
    isActive: true,
  },
  {
    id: "noti-1",
    tab: "notification",
    createdTime: "08:05:19 AM",
    createdDate: "05/06/2026",
    title: "Low Stock Alert: Raspberry Pi 5",
    description:
      "Only 14 units remaining in the Dhaka central warehouse inventory.",
    scheduleDate: "Jun 05, 2026 · Mon",
    scheduleTime: "08:05 AM",
    isActive: true,
  },
];

const TAB_ITEMS: Array<{ id: ReminderTab; label: string }> = [
  { id: "reminder", label: "Reminder" },
  { id: "note", label: "Note" },
  { id: "feedback", label: "Customer Feedback" },
  { id: "notification", label: "Notification" },
];

export const RemindersPageContent: React.FC = () => {
  const searchParams = useSearchParams();
  const paramTab = searchParams.get("tab");
  const urlTab: ReminderTab =
    paramTab === "note" ||
    paramTab === "feedback" ||
    paramTab === "notification"
      ? paramTab
      : "reminder";

  const [tabOverride, setTabOverride] = useState<{
    source: ReminderTab;
    active: ReminderTab;
  } | null>(null);
  const activeTab =
    tabOverride && tabOverride.source === urlTab ? tabOverride.active : urlTab;

  const [entries, setEntries] = useState<ReminderEntry[]>(INITIAL_ENTRIES);
  const [notes, setNotes] = useState<NoteEntry[]>(INITIAL_NOTES);
  const [expandedNoteIds, setExpandedNoteIds] = useState<Set<string>>(new Set());
  const [feedbacks, setFeedbacks] = useState<FeedbackEntry[]>(INITIAL_FEEDBACK);
  const [feedbackFilter, setFeedbackFilter] =
    useState<FeedbackStatusFilter>("unread");
  const [expandedFeedbackIds, setExpandedFeedbackIds] = useState<Set<string>>(
    new Set()
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"newest" | "oldest" | "active">("newest");
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  // Add Reminder modal state
  const [isAddReminderOpen, setIsAddReminderOpen] = useState(false);
  const [remTitle, setRemTitle] = useState("");
  const [remDesc, setRemDesc] = useState("");
  const [remDate, setRemDate] = useState("");
  const [remTime, setRemTime] = useState("10:00");
  const [remActive, setRemActive] = useState(true);

  // Add Note modal state
  const [isAddNoteOpen, setIsAddNoteOpen] = useState(false);
  const [noteTitle, setNoteTitle] = useState("");
  const [noteType, setNoteType] = useState<NoteEntry["type"]>("General");
  const [noteContent, setNoteContent] = useState("");

  const handleCreateReminder = (e: React.FormEvent) => {
    e.preventDefault();
    const title = remTitle.trim();
    if (!title) return;

    const now = new Date();
    const createdTime = now.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    });
    const createdDate = `${String(now.getDate()).padStart(2, "0")}/${String(
      now.getMonth() + 1
    ).padStart(2, "0")}/${now.getFullYear()}`;

    let scheduleDate = now.toLocaleDateString("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
      weekday: "short",
    });
    if (remDate) {
      const parsed = new Date(`${remDate}T00:00:00`);
      if (!Number.isNaN(parsed.getTime())) {
        scheduleDate = parsed.toLocaleDateString("en-US", {
          month: "short",
          day: "2-digit",
          year: "numeric",
          weekday: "short",
        });
      }
    }

    let scheduleTime = "10:00 AM";
    if (remTime) {
      const [hStr, mStr] = remTime.split(":");
      const h = parseInt(hStr, 10);
      const m = parseInt(mStr, 10);
      if (!Number.isNaN(h) && !Number.isNaN(m)) {
        const meridiem = h >= 12 ? "PM" : "AM";
        const hour12 = h % 12 || 12;
        scheduleTime = `${String(hour12).padStart(2, "0")}:${String(m).padStart(
          2,
          "0"
        )} ${meridiem}`;
      }
    }

    setEntries((prev) => [
      {
        id: `rem-${Date.now()}`,
        tab: "reminder",
        createdTime,
        createdDate,
        title,
        description: remDesc.trim() || "No additional details provided.",
        scheduleDate,
        scheduleTime,
        isActive: remActive,
      },
      ...prev,
    ]);
    setRemTitle("");
    setRemDesc("");
    setRemDate("");
    setRemTime("10:00");
    setRemActive(true);
    setIsAddReminderOpen(false);
  };

  const handleCreateNote = (e: React.FormEvent) => {
    e.preventDefault();
    const title = noteTitle.trim();
    if (!title) return;

    const now = new Date();
    const label = `${now.toLocaleDateString("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
    })} · ${now.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    })}`;
    const lines = noteContent
      .split("\n")
      .map((l) => l.trim())
      .filter(Boolean);

    setNotes((prev) => [
      {
        id: `note-${Date.now()}`,
        type: noteType,
        createdLabel: label,
        updatedLabel: label,
        title,
        lines: lines.length > 0 ? lines : ["No content added."],
      },
      ...prev,
    ]);
    setNoteTitle("");
    setNoteType("General");
    setNoteContent("");
    setIsAddNoteOpen(false);
  };

  const filteredFeedbacks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = feedbacks.filter((fb) => {
      if (feedbackFilter !== "all" && fb.status !== feedbackFilter) {
        return false;
      }
      if (!q) return true;
      return (
        fb.customerName.toLowerCase().includes(q) ||
        fb.message.toLowerCase().includes(q) ||
        fb.phone.toLowerCase().includes(q) ||
        fb.email.toLowerCase().includes(q) ||
        fb.id.toLowerCase().includes(q)
      );
    });
    return sortBy === "oldest" ? [...list].reverse() : list;
  }, [feedbacks, feedbackFilter, searchQuery, sortBy]);

  const toggleFeedbackExpanded = (id: string) => {
    setExpandedFeedbackIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleFeedbackStatus = (id: string, status: FeedbackStatus) => {
    setFeedbacks((prev) =>
      prev.map((fb) => (fb.id === id ? { ...fb, status } : fb))
    );
  };

  const handleDeleteFeedback = (id: string) => {
    setFeedbacks((prev) => prev.filter((fb) => fb.id !== id));
  };

  const filteredNotes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = notes.filter((note) => {
      if (!q) return true;
      return (
        note.title.toLowerCase().includes(q) ||
        note.type.toLowerCase().includes(q) ||
        note.id.toLowerCase().includes(q) ||
        note.lines.some((line) => line.toLowerCase().includes(q))
      );
    });
    return sortBy === "oldest" ? [...list].reverse() : list;
  }, [notes, searchQuery, sortBy]);

  const toggleNoteExpanded = (id: string) => {
    setExpandedNoteIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const handleDeleteNote = (id: string) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  };

  const filteredEntries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = entries.filter((item) => {
      if (item.tab !== activeTab) return false;
      if (!q) return true;
      return (
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.id.toLowerCase().includes(q)
      );
    });

    if (sortBy === "oldest") {
      return [...list].reverse();
    }
    if (sortBy === "active") {
      return [...list].sort((a, b) => Number(b.isActive) - Number(a.isActive));
    }
    return list;
  }, [entries, activeTab, searchQuery, sortBy]);

  const allSelected =
    filteredEntries.length > 0 &&
    filteredEntries.every((item) => selectedIds.has(item.id));

  const toggleSelectAll = () => {
    if (allSelected) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(filteredEntries.map((item) => item.id)));
    }
  };

  const toggleSelectOne = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleStatus = (id: string) => {
    setEntries((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, isActive: !item.isActive } : item
      )
    );
  };

  const handleDelete = (id: string) => {
    setEntries((prev) => prev.filter((item) => item.id !== id));
    setSelectedIds((prev) => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
  };

  const handleExportCsv = () => {
    if (activeTab === "note") {
      const headers = ["ID", "Type", "Created", "Updated", "Title", "Content"];
      const rows = filteredNotes.map((n) => [
        n.id,
        n.type,
        `"${n.createdLabel}"`,
        `"${n.updatedLabel}"`,
        `"${n.title.replace(/"/g, '""')}"`,
        `"${n.lines.join(" | ").replace(/"/g, '""')}"`,
      ]);
      const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "notes-list.csv";
      a.click();
      URL.revokeObjectURL(url);
      return;
    }

    if (activeTab === "feedback") {
      const headers = [
        "ID",
        "Customer Name",
        "Created Date",
        "Created Time",
        "Phone",
        "Email",
        "Status",
        "Message",
      ];
      const rows = filteredFeedbacks.map((fb) => [
        fb.id,
        `"${fb.customerName.replace(/"/g, '""')}"`,
        fb.createdDate,
        fb.createdTime,
        `"${fb.phone}"`,
        `"${fb.email}"`,
        fb.status,
        `"${fb.message.replace(/"/g, '""')}"`,
      ]);
      const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "customer-feedback-list.csv";
      a.click();
      URL.revokeObjectURL(url);
      return;
    }

    const headers = ["ID", "Title", "Description", "Created Date", "Created Time", "Schedule Date", "Schedule Time", "Status"];
    const rows = filteredEntries.map((item) => [
      item.id,
      `"${item.title.replace(/"/g, '""')}"`,
      `"${item.description.replace(/"/g, '""')}"`,
      item.createdDate,
      item.createdTime,
      `"${item.scheduleDate}"`,
      item.scheduleTime,
      item.isActive ? "Active" : "Inactive",
    ]);
    const csv = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${activeTab}-list.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="w-full space-y-4">
      {/* Top Filter & Tab Bar Card */}
      <div className="w-full bg-white border border-slate-200 rounded-[5px] p-2 sm:p-2.5 space-y-2">
        {/* Row 1: Search | Sort By | Export */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-2.5 px-0.5">
          {/* Search Pill */}
          <div className="relative flex-1 max-w-[660px] h-[34px] rounded-full bg-[#F9FAFB] border border-slate-200 flex items-center overflow-hidden hover:border-[#1877F2]/70 transition-colors focus-within:border-[#1877F2]">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search By Number, Name, ID, Keyword"
              className="w-full h-full bg-transparent pl-4 pr-10 text-[13px] text-[#4D4D4D] placeholder:text-[#9CA3AF] focus:outline-none"
            />
            <Search className="w-4 h-4 text-[#4D4D4D] absolute right-3.5 pointer-events-none" />
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            {/* Sort By Pill */}
            <div className="relative flex-1 sm:flex-none sm:w-[210px]">
              <select
                value={sortBy}
                onChange={(e) =>
                  setSortBy(e.target.value as "newest" | "oldest" | "active")
                }
                aria-label="Sort By"
                className="w-full h-[34px] pl-4 pr-9 rounded-full bg-[#F9FAFB] border border-slate-200 text-[13px] font-medium text-[#4D4D4D] appearance-none cursor-pointer focus:outline-none focus:border-[#1877F2] hover:border-[#1877F2]/70 transition-colors"
              >
                <option value="newest">Sort By: Newest</option>
                <option value="oldest">Sort By: Oldest</option>
                <option value="active">Sort By: Active First</option>
              </select>
              <ChevronDown className="w-4 h-4 text-[#4D4D4D] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>

            {/* Export Pill */}
            <button
              type="button"
              onClick={handleExportCsv}
              className="h-[34px] px-4 rounded-full bg-[#F9FAFB] border border-slate-200 hover:bg-[#F1F5F9] text-[13px] font-medium text-[#4D4D4D] flex items-center justify-center gap-1.5 cursor-pointer transition-colors shrink-0 hover:border-[#1877F2]/70 focus-within:border-[#1877F2]"
            >
              <span>Export</span>
              <Download className="w-3.5 h-3.5 text-[#4D4D4D]" />
            </button>
          </div>
        </div>

        {/* Row 2: Category Pill Strip */}
        <div className="w-full min-h-[46px] bg-[#F9FAFB] rounded-[5px] px-2 py-1.5 grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 items-center">
          {TAB_ITEMS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setTabOverride({ source: urlTab, active: tab.id });
                  setSelectedIds(new Set());
                }}
                className={`w-full h-[34px] rounded-full text-[13px] font-semibold transition-colors cursor-pointer flex items-center justify-center border ${
                  isActive
                    ? "bg-[#1877F2] text-white border-slate-200/50 shadow-2xs"
                    : "bg-white text-[#4D4D4D] border-slate-200 hover:bg-[#F1F5F9]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Row 3: Secondary Status Filter Pills for Customer Feedback */}
        {activeTab === "feedback" && (
          <div className="w-full px-2 pt-0.5 pb-1 grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 items-center">
            {FEEDBACK_FILTER_ITEMS.map((item) => {
              const isSelected = feedbackFilter === item.id;
              const count =
                item.id === "all"
                  ? feedbacks.length
                  : feedbacks.filter((fb) => fb.status === item.id).length;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFeedbackFilter(item.id)}
                  className={`w-full h-[34px] rounded-full text-[13px] font-semibold transition-colors cursor-pointer flex items-center justify-center gap-2 border ${
                    isSelected
                      ? "bg-[#1877F2] text-white border-slate-200/50 shadow-2xs"
                      : "bg-white text-[#4D4D4D] border-slate-200 hover:bg-[#F1F5F9]"
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                      isSelected
                        ? "bg-white/20 text-white"
                        : "bg-[#F1F4F7] text-[#64748B]"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Contextual Add Action Button (outside top-right of table) */}
      {(activeTab === "reminder" || activeTab === "note") && (
        <div className="w-full flex justify-end -mb-2">
          {activeTab === "reminder" ? (
            <button
              type="button"
              onClick={() => setIsAddReminderOpen(true)}
              className="h-[38px] px-5 rounded-full bg-[#1877F2] hover:bg-[#1664d9] text-white text-[13px] font-semibold flex items-center justify-center gap-1.5 shadow-xs transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Reminder</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setIsAddNoteOpen(true)}
              className="h-[38px] px-5 rounded-full bg-[#1877F2] hover:bg-[#1664d9] text-white text-[13px] font-semibold flex items-center justify-center gap-1.5 shadow-xs transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Note</span>
            </button>
          )}
        </div>
      )}

      {/* Table Section */}
      {activeTab === "feedback" ? (
        /* Customer Feedback Tab Layout (Figma: 1080 × 817) */
        <div className="w-full overflow-x-auto pb-2">
          <div className="min-w-[880px] divide-y divide-slate-200">
            {/* Header Strip (Created | Content | Contact | Action) */}
            <div className="h-[42px] bg-[#F9FAFB] border border-slate-200 rounded-[2px] px-6 grid grid-cols-[170px_1fr_230px_124px] items-center gap-4 text-[13px] font-semibold text-[#4D4D4D]">
              <span className="text-center">Created</span>
              <span className="pl-2">Content</span>
              <span className="text-center">Contact</span>
              <span className="text-center">Action</span>
            </div>

            {/* Feedback Row Cards (Figma: h-[119px], bg-white, border-[#E2E8F0], rounded-[5px]) */}
            <div className="divide-y divide-slate-200">
              {filteredFeedbacks.length === 0 ? (
                <div className="h-[130px] bg-white border border-[#E2E8F0] rounded-[5px] flex items-center justify-center text-sm text-[#64748B]">
                  No {feedbackFilter === "all" ? "" : `${feedbackFilter} `}customer feedback found.
                </div>
              ) : (
                filteredFeedbacks.map((fb) => {
                  const isExpanded = expandedFeedbackIds.has(fb.id);
                  const statusBadgeClass =
                    fb.status === "unread"
                      ? "bg-blue-50 text-[#1877F2] border-blue-200"
                      : fb.status === "solved"
                        ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                        : "bg-slate-100 text-[#64748B] border-slate-200";
                  const statusLabel =
                    fb.status === "solved"
                      ? "Solved/Action"
                      : fb.status === "unread"
                        ? "Unread"
                        : "Read";

                  return (
                    <div
                      key={fb.id}
                      className="min-h-[119px] bg-white border border-[#E2E8F0] rounded-[5px] px-6 py-4 grid grid-cols-[170px_1fr_230px_124px] items-center gap-4 hover:border-[#CBD5E1] transition-colors"
                    >
                      {/* Created Column */}
                      <div className="text-center leading-snug space-y-1">
                        <div className="text-[12px] font-medium text-[#585858]">
                          {fb.createdTime}
                        </div>
                        <div className="text-[12px] font-medium text-[#585858]">
                          {fb.createdDate}
                        </div>
                        <span
                          className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold border ${statusBadgeClass}`}
                        >
                          {statusLabel}
                        </span>
                      </div>

                      {/* Content Column */}
                      <div className="min-w-0 pr-3 border-r border-[#E2E8F0]">
                        <h3 className="text-[14px] font-semibold text-[#4D4D4D] truncate">
                          {fb.customerName}
                        </h3>
                        <p
                          className={`text-[12.5px] text-[#585858] mt-1.5 leading-relaxed ${
                            isExpanded ? "" : "line-clamp-2"
                          }`}
                        >
                          {fb.message}
                        </p>
                        <button
                          type="button"
                          onClick={() => toggleFeedbackExpanded(fb.id)}
                          className="mt-1.5 text-[11px] font-semibold text-[#1877F2] hover:underline cursor-pointer"
                        >
                          {isExpanded ? "Show Less" : "View Full"}
                        </button>
                      </div>

                      {/* Contact Column */}
                      <div className="space-y-1.5 text-[12px] text-[#4D4D4D] min-w-0 px-2">
                        <a
                          href={`tel:${fb.phone.replace(/\s+/g, "")}`}
                          className="flex items-center gap-2 hover:text-[#1877F2] transition-colors truncate"
                        >
                          <Phone className="w-3.5 h-3.5 text-[#64748B] shrink-0" />
                          <span className="truncate">{fb.phone}</span>
                        </a>
                        <a
                          href={`mailto:${fb.email}`}
                          className="flex items-center gap-2 hover:text-[#1877F2] transition-colors truncate"
                        >
                          <Mail className="w-3.5 h-3.5 text-[#64748B] shrink-0" />
                          <span className="truncate">{fb.email}</span>
                        </a>
                      </div>

                      {/* Action Column */}
                      <div className="flex items-center justify-center gap-1.5">
                        <button
                          type="button"
                          onClick={() =>
                            handleFeedbackStatus(
                              fb.id,
                              fb.status === "unread" ? "read" : "unread"
                            )
                          }
                          className="w-[30px] h-[30px] rounded-[5px] bg-[#F8F6F6] hover:bg-blue-50 text-[#4D4D4D] hover:text-[#1877F2] flex items-center justify-center cursor-pointer transition-colors"
                          title={
                            fb.status === "unread"
                              ? "Mark as Read"
                              : "Mark as Unread"
                          }
                        >
                          {fb.status === "unread" ? (
                            <MailOpen className="w-4 h-4" />
                          ) : (
                            <Mail className="w-4 h-4" />
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleFeedbackStatus(fb.id, "solved")}
                          className={`w-[30px] h-[30px] rounded-[5px] flex items-center justify-center cursor-pointer transition-colors ${
                            fb.status === "solved"
                              ? "bg-emerald-50 text-emerald-600"
                              : "bg-[#F8F6F6] hover:bg-emerald-50 text-[#4D4D4D] hover:text-emerald-600"
                          }`}
                          title="Mark as Solved/Action"
                        >
                          <CheckCircle2 className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteFeedback(fb.id)}
                          className="w-[30px] h-[30px] rounded-[5px] bg-[#F8F6F6] hover:bg-red-50 text-[#4D4D4D] hover:text-red-600 flex items-center justify-center cursor-pointer transition-colors"
                          title="Delete feedback"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      ) : activeTab === "note" ? (
        /* Note Tab Layout (Figma: 1080 × 772) */
        <div className="w-full overflow-x-auto pb-2">
          <div className="min-w-[860px] divide-y divide-slate-200">
            {/* Header Strip (Type | Created | Content | Updated | Action) */}
            <div className="h-[42px] bg-[#F9FAFB] border border-slate-200 rounded-[2px] px-5 grid grid-cols-[180px_1fr_70px] items-center gap-4 text-[13px] font-semibold text-[#4D4D4D]">
              <span className="text-center">Type</span>
              <div className="grid grid-cols-[180px_1fr_180px] items-center">
                <span>Created</span>
                <span className="text-center">Content</span>
                <span className="text-right">Updated</span>
              </div>
              <span className="text-center">Action</span>
            </div>

            {/* Note Row Cards (Figma: h-[159px], bg-white, border-[#E2E8F0], rounded-[5px]) */}
            <div className="divide-y divide-slate-200">
              {filteredNotes.length === 0 ? (
                <div className="h-[140px] bg-white border border-[#E2E8F0] rounded-[5px] flex items-center justify-center text-sm text-[#64748B]">
                  No notes found.
                </div>
              ) : (
                filteredNotes.map((note) => {
                  const isExpanded = expandedNoteIds.has(note.id);
                  const visibleLines = isExpanded
                    ? note.lines
                    : note.lines.slice(0, 4);

                  return (
                    <div
                      key={note.id}
                      className="min-h-[159px] bg-white border border-[#E2E8F0] rounded-[5px] px-5 py-4 grid grid-cols-[180px_1fr_70px] items-center gap-4 hover:border-[#CBD5E1] transition-colors"
                    >
                      {/* Type Column */}
                      <div className="flex items-center justify-center">
                        <span className="text-[14px] font-semibold text-[#4D4D4D]">
                          {note.type}
                        </span>
                      </div>

                      {/* Created / Content / Updated Inner Area */}
                      <div className="space-y-1.5 min-w-0">
                        {/* Metadata row above inner gray card */}
                        <div className="flex items-center justify-between text-[11px] font-medium text-[#4D4D4D] px-0.5">
                          <span>{note.createdLabel}</span>
                          <span>{note.updatedLabel}</span>
                        </div>

                        {/* Inner #F1F4F7 Content Card */}
                        <div className="relative bg-[#F1F4F7] border border-[#E2E8F0] rounded-[5px] px-4 py-3 min-h-[99px]">
                          <h3 className="text-[13px] font-semibold text-[#4D4D4D] truncate pr-24">
                            {note.title}
                          </h3>
                          <ul className="mt-1.5 space-y-1 text-[12px] text-[#4D4D4D] pr-28">
                            {visibleLines.map((line, i) => (
                              <li key={i} className="leading-snug">
                                {line}
                              </li>
                            ))}
                          </ul>

                          {/* View Full Pill Button (bottom center-right matching Figma) */}
                          <button
                            type="button"
                            onClick={() => toggleNoteExpanded(note.id)}
                            className="absolute right-3 bottom-2.5 h-[30px] px-3.5 rounded-full bg-white border border-slate-200 hover:bg-[#F8FAFC] text-[12px] font-medium text-[#4D4D4D] flex items-center gap-1.5 cursor-pointer transition-colors"
                          >
                            <span>{isExpanded ? "Show Less" : "View Full"}</span>
                            <ChevronDown
                              className={`w-3.5 h-3.5 transition-transform duration-200 ${
                                isExpanded ? "rotate-180" : ""
                              }`}
                            />
                          </button>
                        </div>
                      </div>

                      {/* Vertically Stacked Action Buttons */}
                      <div className="flex flex-col items-center justify-center gap-1.5">
                        <button
                          type="button"
                          className="w-[30px] h-[30px] rounded-[5px] bg-white border border-[#E2E8F0] hover:bg-slate-100 text-[#4D4D4D] flex items-center justify-center cursor-pointer transition-colors"
                          title="More options"
                        >
                          <MoreVertical className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          className="w-[30px] h-[30px] rounded-[5px] bg-white border border-[#E2E8F0] hover:bg-blue-50 text-[#4D4D4D] hover:text-[#1877F2] flex items-center justify-center cursor-pointer transition-colors"
                          title="Edit note"
                        >
                          <SquarePen className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteNote(note.id)}
                          className="w-[30px] h-[30px] rounded-[5px] bg-white border border-[#E2E8F0] hover:bg-red-50 text-[#4D4D4D] hover:text-red-600 flex items-center justify-center cursor-pointer transition-colors"
                          title="Delete note"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      ) : (
      <div className="w-full overflow-x-auto pb-2">
        <div className="min-w-[920px] divide-y divide-slate-200">
          {/* Header Strip (Figma: h-[42px], bg-[#F9FAFB], border-slate-200) */}
          <div className="h-[42px] bg-[#F9FAFB] border border-slate-200 rounded-[2px] px-5 grid grid-cols-[40px_46px_140px_1fr_170px_110px_120px] items-center gap-3 text-[13px] font-semibold text-[#4D4D4D]">
            <button
              type="button"
              onClick={toggleSelectAll}
              aria-label="Select all rows"
              className={`w-[24px] h-[25px] rounded-[5px] border flex items-center justify-center cursor-pointer transition-colors ${
                allSelected
                  ? "bg-[#1877F2] border-[#1877F2]"
                  : "bg-white border-slate-300"
              }`}
            >
              {allSelected && (
                <div className="w-2.5 h-1.5 border-l-2 border-b-2 border-white -rotate-45 mb-0.5" />
              )}
            </button>
            <span className="text-center">SN</span>
            <span className="text-center">Created</span>
            <span className="pl-2">Content</span>
            <span className="text-center">Time</span>
            <span className="text-center">Status</span>
            <span className="text-center">Action</span>
          </div>

          {/* Row Cards (Figma: h-[100px], bg-white, border-[#E2E8F0], rounded-[5px]) */}
          <div className="divide-y divide-slate-200">
            {filteredEntries.length === 0 ? (
              <div className="h-[120px] bg-white border border-[#E2E8F0] rounded-[5px] flex items-center justify-center text-sm text-[#64748B]">
                No {activeTab} entries found.
              </div>
            ) : (
              filteredEntries.map((item, idx) => {
                const isSelected = selectedIds.has(item.id);
                return (
                  <div
                    key={item.id}
                    className="min-h-[100px] bg-white border border-[#E2E8F0] rounded-[5px] px-5 py-3 grid grid-cols-[40px_46px_140px_1fr_170px_110px_120px] items-center gap-3 hover:border-[#CBD5E1] transition-colors"
                  >
                    {/* Checkbox */}
                    <button
                      type="button"
                      onClick={() => toggleSelectOne(item.id)}
                      aria-label={`Select ${item.title}`}
                      className={`w-[24px] h-[25px] rounded-[5px] border flex items-center justify-center cursor-pointer transition-colors ${
                        isSelected
                          ? "bg-[#1877F2] border-[#1877F2]"
                          : "bg-white border-slate-300"
                      }`}
                    >
                      {isSelected && (
                        <div className="w-2.5 h-1.5 border-l-2 border-b-2 border-white -rotate-45 mb-0.5" />
                      )}
                    </button>

                    {/* SN Badge */}
                    <div className="flex justify-center">
                      <span className="w-[25px] h-[26px] rounded-[5px] bg-[#EEEEEE] text-[#777777] text-xs font-bold flex items-center justify-center">
                        {idx + 1}
                      </span>
                    </div>

                    {/* Created Date & Time */}
                    <div className="text-center leading-snug">
                      <div className="text-[12px] font-medium text-[#585858]">
                        {item.createdTime}
                      </div>
                      <div className="text-[12px] font-medium text-[#585858] mt-1">
                        {item.createdDate}
                      </div>
                    </div>

                    {/* Content + Vertical Divider Strip */}
                    <div className="flex items-center justify-between gap-4 min-w-0 pr-2">
                      <div className="min-w-0">
                        <h3 className="text-[13px] font-bold text-[#585858] truncate">
                          {item.title}
                        </h3>
                        <p className="text-[12px] text-[#585858] mt-1 line-clamp-2 leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                      <div className="w-[10px] h-[70px] bg-[#E2E8F0] rounded-[2px] shrink-0" />
                    </div>

                    {/* Scheduled Time */}
                    <div className="text-center leading-snug">
                      <div className="text-[12px] font-medium text-[#585858]">
                        {item.scheduleDate}
                      </div>
                      <div className="text-[13px] font-bold text-[#585858] mt-1">
                        {item.scheduleTime}
                      </div>
                    </div>

                    {/* Status Toggle Pill */}
                    <div className="flex justify-center">
                      <button
                        type="button"
                        role="switch"
                        aria-checked={item.isActive}
                        aria-label={`Toggle status for ${item.title}`}
                        onClick={() => toggleStatus(item.id)}
                        className="relative w-[75px] h-[30px] rounded-full bg-white border border-slate-300 p-0.5 cursor-pointer transition-colors"
                      >
                        <span
                          className={`block w-[24px] h-[24px] rounded-full border border-[#E5E5E5] transition-transform duration-200 ${
                            item.isActive
                              ? "translate-x-[45px] bg-[#25D366]"
                              : "translate-x-0 bg-[#9CA3AF]"
                          }`}
                        />
                      </button>
                    </div>

                    {/* Action Icon Buttons */}
                    <div className="flex items-center justify-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleDelete(item.id)}
                        className="w-[30px] h-[30px] rounded-[5px] bg-[#F8F6F6] hover:bg-red-50 text-[#777777] hover:text-red-600 flex items-center justify-center cursor-pointer transition-colors"
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        className="w-[30px] h-[30px] rounded-[5px] bg-[#F8F6F6] hover:bg-blue-50 text-[#777777] hover:text-[#1877F2] flex items-center justify-center cursor-pointer transition-colors"
                        title="Edit"
                      >
                        <SquarePen className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        className="w-[30px] h-[30px] rounded-[5px] bg-[#F8F6F6] hover:bg-slate-200 text-[#777777] flex items-center justify-center cursor-pointer transition-colors"
                        title="More options"
                      >
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
      )}

      {/* Add Reminder Modal */}
      {isAddReminderOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsAddReminderOpen(false);
          }}
        >
          <div className="w-full max-w-md bg-white border border-slate-200 rounded-[8px] shadow-2xl overflow-hidden">
            <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between bg-[#F9FAFB]">
              <h2 className="text-sm font-bold text-[#0C3B79]">Add Reminder</h2>
              <button
                type="button"
                onClick={() => setIsAddReminderOpen(false)}
                className="p-1 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-200 cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleCreateReminder} className="p-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#4D4D4D] mb-1">
                  Title <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={remTitle}
                  onChange={(e) => setRemTitle(e.target.value)}
                  placeholder="e.g., Follow up on bulk order"
                  className="w-full h-9 px-3 rounded-[5px] border border-slate-300 text-sm text-[#1E293B] focus:outline-none focus:border-[#1877F2]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#4D4D4D] mb-1">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={remDesc}
                  onChange={(e) => setRemDesc(e.target.value)}
                  placeholder="Add reminder details..."
                  className="w-full p-2.5 rounded-[5px] border border-slate-300 text-sm text-[#1E293B] focus:outline-none focus:border-[#1877F2]"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#4D4D4D] mb-1">
                    Schedule Date
                  </label>
                  <input
                    type="date"
                    value={remDate}
                    onChange={(e) => setRemDate(e.target.value)}
                    className="w-full h-9 px-2.5 rounded-[5px] border border-slate-300 text-xs text-[#1E293B] focus:outline-none focus:border-[#1877F2]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#4D4D4D] mb-1">
                    Schedule Time
                  </label>
                  <input
                    type="time"
                    value={remTime}
                    onChange={(e) => setRemTime(e.target.value)}
                    className="w-full h-9 px-2.5 rounded-[5px] border border-slate-300 text-xs text-[#1E293B] focus:outline-none focus:border-[#1877F2]"
                  />
                </div>
              </div>
              <label className="flex items-center gap-2 text-xs font-medium text-[#4D4D4D] cursor-pointer">
                <input
                  type="checkbox"
                  checked={remActive}
                  onChange={(e) => setRemActive(e.target.checked)}
                  className="accent-[#1877F2]"
                />
                Set as Active
              </label>
              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddReminderOpen(false)}
                  className="h-9 px-4 rounded-full bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-[#4D4D4D] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="h-9 px-5 rounded-full bg-[#1877F2] hover:bg-[#1664d9] text-xs font-semibold text-white cursor-pointer"
                >
                  Save Reminder
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Note Modal */}
      {isAddNoteOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsAddNoteOpen(false);
          }}
        >
          <div className="w-full max-w-md bg-white border border-slate-200 rounded-[8px] shadow-2xl overflow-hidden">
            <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between bg-[#F9FAFB]">
              <h2 className="text-sm font-bold text-[#0C3B79]">Add Note</h2>
              <button
                type="button"
                onClick={() => setIsAddNoteOpen(false)}
                className="p-1 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-200 cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleCreateNote} className="p-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#4D4D4D] mb-1">
                  Title <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={noteTitle}
                  onChange={(e) => setNoteTitle(e.target.value)}
                  placeholder="e.g., Warehouse restock checklist"
                  className="w-full h-9 px-3 rounded-[5px] border border-slate-300 text-sm text-[#1E293B] focus:outline-none focus:border-[#1877F2]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#4D4D4D] mb-1">
                  Type
                </label>
                <select
                  value={noteType}
                  onChange={(e) =>
                    setNoteType(e.target.value as NoteEntry["type"])
                  }
                  className="w-full h-9 px-2.5 rounded-[5px] border border-slate-300 bg-white text-xs font-medium text-[#1E293B] focus:outline-none focus:border-[#1877F2]"
                >
                  <option value="General">General</option>
                  <option value="Important">Important</option>
                  <option value="Reminder">Reminder</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#4D4D4D] mb-1">
                  Note Lines (one per line)
                </label>
                <textarea
                  rows={5}
                  value={noteContent}
                  onChange={(e) => setNoteContent(e.target.value)}
                  placeholder={"1/ Check ESP32 stock\n2/ Call courier partner"}
                  className="w-full p-2.5 rounded-[5px] border border-slate-300 text-sm text-[#1E293B] focus:outline-none focus:border-[#1877F2]"
                />
              </div>
              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddNoteOpen(false)}
                  className="h-9 px-4 rounded-full bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-[#4D4D4D] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="h-9 px-5 rounded-full bg-[#1877F2] hover:bg-[#1664d9] text-xs font-semibold text-white cursor-pointer"
                >
                  Save Note
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
