import type { Metadata } from "next";

import { ModulePlaceholder } from "@/components/layout/module-placeholder";

export const metadata: Metadata = { title: "Calendar" };

export default function CalendarPage() {
  return (
    <ModulePlaceholder
      title="Calendar"
      description="Meetings and availability across your connected calendars."
      planned={[
        "See Outlook and Google calendars side by side",
        "Find a time that works for everyone",
        "Spot clashes before they happen",
      ]}
    />
  );
}
