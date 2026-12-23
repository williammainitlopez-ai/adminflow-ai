import "server-only";

import { readEnv, requireEnv } from "@/lib/env";
import type { OAuthConfig } from "@/lib/integrations/types";

/** Read-only access to start with. Sending mail needs its own scope and approval step. */
export const GOOGLE_SCOPES = [
  "openid",
  "email",
  "profile",
  "https://www.googleapis.com/auth/gmail.readonly",
  "https://www.googleapis.com/auth/calendar.readonly",
];

export function hasGoogleSettings(): boolean {
  return Boolean(
    readEnv("GOOGLE_CLIENT_ID") &&
      readEnv("GOOGLE_CLIENT_SECRET") &&
      readEnv("GOOGLE_REDIRECT_URI"),
  );
}

export function getGoogleConfig(): OAuthConfig {
  return {
    clientId: requireEnv("GOOGLE_CLIENT_ID"),
    clientSecret: requireEnv("GOOGLE_CLIENT_SECRET"),
    redirectUri: requireEnv("GOOGLE_REDIRECT_URI"),
  };
}
