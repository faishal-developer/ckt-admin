import React, { Suspense } from "react";
import { AdminShell } from "@/components/layout/AdminShell";
import { PaymentWalletPage } from "@/components/project-builder/PaymentWalletPage";

export const metadata = {
  title: "Payment Wallet & Manual Verification | CKT Admin",
  description:
    "Manage manual payment wallet numbers, bank transfer details, COD rules, and verify customer TrxID submissions.",
};

export default function PaymentWalletRoute() {
  return (
    <AdminShell>
      <Suspense
        fallback={
          <div className="w-full max-w-[1342px] mx-auto my-4 h-96 rounded-[6px] bg-[#F1F4F7] animate-pulse" />
        }
      >
        <PaymentWalletPage />
      </Suspense>
    </AdminShell>
  );
}
