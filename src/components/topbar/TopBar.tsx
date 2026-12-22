"use client";

import React, { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, MessageSquare } from "lucide-react";
import {
  OMNICHANNEL_CHANNELS,
  DATE_PRESETS,
} from "@/config/topbar";
import { DateFilterPreset, CustomDateRange } from "@/types/topbar";
import {
  AddNewDropdown,
  NotificationsPopover,
  RemindersPopover,
  CustomDatePopover,
  ClientUrlPopover,
} from "./TopBarPopovers";
import { CreateOrderModal } from "@/components/orders/CreateOrderModal";
import {
  HomeIcon,
  QuickNotesIcon,
  DashboardGridIcon,
  BlogPanelDocIcon,
  PlusIcon,
  PosTerminalIcon,
  TransactionsLedgerIcon,
  BellOutlineIcon,
  SettingsGearIcon,
  ReminderClockIcon,
  SocialChannelIcon,
  CollapseTrayIcon,
  SearchMagnifierIcon,
} from "./TopBarIcons";

const CLIENT_URL_STORAGE_KEY = "ckt_client_side_url";
const CLIENT_BLOG_URL_STORAGE_KEY = "ckt_client_blog_url";

function subscribeStorage(callback: () => void) {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

function getClientUrlSnapshot() {
  return window.localStorage.getItem(CLIENT_URL_STORAGE_KEY) || "";
}

function getClientBlogUrlSnapshot() {
  return window.localStorage.getItem(CLIENT_BLOG_URL_STORAGE_KEY) || "";
}

function getEmptyServerSnapshot() {
  return "";
}

interface TopBarProps {
  onSearchChange?: (q: string) => void;
  onDateFilterChange?: (preset: DateFilterPreset, range?: CustomDateRange) => void;
  onMobileMenuToggle?: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  onSearchChange,
  onDateFilterChange,
  onMobileMenuToggle,
}) => {
  const pathname = usePathname();
  const [searchVal, setSearchVal] = useState("");
  const [activeDatePreset, setActiveDatePreset] = useState<DateFilterPreset>("today");
  const [customRange, setCustomRange] = useState<CustomDateRange>({ from: "", to: "" });

  const [showTier2, setShowTier2] = useState(false);
  const [showTier3, setShowTier3] = useState(false);
  const [isAddNewOpen, setIsAddNewOpen] = useState(false);
  const [isCreateOrderOpen, setIsCreateOrderOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isRemindersOpen, setIsRemindersOpen] = useState(false);
  const [isCustomDateOpen, setIsCustomDateOpen] = useState(false);

  const [clientUrlOverride, setClientUrlOverride] = useState<string | null>(null);
  // TODO: Load client-side URL from DB/API when backend is functional.
  const storedClientUrl = useSyncExternalStore(
    subscribeStorage,
    getClientUrlSnapshot,
    getEmptyServerSnapshot
  );
  const clientUrl = clientUrlOverride ?? storedClientUrl;
  const [clientUrlDraft, setClientUrlDraft] = useState("");
  const [clientUrlError, setClientUrlError] = useState("");
  const [isClientUrlOpen, setIsClientUrlOpen] = useState(false);

  const [clientBlogUrlOverride, setClientBlogUrlOverride] = useState<string | null>(null);
  // TODO: Load client-side blog URL from DB/API when backend is functional.
  const storedClientBlogUrl = useSyncExternalStore(
    subscribeStorage,
    getClientBlogUrlSnapshot,
    getEmptyServerSnapshot
  );
  const clientBlogUrl = clientBlogUrlOverride ?? storedClientBlogUrl;
  const [clientBlogUrlDraft, setClientBlogUrlDraft] = useState("");
  const [clientBlogUrlError, setClientBlogUrlError] = useState("");
  const [isClientBlogUrlOpen, setIsClientBlogUrlOpen] = useState(false);

  const normalizeValidUrl = (rawInput: string): string | null => {
    const raw = rawInput.trim();
    if (!raw) return null;
    const normalized = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
    try {
      const parsed = new URL(normalized);
      if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
        return null;
      }
      return parsed.toString();
    } catch {
      return null;
    }
  };

  const handleGoToClient = () => {
    if (clientUrl.trim()) {
      window.open(clientUrl, "_blank", "noopener,noreferrer");
      return;
    }
    setClientUrlDraft(clientUrl);
    setClientUrlError("");
    setIsClientBlogUrlOpen(false);
    setIsClientUrlOpen((prev) => !prev);
  };

  const handleSaveClientUrl = () => {
    const finalUrl = normalizeValidUrl(clientUrlDraft);
    if (!finalUrl) {
      setClientUrlError("Please enter a valid URL (e.g., https://example.com).");
      return;
    }
    setClientUrlOverride(finalUrl);
    // TODO: Save client-side URL to DB/API when backend is functional.
    window.localStorage.setItem(CLIENT_URL_STORAGE_KEY, finalUrl);
    setClientUrlError("");
    setIsClientUrlOpen(false);
  };

  const handleGoToClientBlog = () => {
    if (clientBlogUrl.trim()) {
      window.open(clientBlogUrl, "_blank", "noopener,noreferrer");
      return;
    }
    setClientBlogUrlDraft(clientBlogUrl);
    setClientBlogUrlError("");
    setIsClientUrlOpen(false);
    setIsClientBlogUrlOpen((prev) => !prev);
  };

  const handleSaveClientBlogUrl = () => {
    const finalUrl = normalizeValidUrl(clientBlogUrlDraft);
    if (!finalUrl) {
      setClientBlogUrlError("Please enter a valid URL (e.g., https://example.com/blog).");
      return;
    }
    setClientBlogUrlOverride(finalUrl);
    // TODO: Save client-side blog URL to DB/API when backend is functional.
    window.localStorage.setItem(CLIENT_BLOG_URL_STORAGE_KEY, finalUrl);
    setClientBlogUrlError("");
    setIsClientBlogUrlOpen(false);
  };

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchVal(e.target.value);
    onSearchChange?.(e.target.value);
  };

  const handleSelectPreset = (preset: DateFilterPreset) => {
    setActiveDatePreset(preset);
    setIsCustomDateOpen(false);
    onDateFilterChange?.(preset);
  };

  const handleApplyCustomDate = () => {
    if (customRange.from && customRange.to) {
      setActiveDatePreset("custom");
      setIsCustomDateOpen(false);
      onDateFilterChange?.("custom", customRange);
    }
  };

  const isTabActive = (href: string) =>
    href === "/" ? pathname === "/" || pathname.startsWith("/statistics") : pathname.startsWith(href);

  return (
    <>
    <header className="sticky top-0 z-40 w-full bg-[#0C3B79] select-none shadow-md">
      {/* Tier 1: Primary Navigation & Utility Bar (58px) */}
      <div className="h-[58px] w-full px-3 sm:px-5 flex items-center justify-between gap-2 relative overflow-visible border-b border-[#1877F2]">
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          {onMobileMenuToggle && (
            <button
              type="button"
              onClick={onMobileMenuToggle}
              className="lg:hidden p-1.5 rounded-lg text-[#F1F4F7] hover:bg-white/10 shrink-0 cursor-pointer"
              aria-label="Open sidebar navigation"
            >
              <Menu size={20} />
            </button>
          )}

          <div className="relative">
            <button
              type="button"
              onClick={handleGoToClient}
              className="w-[34px] h-[34px] rounded-full bg-[#0C3B79] shadow-[0_0_0_1px_rgba(255,255,255,0.5)] flex items-center justify-center text-[#F1F4F7] hover:bg-white/10 cursor-pointer"
              title={clientUrl ? `Go to Client Side (${clientUrl})` : "Set Client Side URL"}
            >
              <HomeIcon size={18} />
            </button>
            {isClientUrlOpen && (
              <ClientUrlPopover
                value={clientUrlDraft}
                error={clientUrlError}
                onChange={(val) => {
                  setClientUrlDraft(val);
                  if (clientUrlError) setClientUrlError("");
                }}
                onSave={handleSaveClientUrl}
                onClose={() => {
                  setIsClientUrlOpen(false);
                  setClientUrlError("");
                }}
              />
            )}
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={handleGoToClientBlog}
              className="w-[34px] h-[34px] rounded-full bg-[#0C3B79] shadow-[0_0_0_1px_rgba(255,255,255,0.5)] flex items-center justify-center text-white hover:bg-white/10 cursor-pointer"
              title={
                clientBlogUrl
                  ? `Go to Client Side Blog (${clientBlogUrl})`
                  : "Set Client Side Blog URL"
              }
            >
              <QuickNotesIcon size={18} />
            </button>
            {isClientBlogUrlOpen && (
              <ClientUrlPopover
                title="Client Side Blog URL"
                description="No client-side blog link is configured yet. Enter the URL below to save it."
                placeholder="https://example.com/blog"
                value={clientBlogUrlDraft}
                error={clientBlogUrlError}
                onChange={(val) => {
                  setClientBlogUrlDraft(val);
                  if (clientBlogUrlError) setClientBlogUrlError("");
                }}
                onSave={handleSaveClientBlogUrl}
                onClose={() => {
                  setIsClientBlogUrlOpen(false);
                  setClientBlogUrlError("");
                }}
              />
            )}
          </div>

          <Link
            href="/"
            className={`h-[34px] px-3 rounded-[2px] flex items-center gap-1.5 font-semibold text-[14px] transition-colors ${
              isTabActive("/")
                ? "bg-white text-[#1877F2] shadow-[0_0_0_1px_rgba(255,255,255,0.5)]"
                : "bg-[#0C3B79] text-white shadow-[0_0_0_1px_rgba(255,255,255,0.5)] hover:bg-white/10"
            }`}
          >
            <DashboardGridIcon size={16} className={isTabActive("/") ? "text-[#1877F2]" : "text-white"} />
            <span>Dashboard</span>
          </Link>

          <div className="relative">
            <Link
              href="/blog-panel"
              className={`h-[34px] px-3 rounded-[2px] flex items-center gap-1.5 font-semibold text-[14px] transition-colors ${
                isTabActive("/blog-panel")
                  ? "bg-white text-[#1877F2] shadow-[0_0_0_1px_rgba(255,255,255,0.5)]"
                  : "bg-[#0C3B79] text-white shadow-[0_0_0_1px_rgba(255,255,255,0.5)] hover:bg-white/10"
              }`}
            >
              <BlogPanelDocIcon size={16} className={isTabActive("/blog-panel") ? "text-[#1877F2]" : "text-white"} />
              <span>Blog Panel</span>
            </Link>
            <span className="absolute -top-[5px] -right-[8px] min-w-[22px] h-[18px] px-1 rounded-[9px] bg-[#FF3B30] border-[0.5px] border-[#F1F4F7] shadow-[0_0_2px_rgba(0,0,0,0.25)] flex items-center justify-center font-bold text-[10px] text-white pointer-events-none">
              13
            </span>
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={() => setIsAddNewOpen((prev) => !prev)}
              className="w-[126px] h-[34px] rounded-[17px] bg-[#0C3B79] border border-white flex items-center justify-center gap-1.5 text-white font-semibold text-[14px] hover:bg-white/10 cursor-pointer"
            >
              <PlusIcon size={15} />
              <span>Add New</span>
            </button>
            {isAddNewOpen && (
              <AddNewDropdown
                onClose={() => setIsAddNewOpen(false)}
                onCreateOrder={() => setIsCreateOrderOpen(true)}
              />
            )}
          </div>

          <Link
            href="/pos"
            className={`h-[34px] px-3 rounded-[2px] flex items-center gap-1.5 font-bold text-[14px] transition-colors ${
              isTabActive("/pos")
                ? "bg-white text-[#1877F2] shadow-[0_0_0_1px_rgba(255,255,255,0.5)]"
                : "bg-[#0C3B79] text-white shadow-[0_0_0_1px_rgba(255,255,255,0.5)] hover:bg-white/10"
            }`}
          >
            <PosTerminalIcon size={17} className={isTabActive("/pos") ? "text-[#1877F2]" : "text-white"} />
            <span>POS</span>
          </Link>

          <Link
            href="/transactions"
            className={`h-[34px] px-3 rounded-[2px] flex items-center gap-1.5 font-semibold text-[14px] transition-colors ${
              isTabActive("/transactions")
                ? "bg-white text-[#1877F2] shadow-[0_0_0_1px_rgba(255,255,255,0.5)]"
                : "bg-[#0C3B79] text-white shadow-[0_0_0_1px_rgba(255,255,255,0.5)] hover:bg-white/10"
            }`}
          >
            <TransactionsLedgerIcon size={17} className={isTabActive("/transactions") ? "text-[#1877F2]" : "text-white"} />
            <span>Transactions</span>
          </Link>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setShowTier2((prev) => !prev)}
            aria-pressed={showTier2}
            className={`w-[34px] h-[34px] rounded-full border border-white/70 outline outline-1 outline-offset-2 outline-white/50 shadow-[0_0_0_1px_rgba(255,255,255,0.5)] flex items-center justify-center transition-colors cursor-pointer ${
              showTier2
                ? "bg-white text-[#1877F2]"
                : "bg-[#0C3B79] text-white hover:bg-white/10"
            }`}
            title={showTier2 ? "Hide Reminders & Channels" : "Show Reminders & Channels"}
          >
            <MessageSquare size={16} />
          </button>

          <button
            type="button"
            onClick={() => setShowTier3((prev) => !prev)}
            aria-pressed={showTier3}
            className={`w-[34px] h-[34px] rounded-full border border-white/70 outline outline-1 outline-offset-2 outline-white/50 shadow-[0_0_0_1px_rgba(255,255,255,0.5)] flex items-center justify-center transition-colors cursor-pointer ${
              showTier3
                ? "bg-white text-[#1877F2]"
                : "bg-[#0C3B79] text-white hover:bg-white/10"
            }`}
            title={showTier3 ? "Hide Search & Filters" : "Show Search & Filters"}
          >
            <SearchMagnifierIcon size={16} />
          </button>

          <div className="relative">
            <button
              type="button"
              onClick={() => setIsNotificationsOpen((prev) => !prev)}
              className="w-[34px] h-[34px] rounded-full bg-[#0C3B79] shadow-[0_0_0_1px_rgba(255,255,255,0.5)] flex items-center justify-center text-white hover:bg-white/10 cursor-pointer"
              title="Notifications"
            >
              <BellOutlineIcon size={18} />
            </button>
            <span className="absolute -top-[5px] -right-[6px] min-w-[22px] h-[18px] px-1 rounded-[9px] bg-[#FF3B30] border-[0.5px] border-[#F1F4F7] flex items-center justify-center font-bold text-[10px] text-white pointer-events-none">
              17
            </span>
            {isNotificationsOpen && <NotificationsPopover />}
          </div>

          <button
            type="button"
            className="w-[34px] h-[34px] rounded-full bg-[#0C3B79] shadow-[0_0_0_1px_rgba(255,255,255,0.5)] flex items-center justify-center text-white hover:bg-white/10 cursor-pointer"
            title="System Settings"
          >
            <SettingsGearIcon size={18} />
          </button>
        </div>
      </div>

      {/* Tier 2: Reminder & Omnichannel Communication Bar (56px — aligned with Sidebar Section B) */}
      {showTier2 && (
        <div className="h-[56px] w-full px-3 sm:px-6 bg-[#0C3B79] border-b border-[#1877F2] flex items-center justify-between gap-3 relative overflow-visible animate-in fade-in duration-200">
        <div className="relative shrink-0">
          <button
            type="button"
            onClick={() => setIsRemindersOpen((prev) => !prev)}
            className="w-[150px] h-[30px] rounded-[15px] bg-[#FFDF60] shadow-[inset_0_0_1px_rgba(0,0,0,0.25)] flex items-center justify-center gap-2 text-[#4D4D4D] font-semibold text-[15px] hover:bg-amber-300"
          >
            <ReminderClockIcon size={18} />
            <span>Reminder</span>
          </button>
          <span className="absolute -top-[4px] -right-[4px] w-[19.5px] h-[19.5px] rounded-full bg-[#FF3B30] border-[0.5px] border-[#F1F4F7] flex items-center justify-center font-bold text-[10px] text-white pointer-events-none">
            3
          </span>
          {isRemindersOpen && <RemindersPopover />}
        </div>

        <div className="flex items-center gap-[18px] xl:gap-[32px] shrink-0">
          {OMNICHANNEL_CHANNELS.map((ch) => (
            <div key={ch.id} className="relative">
              <a
                href={ch.url || "#"}
                target={ch.url?.startsWith("http") ? "_blank" : "_self"}
                rel="noopener noreferrer"
                className="w-[30px] h-[30px] rounded-full bg-[#F1F4F7] shadow-[0_1px_1px_rgba(0,0,0,0.25)] flex items-center justify-center hover:scale-110 transition-transform"
                title={ch.label}
              >
                <SocialChannelIcon id={ch.id} />
              </a>
              {ch.badgeCount && (
                <span
                  className={`absolute -top-[5px] -right-[7px] bg-[#FF3B30] border-[0.5px] border-[#F1F4F7] flex items-center justify-center font-bold text-white pointer-events-none ${
                    ch.badgeCount > 9
                      ? "min-w-[24.5px] h-[19.5px] px-1 rounded-[9.75px] text-[10px]"
                      : "w-[19.5px] h-[19.5px] rounded-full text-[10px]"
                  }`}
                >
                  {ch.badgeCount}
                </span>
              )}
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setShowTier3((prev) => !prev)}
          className="w-[30px] h-[30px] shrink-0 rounded-full bg-[#EEEEEE] border-2 border-[#1877F2] flex items-center justify-center text-[#666666] hover:bg-white"
          title={showTier3 ? "Collapse Filters" : "Expand Search & Filters"}
        >
          <div className={`transition-transform duration-200 ${!showTier3 ? "rotate-180" : ""}`}>
            <CollapseTrayIcon size={16} />
          </div>
        </button>
        </div>
      )}

      {/* Tier 3: Global Search & Date Preset Bar (60px) */}
      {showTier3 && (
        <div className="h-[60px] w-full px-3 sm:px-6 bg-[#0C3B79] flex items-center justify-between gap-4 relative overflow-visible animate-in fade-in duration-200">
          <div className="relative w-full max-w-[445px] h-[30px] rounded-[15px] bg-[#F2F2F2] flex items-center overflow-hidden shrink-0">
            <input
              type="text"
              placeholder="Search anything"
              value={searchVal}
              onChange={handleSearch}
              className="w-full h-full bg-transparent pl-4 pr-10 text-[14px] font-medium text-[#0C3B79] placeholder:text-[#0C3B79]/35 focus:outline-none"
            />
            <div className="absolute right-[12px] top-1/2 -translate-y-1/2 text-[#0C3B79] pointer-events-none flex items-center justify-center">
              <SearchMagnifierIcon size={16} />
            </div>
          </div>

          <div className="flex items-center gap-[10px] shrink-0">
            {DATE_PRESETS.map((p) => {
              const isSelected = activeDatePreset === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => handleSelectPreset(p.id)}
                  className={`w-[100px] h-[30px] rounded-[15px] text-[14px] font-medium transition-colors flex items-center justify-center ${
                    isSelected
                      ? "bg-[#1877F2] text-white border border-[#1877F2]"
                      : "bg-[#0C3B79] text-[#F1F4F7] border-[0.5px] border-[#F1F4F7] hover:bg-white/10"
                  }`}
                >
                  {p.label}
                </button>
              );
            })}

            <div className="relative">
              <button
                type="button"
                onClick={() => setIsCustomDateOpen((prev) => !prev)}
                className={`w-[150px] h-[30px] rounded-[4px] text-[15px] font-semibold transition-colors flex items-center justify-center ${
                  activeDatePreset === "custom"
                    ? "bg-[#1877F2] text-white"
                    : "bg-[#F1F4F7] text-[#0C3B79] hover:bg-white"
                }`}
              >
                {activeDatePreset === "custom" && customRange.from
                  ? `${customRange.from.slice(5)} to ${customRange.to.slice(5)}`
                  : "Custom Date"}
              </button>

              {isCustomDateOpen && (
                <CustomDatePopover
                  range={customRange}
                  onChange={setCustomRange}
                  onApply={handleApplyCustomDate}
                />
              )}
            </div>
          </div>
        </div>
      )}
    </header>
    <CreateOrderModal
      isOpen={isCreateOrderOpen}
      onClose={() => setIsCreateOrderOpen(false)}
    />
    </>
  );
};
