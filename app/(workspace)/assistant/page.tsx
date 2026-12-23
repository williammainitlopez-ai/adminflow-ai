import type { Metadata } from "next";

import { ModulePlaceholder } from "@/components/layout/module-placeholder";

export const metadata: Metadata = { title: "Assistant" };

export default function AssistantPage() {
  return (
    <ModulePlaceholder
      title="Assistant"
      description="Ask questions about your work and get help drafting."
      planned={[
        "Ask about your email, calendar and tasks",
        "Get drafts written in your tone",
        "Approve every action before it happens",
      ]}
    />
  );
}
