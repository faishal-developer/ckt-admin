"use client";

import React from "react";
import { AdminShell } from "@/components/layout/AdminShell";
import { StockReportPageContent } from "@/components/stock-report/StockReportPageContent";

export default function StockReportDashboardPage() {
  return (
    <AdminShell>
      <div className="w-full max-w-[1080px] mx-auto py-6 space-y-5">
        <StockReportPageContent />
      </div>
    </AdminShell>
  );
}
