"use client";

import React, { useState } from "react";
import { Sidebar } from "@/components/sidebar/Sidebar";
import { TopBar } from "@/components/topbar/TopBar";

interface AdminShellProps {
  children: React.ReactNode;
}

export const AdminShell: React.FC<AdminShellProps> = ({ children }) => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-[#F1F4F7] text-[#1E293B] flex overflow-x-hidden w-full relative">
      {/* Persistent 240px / 70px Sidebar */}
      <Sidebar
        isMobileOpen={isMobileOpen}
        onMobileClose={() => setIsMobileOpen(false)}
        isCollapsed={isCollapsed}
        onToggleCollapse={() => setIsCollapsed((prev) => !prev)}
      />

      {/* Main Content Area alongside Sidebar */}
      <div
        className={`flex-1 min-w-0 flex flex-col min-h-screen transition-[margin] duration-300 ease-in-out ${
          isCollapsed ? "lg:ml-[70px]" : "lg:ml-[240px]"
        }`}
      >
        {/* Persistent 3-Tier Admin Top Bar */}
        <TopBar onMobileMenuToggle={() => setIsMobileOpen(true)} />

        {/* Dynamic Workspace Canvas */}
        <main className="flex-1 min-w-0 px-2 pt-2 pb-4 sm:px-4 sm:pt-3 sm:pb-5 lg:px-6 lg:pt-3 lg:pb-6 max-w-[1600px] w-full mx-auto overflow-x-hidden">
          {children}
        </main>
      </div>
    </div>
  );
};
