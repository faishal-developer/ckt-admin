"use client";

import React, { Suspense, useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useSearchParams } from "next/navigation";
import { NAVIGATION_ITEMS } from "@/config/navigation";
import { NavGroupItem, NavSubItem } from "@/types/navigation";
import {
  SidebarIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  ChevronLeftIcon,
  SearchIcon,
} from "./SidebarIcons";
import { X } from "lucide-react";

interface SidebarProps {
  isMobileOpen?: boolean;
  onMobileClose?: () => void;
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
}

const getActiveGroupFromPath = (path: string | null): string | null => {
  if (!path) return null;

  // Match directly against each group's configured sub-item routes first
  for (const group of NAVIGATION_ITEMS) {
    if (
      group.subItems?.some(
        (sub) =>
          path === sub.href ||
          (sub.href !== "/" && path.startsWith(`${sub.href}/`))
      )
    ) {
      return group.id;
    }
  }

  // Route-prefix fallbacks for nested pages
  if (
    path === "/products/project-builder" ||
    path.startsWith("/products/project-builder/")
  ) {
    return "project-builder";
  }
  if (path.startsWith("/landing-page")) return "landing-page";
  if (path.startsWith("/orders")) return "orders";
  if (path.startsWith("/products")) return "products";
  if (path.startsWith("/reminders")) return "reminder-note";
  if (path.startsWith("/home-hero") || path.startsWith("/banner-news")) {
    return "banner-news";
  }
  if (path.startsWith("/blog-panel")) return "blog";
  if (path.startsWith("/admin-users")) return "admin-user";
  if (path.startsWith("/api-integration")) return "api-integration";
  if (path.startsWith("/ai-management")) return "ai-management";
  if (path.startsWith("/clear-cache")) return "clear-cache";
  if (path.startsWith("/settings")) return "settings";
  if (
    path.startsWith("/statistics") ||
    path.startsWith("/dashboard") ||
    path.startsWith("/analytics")
  ) {
    return "statistics";
  }

  // Do not force Statistics open on unrelated routes (e.g. /, /pos, /transactions)
  return null;
};

function ReminderSubItemContent({
  sub,
  onMobileClose,
}: {
  sub: NavSubItem;
  onMobileClose?: () => void;
}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const activeTab = searchParams.get("tab");

  const [subPath, subQuery] = sub.href.split("?");
  const subTab = subQuery ? new URLSearchParams(subQuery).get("tab") : null;
  const isReminderRoute = pathname === "/reminders" || pathname.startsWith("/reminders/");
  const activeSub =
    isReminderRoute &&
    subPath === "/reminders" &&
    (subTab ? activeTab === subTab : !activeTab || activeTab === "reminder");

  return (
    <Link
      href={sub.href}
      onClick={() => {
        if (onMobileClose) {
          onMobileClose();
        }
      }}
      className={`w-full h-[38px] rounded-[4px] flex items-center gap-2 px-2 transition-all relative ${
        activeSub
          ? "bg-[#1877F2] text-white shadow-2xs"
          : "text-white/80 hover:bg-[#1877F2]/20 hover:text-white"
      }`}
    >
      <div
        className={`w-[26px] h-[26px] rounded-[4px] shrink-0 flex items-center justify-center transition-colors ${
          activeSub ? "bg-white/90 text-[#1877F2]" : "bg-[#1877F2]/40 text-white"
        }`}
      >
        <SidebarIcon name={sub.icon} size={15} />
      </div>
      <span className="text-[12.5px] font-medium truncate block pr-1">
        {sub.label}
      </span>
    </Link>
  );
}

