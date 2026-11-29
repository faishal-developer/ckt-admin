"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import {
  OMNICHANNEL_CHANNELS,
  DATE_PRESETS,
} from "@/config/topbar";
import { DateFilterPreset, CustomDateRange } from "@/types/topbar";
import {
  QuickNotesPopover,
  AddNewDropdown,
  NotificationsPopover,
  RemindersPopover,
  CustomDatePopover,
} from "./TopBarPopovers";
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

  const [isTiersCollapsed, setIsTiersCollapsed] = useState(false);
  const [isAddNewOpen, setIsAddNewOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isRemindersOpen, setIsRemindersOpen] = useState(false);
  const [isQuickNotesOpen, setIsQuickNotesOpen] = useState(false);
  const [isCustomDateOpen, setIsCustomDateOpen] = useState(false);
  const [quickNote, setQuickNote] = useState("Urgent: Check low stock for ESP32 and Arduino Uno.");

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
    <header className="sticky top-0 z-40 w-full bg-[#0C3B79] select-none shadow-md">
      {/* Tier 1: Primary Navigation & Utility Bar (75px) */}
      <div className="h-[75px] w-full px-3 sm:px-6 flex items-center justify-between gap-2 sm:gap-3 overflow-x-auto no-scrollbar">
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {onMobileMenuToggle && (
            <button
              type="button"
              onClick={onMobileMenuToggle}
              className="lg:hidden p-2 rounded-lg text-[#F1F4F7] hover:bg-white/10 shrink-0 cursor-pointer"
              aria-label="Open sidebar navigation"
            >
              <Menu size={22} />
            </button>
          )}

          <Link
            href="/"
            className="w-[40px] h-[40px] rounded-full bg-[#0C3B79] shadow-[0_0_0_1px_rgba(255,255,255,0.5)] flex items-center justify-center text-[#F1F4F7] hover:bg-white/10"
            title="Home Dashboard"
          >
            <HomeIcon size={24} />
          </Link>

          <div className="relative">
            <button
              type="button"
              onClick={() => setIsQuickNotesOpen((prev) => !prev)}
              className="w-[40px] h-[40px] rounded-full bg-[#0C3B79] shadow-[0_0_0_1px_rgba(255,255,255,0.5)] flex items-center justify-center text-white hover:bg-white/10"
              title="Quick Notes & Bookmarks"
            >
              <QuickNotesIcon size={22} />
            </button>
            {isQuickNotesOpen && <QuickNotesPopover note={quickNote} onChange={setQuickNote} />}
          </div>

          <Link
            href="/"
            className={`h-[40px] px-4 rounded-[2px] flex items-center gap-2 font-semibold text-[16px] transition-colors ${
              isTabActive("/")
                ? "bg-white text-[#1877F2] shadow-[0_0_0_1px_rgba(255,255,255,0.5)]"
                : "bg-[#0C3B79] text-white shadow-[0_0_0_1px_rgba(255,255,255,0.5)] hover:bg-white/10"
            }`}
          >
            <DashboardGridIcon size={20} className={isTabActive("/") ? "text-[#1877F2]" : "text-white"} />
            <span>Dashboard</span>
          </Link>

          <div className="relative">
            <Link
              href="/blog-panel"
              className={`h-[40px] px-3.5 rounded-[2px] flex items-center gap-2 font-semibold text-[16px] transition-colors ${
                isTabActive("/blog-panel")
                  ? "bg-white text-[#1877F2] shadow-[0_0_0_1px_rgba(255,255,255,0.5)]"
                  : "bg-[#0C3B79] text-white shadow-[0_0_0_1px_rgba(255,255,255,0.5)] hover:bg-white/10"
              }`}
            >
              <BlogPanelDocIcon size={20} className={isTabActive("/blog-panel") ? "text-[#1877F2]" : "text-white"} />
              <span>Blog Panel</span>
            </Link>
            <span className="absolute -top-[5px] -right-[10px] min-w-[24.5px] h-[19.5px] px-1.5 rounded-[9.75px] bg-[#FF3B30] border-[0.5px] border-[#F1F4F7] shadow-[0_0_2px_rgba(0,0,0,0.25)] flex items-center justify-center font-bold text-[11px] text-white pointer-events-none">
              13
            </span>
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={() => setIsAddNewOpen((prev) => !prev)}
              className="w-[149px] h-[39px] rounded-[19.5px] bg-[#0C3B79] border border-white flex items-center justify-center gap-2 text-white font-semibold text-[16px] hover:bg-white/10"
            >
              <PlusIcon size={18} />
              <span>Add New</span>
            </button>
            {isAddNewOpen && <AddNewDropdown onClose={() => setIsAddNewOpen(false)} />}
          </div>

          <Link
            href="/pos"
            className={`h-[40px] px-3.5 rounded-[2px] flex items-center gap-2 font-bold text-[16px] transition-colors ${
              isTabActive("/pos")
                ? "bg-white text-[#1877F2] shadow-[0_0_0_1px_rgba(255,255,255,0.5)]"
                : "bg-[#0C3B79] text-white shadow-[0_0_0_1px_rgba(255,255,255,0.5)] hover:bg-white/10"
            }`}
          >
            <PosTerminalIcon size={22} className={isTabActive("/pos") ? "text-[#1877F2]" : "text-white"} />
            <span>POS</span>
          </Link>

          <Link
            href="/transactions"
            className={`h-[40px] px-3.5 rounded-[2px] flex items-center gap-2 font-semibold text-[16px] transition-colors ${
              isTabActive("/transactions")
                ? "bg-white text-[#1877F2] shadow-[0_0_0_1px_rgba(255,255,255,0.5)]"
                : "bg-[#0C3B79] text-white shadow-[0_0_0_1px_rgba(255,255,255,0.5)] hover:bg-white/10"
            }`}
          >
            <TransactionsLedgerIcon size={22} className={isTabActive("/transactions") ? "text-[#1877F2]" : "text-white"} />
            <span>Transactions</span>
          </Link>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <div className="relative">
            <button
              type="button"
              onClick={() => setIsNotificationsOpen((prev) => !prev)}
              className="w-[40px] h-[40px] rounded-full bg-[#0C3B79] shadow-[0_0_0_1px_rgba(255,255,255,0.5)] flex items-center justify-center text-white hover:bg-white/10"
              title="Notifications"
            >
              <BellOutlineIcon size={22} />
            </button>
            <span className="absolute -top-[5px] -right-[6px] min-w-[24.5px] h-[19.5px] px-1 rounded-[9.75px] bg-[#FF3B30] border-[0.5px] border-[#F1F4F7] flex items-center justify-center font-bold text-[11px] text-white pointer-events-none">
              17
            </span>
            {isNotificationsOpen && <NotificationsPopover />}
          </div>

          <button
            type="button"
            className="w-[40px] h-[40px] rounded-full bg-[#0C3B79] shadow-[0_0_0_1px_rgba(255,255,255,0.5)] flex items-center justify-center text-white hover:bg-white/10"
            title="System Settings"
          >
            <SettingsGearIcon size={22} />
          </button>
        </div>
      </div>

      {/* Tier 2: Reminder & Omnichannel Communication Bar (60px) */}
      <div className="h-[60px] w-full px-3 sm:px-6 bg-[#0C3B79] border-y border-[#1877F2] flex items-center justify-between gap-3 overflow-x-auto no-scrollbar">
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
          onClick={() => setIsTiersCollapsed((prev) => !prev)}
          className="w-[30px] h-[30px] shrink-0 rounded-full bg-[#EEEEEE] border-2 border-[#1877F2] flex items-center justify-center text-[#666666] hover:bg-white"
          title={isTiersCollapsed ? "Expand Search & Filters" : "Collapse Filters"}
        >
          <div className={`transition-transform duration-200 ${isTiersCollapsed ? "rotate-180" : ""}`}>
            <CollapseTrayIcon size={16} />
          </div>
        </button>
      </div>

      {/* Tier 3: Global Search & Date Preset Bar (60px) */}
      {!isTiersCollapsed && (
        <div className="h-[60px] w-full px-3 sm:px-6 bg-[#0C3B79] flex items-center justify-between gap-4 overflow-x-auto no-scrollbar animate-in fade-in duration-200">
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
  );
};
