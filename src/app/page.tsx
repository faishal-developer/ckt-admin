import { AdminShell } from "@/components/layout/AdminShell";
import { PrimaryDashboard } from "@/components/dashboard/PrimaryDashboard";

export default function Home() {
  return (
    <AdminShell>
      <PrimaryDashboard />
    </AdminShell>
  );
}
