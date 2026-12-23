import type { Metadata } from "next";

import { ModulePlaceholder } from "@/components/layout/module-placeholder";

export const metadata: Metadata = { title: "Email" };

export default function EmailPage() {
  return (
    <ModulePlaceholder
      title="Email"
      description="Messages from Outlook and Gmail in one inbox."
      planned={[
        "Read Outlook and Gmail messages together",
        "See which messages need a reply first",
        "Review and edit a drafted reply before you send it",
      ]}
    />
  );
}
