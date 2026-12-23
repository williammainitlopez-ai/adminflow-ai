import type { Metadata } from "next";

import { ModulePlaceholder } from "@/components/layout/module-placeholder";

export const metadata: Metadata = { title: "Reports" };

export default function ReportsPage() {
  return (
    <ModulePlaceholder
      title="Reports"
      description="Regular summaries of the work your team has done."
      planned={[
        "See workload and completion over time",
        "Build a weekly report from real activity",
        "Export a report to share",
      ]}
    />
  );
}
