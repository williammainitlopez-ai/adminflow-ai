import type { Metadata } from "next";

import { DashboardView } from "@/components/dashboard/dashboard-view";
import { getDashboardData } from "@/lib/data/dashboard";

export const metadata: Metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  const data = await getDashboardData();
  if (!data) {
    return (
      <div className="max-w-xl">
        <h1 className="text-2xl font-semibold tracking-tight">No live data yet</h1>
        <p className="mt-2 text-muted-foreground">
          Demo mode is off, and this version can&apos;t load live data. To see the sample
          dashboard, set DEMO_MODE to true in .env.local and restart the app.
        </p>
      </div>
    );
  }
  return <DashboardView data={data} />;
}
