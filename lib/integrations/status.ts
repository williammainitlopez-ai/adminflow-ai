import "server-only";

import { readEnv } from "@/lib/env";
import { hasGoogleSettings } from "@/lib/integrations/google/config";
import { hasMicrosoftSettings } from "@/lib/integrations/microsoft/config";
import { getSupabaseConfig } from "@/lib/supabase/config";

export interface ServiceStatus {
  id: string;
  name: string;
  purpose: string;
  hasSettings: boolean;
}

/** Says whether keys are present. Never returns the keys themselves. */
export function getServiceStatuses(): ServiceStatus[] {
  return [
    {
      id: "supabase",
      name: "Supabase",
      purpose: "Database and sign-in",
      hasSettings: getSupabaseConfig() !== null,
    },
    {
      id: "claude",
      name: "Claude",
      purpose: "Summaries, drafts and suggestions",
      hasSettings: Boolean(readEnv("ANTHROPIC_API_KEY")),
    },
    {
      id: "microsoft",
      name: "Microsoft 365",
      purpose: "Outlook email and calendar",
      hasSettings: hasMicrosoftSettings(),
    },
    {
      id: "google",
      name: "Google Workspace",
      purpose: "Gmail and Google Calendar",
      hasSettings: hasGoogleSettings(),
    },
  ];
}
