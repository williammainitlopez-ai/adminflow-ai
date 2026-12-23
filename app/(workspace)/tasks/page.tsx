import type { Metadata } from "next";

import { ModulePlaceholder } from "@/components/layout/module-placeholder";

export const metadata: Metadata = { title: "Tasks" };

export default function TasksPage() {
  return (
    <ModulePlaceholder
      title="Tasks"
      description="Everything your team has to do, and who is doing it."
      planned={[
        "Create tasks and assign them to people",
        "Filter by department, due date or priority",
        "Turn an email into a task",
      ]}
    />
  );
}
