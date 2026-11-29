"use client";

import React from "react";
import { AdminShell } from "@/components/layout/AdminShell";
import { FreeShippingPageContent } from "@/components/free-shipping/FreeShippingPageContent";

export default function FreeShippingDashboardPage() {
  return (
    <AdminShell>
      <FreeShippingPageContent />
    </AdminShell>
  );
}
