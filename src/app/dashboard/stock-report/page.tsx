"use client";

import React, { Suspense } from "react";
import { AdminShell } from "@/components/layout/AdminShell";
import { StockReportPageContent } from "@/components/stock-report/StockReportPageContent";

export default function StockReportDashboardPage() {
  return (
    <AdminShell>
      <div className="w-full max-w-[1080px] mx-auto py-6 space-y-5">
        <Suspense fallback={<div className="py-10 text-center text-sm text-[#64748B]">Loading stock report...</div>}>
          <StockReportPageContent />
        </Suspense>
      </div>
    </AdminShell>
  );
}
