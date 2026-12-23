import type { Metadata } from "next";

import { ModulePlaceholder } from "@/components/layout/module-placeholder";

export const metadata: Metadata = { title: "Departments" };

export default function DepartmentsPage() {
  return (
    <ModulePlaceholder
      title="Departments"
      description="How work is spread across your organization."
      planned={[
        "Set up departments and their members",
        "See open and overdue work for each one",
        "Control who can see what",
      ]}
    />
  );
}