export const Sidebar: React.FC<SidebarProps> = ({
  isMobileOpen = false,
  onMobileClose,
  isCollapsed: externalIsCollapsed,
  onToggleCollapse,
}) => {
  const pathname = usePathname();
  const [internalIsCollapsed, setInternalIsCollapsed] = useState(false);
  const isCollapsed = externalIsCollapsed !== undefined ? externalIsCollapsed : internalIsCollapsed;

  const handleToggleCollapse = () => {
    if (onToggleCollapse) onToggleCollapse();
    else setInternalIsCollapsed((prev) => !prev);
  };

  const [searchQuery, setSearchQuery] = useState("");
  // Active group derived from pathname with manual toggle override support
  const activeGroup = getActiveGroupFromPath(pathname);
  const [manualOverride, setManualOverride] = useState<{ path: string; group: string | null } | null>(null);

  const openGroupId =
    manualOverride && manualOverride.path === pathname
      ? manualOverride.group
      : activeGroup;

  const toggleGroup = (groupId: string) => {
    // Automatically collapses any currently open sibling menu
    setManualOverride({
      path: pathname,
      group: openGroupId === groupId ? null : groupId,
    });
  };

  const filteredItems = useMemo(() => {
    if (!searchQuery.trim()) return NAVIGATION_ITEMS;
    const query = searchQuery.toLowerCase();
    return NAVIGATION_ITEMS.map((group) => {
      const groupMatches = group.label.toLowerCase().includes(query);
      const filteredSubs = group.subItems?.filter((sub) =>
        sub.label.toLowerCase().includes(query)
      );
      if (groupMatches) return group;
      if (filteredSubs && filteredSubs.length > 0) return { ...group, subItems: filteredSubs };
      return null;
    }).filter(Boolean) as NavGroupItem[];
  }, [searchQuery]);

  const isCurrentActive = (href: string) => {
    if (href === "/orders") return pathname === "/orders";
    return pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
  };

  const isGroupActive = (group: NavGroupItem) => activeGroup === group.id;

  return (
    <>
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden backdrop-blur-xs transition-opacity"
          onClick={onMobileClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 flex flex-col bg-[#0C3B79] select-none transition-all duration-300 ease-in-out ${isCollapsed ? "lg:w-[70px]" : "lg:w-[240px]"
          } w-[260px] max-w-[85vw] ${isMobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
          } shadow-xl lg:shadow-none`}
      >
        {/* Floating Collapse / Expand Toggle Button at y: 185px (Desktop only) */}
        <button
          type="button"
          onClick={handleToggleCollapse}
          className="hidden lg:flex absolute -right-[14px] top-[185px] z-30 w-[28px] h-[28px] items-center justify-center rounded-full bg-[#F1F4F7] border border-[#1877F2] shadow-md transition-transform duration-200 hover:scale-105 cursor-pointer"
          title={isCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
          aria-label={isCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
        >
          <div
            className={`text-[#1877F2] transition-transform duration-300 flex items-center justify-center ${isCollapsed ? "rotate-180" : "rotate-0"
              }`}
          >
            <ChevronLeftIcon size={14} />
          </div>
        </button>

        {/* Section A: Top Brand Header (58px, bg-[#0C3B79] — aligned with TopBar Tier 1) */}
        <div className="relative h-[58px] w-full bg-[#0C3B79] flex items-center justify-between px-2.5 shrink-0 border-b border-[#1877F2]">
          <Link
            href="/"
            onClick={() => onMobileClose?.()}
            className="flex items-center gap-2.5 overflow-hidden"
          >
            <div className="relative w-[36px] h-[36px] shrink-0 rounded-[8px] shadow-[0_2px_4px_rgba(0,0,0,0.5)] flex items-center justify-center bg-gradient-to-br from-[#1877F2] to-[#082852]">
              <Image
                src="/images/brand-logo.svg"
                alt="Circuit Point BD"
                width={36}
                height={36}
                className="w-full h-full object-contain"
                priority
              />
            </div>

            <div className={`${isCollapsed ? "flex lg:hidden" : "flex"} flex-col justify-center min-w-0 pr-1`}>
              <span className="text-[9px] font-semibold text-white tracking-wider uppercase leading-none self-end pb-0.5 opacity-90">
                Admin Panel
              </span>
              <span className="text-[14px] font-extrabold text-white tracking-tight leading-tight uppercase truncate [text-shadow:0_1px_2px_rgba(0,0,0,0.5)]">
                CIRCUIT POINT BD
              </span>
            </div>
          </Link>

          {isMobileOpen && onMobileClose && (
            <button
              type="button"
              onClick={onMobileClose}
              className="lg:hidden p-1.5 rounded-lg text-white/80 hover:text-white hover:bg-white/10 cursor-pointer"
              aria-label="Close navigation"
            >
              <X size={18} />
            </button>
          )}
        </div>

        {/* Section B: Admin Profile Row (56px, bg-[#0C3B79], border-b border-[#1877F2] — aligned with TopBar Tier 2) */}
        <div className="h-[56px] w-full bg-[#0C3B79] border-b border-[#1877F2] flex items-center px-2.5 shrink-0">
          <div className="flex items-center gap-2.5 overflow-hidden w-full">
            <div className="relative w-[36px] h-[36px] shrink-0 rounded-full border border-white shadow-[0_2px_2px_rgba(0,0,0,0.25)] overflow-hidden bg-blue-600">
              <Image
                src="/images/admin-avatar.svg"
                alt="MD Abdul Kuddus"
                width={36}
                height={36}
                className="w-full h-full object-cover"
                priority
              />
            </div>

            <div className={`${isCollapsed ? "flex lg:hidden" : "flex"} flex-col justify-center min-w-0`}>
              <span className="text-[13px] font-semibold text-[#F1F4F7] leading-tight truncate">
                MD Abdul Kuddus
              </span>
              <span className="text-[11px] font-medium text-[#F1F4F7]/80 leading-normal">
                Admin
              </span>
            </div>
          </div>
        </div>

        {/* Section C: Search Bar Row (54px, bg-[#0C3B79], px-2.5) */}
        <div className="h-[54px] w-full bg-[#0C3B79] flex items-center px-2.5 shrink-0">
          <button
            type="button"
            onClick={handleToggleCollapse}
            className={`${isCollapsed ? "hidden lg:flex" : "hidden"} w-[40px] h-[36px] rounded-[18px] bg-white/25 items-center justify-center text-white hover:bg-white/35 transition-colors mx-auto cursor-pointer`}
            title="Search"
          >
            <SearchIcon size={16} />
          </button>

          <div className={`relative w-full h-[36px] rounded-[18px] bg-white/25 items-center overflow-hidden ${isCollapsed ? "flex lg:hidden" : "flex"}`}>
            <input
              type="text"
              placeholder="Search anything"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-full bg-transparent pl-3.5 pr-8 text-[13px] font-medium text-white placeholder:text-white/70 focus:outline-none focus:ring-1 focus:ring-white/60"
            />
            <div className="absolute right-2.5 top-1/2 -translate-y-1/2 text-white pointer-events-none flex items-center justify-center">
              <SearchIcon size={16} />
            </div>
          </div>
        </div>

        {/* Section E: Accordion Navigation Menu */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden custom-scrollbar bg-[#0C3B79] pt-2">
          <div className="flex flex-col gap-0 pb-8">
            {filteredItems.map((group) => {
              const activeGroup = isGroupActive(group);
              const isExpanded =
                searchQuery.trim().length > 0
                  ? true
                  : openGroupId === group.id;
              const hasSubItems = group.subItems && group.subItems.length > 0;

              const rowContent = (
                <>
                  {/* Left Icon Box (36px × 36px, rounded-[5px]) */}
                  <div
                    className={`w-[36px] h-[36px] rounded-[5px] shrink-0 flex items-center justify-center transition-colors ${activeGroup ? "bg-white/90 text-[#1877F2]" : "bg-[#1877F2]/50 text-white"
                      }`}
                  >
                    <SidebarIcon
                      name={group.icon}
                      size={group.icon === "chart-bar" ? 22 : 20}
                      className={activeGroup && group.icon === "chart-bar" ? "text-[#1877F2]" : ""}
                    />
                  </div>

                  <div className={`${isCollapsed ? "flex lg:hidden" : "flex"} flex-1 min-w-0 pr-1`}>
                    <span
                      className={`text-[13px] font-semibold truncate block ${activeGroup ? "text-white" : "text-[#1877F2]"
                        }`}
                    >
                      {group.label}
                    </span>
                  </div>

                  {/* Right Chevron */}
                  {hasSubItems && (
                    <div className={`mr-1.5 shrink-0 transition-transform duration-200 ${isCollapsed ? "flex lg:hidden" : "flex"}`}>
                      {group.id === "statistics" ? (
                        <div
                          className={`transition-transform duration-200 ${isExpanded ? "rotate-0" : "-rotate-90"
                            }`}
                        >
                          <ChevronDownIcon
                            size={14}
                            className={`transition-colors ${
                              activeGroup
                                ? "text-white"
                                : "text-[#1877F2] group-hover/row:text-white"
                            }`}
                          />
                        </div>
                      ) : (
                        <div
                          className={`transition-transform duration-200 ${isExpanded ? "rotate-90" : "rotate-0"
                            }`}
                        >
                          <ChevronRightIcon
                            size={14}
                            className={`transition-colors ${
                              activeGroup
                                ? "text-white"
                                : "text-[#1877F2] group-hover/row:text-white"
                            }`}
                          />
                        </div>
                      )}
                    </div>
                  )}
                </>
              );

              const rowClassName = `group/row h-[48px] w-full flex items-center cursor-pointer transition-colors relative px-2 gap-2.5 ${activeGroup
                  ? "bg-[#1877F2] text-white"
                  : "bg-[#0C3B79] hover:bg-[#1877F2]/10 text-[#1877F2]"
                }`;

              return (
                <div key={group.id} className="w-full flex flex-col">
                  {/* Top-Level Item (48px height, gap-2.5) */}
                  {!hasSubItems && group.href ? (
                    <Link
                      href={group.href}
                      onClick={() => onMobileClose?.()}
                      className={rowClassName}
                    >
                      {rowContent}
                    </Link>
                  ) : group.id === "orders" && group.href ? (
                    <Link
                      href={group.href}
                      onClick={() => {
                        setManualOverride({ path: group.href!, group: group.id });
                        onMobileClose?.();
                      }}
                      className={rowClassName}
                    >
                      {rowContent}
                    </Link>
                  ) : (
                    <div
                      onClick={() => {
                        if (hasSubItems) {
                          toggleGroup(group.id);
                        } else {
                          onMobileClose?.();
                        }
                      }}
                      className={rowClassName}
                    >
                      {rowContent}
                    </div>
                  )}

                  {/* Indented Sub-Menu Items */}
                  {hasSubItems && isExpanded && (isMobileOpen || !isCollapsed) && (
                    <div className="flex flex-col bg-[#082852]/50 pl-5 pr-2 py-1 gap-0.5">
                      {group.subItems?.map((sub: NavSubItem) => {
                        if (group.id === "reminder-note") {
                          return (
                            <Suspense
                              key={sub.id}
                              fallback={
                                <Link
                                  href={sub.href}
                                  className="w-full h-[38px] rounded-[4px] flex items-center gap-2 px-2 text-white/80 hover:bg-[#1877F2]/20 hover:text-white transition-all relative"
                                >
                                  <div className="w-[26px] h-[26px] rounded-[4px] shrink-0 flex items-center justify-center bg-[#1877F2]/40 text-white">
                                    <SidebarIcon name={sub.icon} size={15} />
                                  </div>
                                  <span className="text-[12.5px] font-medium truncate block pr-1">
                                    {sub.label}
                                  </span>
                                </Link>
                              }
                            >
                              <ReminderSubItemContent
                                sub={sub}
                                onMobileClose={onMobileClose}
                              />
                            </Suspense>
                          );
                        }

                        const activeSub = isCurrentActive(sub.href);

                        return (
                          <Link
                            key={sub.id}
                            href={sub.href}
                            onClick={() => {
                              if (onMobileClose) {
                                onMobileClose();
                              }
                            }}
                            className={`w-full h-[38px] rounded-[4px] flex items-center gap-2 px-2 transition-all relative ${activeSub
                                ? "bg-[#1877F2] text-white shadow-2xs"
                                : "text-white/80 hover:bg-[#1877F2]/20 hover:text-white"
                              }`}
                          >
                            {/* Sub-Item Icon Box (26px × 26px) */}
                            <div
                              className={`w-[26px] h-[26px] rounded-[4px] shrink-0 flex items-center justify-center transition-colors ${activeSub
                                  ? "bg-white/90 text-[#1877F2]"
                                  : "bg-[#1877F2]/40 text-white"
                                }`}
                            >
                              <SidebarIcon name={sub.icon} size={15} />
                            </div>

                            {/* Sub-Item Label (13px font, truncate) */}
                            <span className="text-[12.5px] font-medium truncate block pr-1">
                              {sub.label}
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </aside>
    </>
  );
};
