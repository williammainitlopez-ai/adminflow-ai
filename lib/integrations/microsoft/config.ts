import "server-only";

import { readEnv, requireEnv } from "@/lib/env";
import type { OAuthConfig } from "@/lib/integrations/types";

/** Read-only access to start with. Sending mail needs its own scope and approval step. */
export const MICROSOFT_SCOPES = [
  "openid",
  "profile",
  "offline_access",
  "User.Read",
  "Mail.Read",
  "Calendars.Read",
];

export function hasMicrosoftSettings(): boolean {
  return Boolean(
    readEnv("MICROSOFT_CLIENT_ID") &&
      readEnv("MICROSOFT_CLIENT_SECRET") &&
      readEnv("MICROSOFT_REDIRECT_URI"),
  );
}

export function getMicrosoftConfig(): OAuthConfig & { tenantId: string } {
  return {
    clientId: requireEnv("MICROSOFT_CLIENT_ID"),
    clientSecret: requireEnv("MICROSOFT_CLIENT_SECRET"),
    redirectUri: requireEnv("MICROSOFT_REDIRECT_URI"),
    tenantId: readEnv("MICROSOFT_TENANT_ID") ?? "common",
  };
}
