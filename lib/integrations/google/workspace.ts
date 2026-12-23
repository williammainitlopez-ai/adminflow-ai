import "server-only";

import { getJson } from "@/lib/integrations/http";

const BASE_URLS = {
  gmail: "https://gmail.googleapis.com/gmail/v1/",
  calendar: "https://www.googleapis.com/calendar/v3/",
} as const;

/** Reads from Google Workspace, for example googleGet<Profile>("gmail", "users/me/profile", token). */
export function googleGet<T>(
  api: keyof typeof BASE_URLS,
  path: string,
  accessToken: string,
): Promise<T> {
  const url = new URL(`${BASE_URLS[api]}${path.replace(/^\/+/, "")}`);
  return getJson<T>("Google Workspace", url, accessToken);
}
