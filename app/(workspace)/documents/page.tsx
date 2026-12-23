import type { Metadata } from "next";

import { ModulePlaceholder } from "@/components/layout/module-placeholder";

export const metadata: Metadata = { title: "Documents" };

export default function DocumentsPage() {
  return (
    <ModulePlaceholder
      title="Documents"
      description="Files that need a review, an approval or a signature."
      planned={[
        "Find files from OneDrive and Google Drive",
        "Track what each document is waiting for",
        "Get a short summary of a long file",
      ]}
    />
  );
}
