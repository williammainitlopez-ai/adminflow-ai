import "server-only";

import { demoDashboard } from "@/lib/demo/dashboard";
import { isDemoMode } from "@/lib/env";
import type { DashboardData } from "@/types";

/**
 * The single place the dashboard gets its data from.
 * Returns null when demo mode is off, because live data is not built yet.
 * The next phase replaces that null with Supabase queries.
 */
export async function getDashboardData(): Promise<DashboardData | null> {
  return isDemoMode() ? demoDashboard : null;
}
