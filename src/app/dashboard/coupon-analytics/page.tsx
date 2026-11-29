"use client";

import React from "react";
import { AdminShell } from "@/components/layout/AdminShell";
import { CouponAnalyticsPageContent } from "@/components/coupon-analytics/CouponAnalyticsPageContent";

export default function CouponAnalyticsDashboardPage() {
  return (
    <AdminShell>
      <CouponAnalyticsPageContent />
    </AdminShell>
  );
}
