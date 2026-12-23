import "server-only";

import { getJson } from "@/lib/integrations/http";

/** Reads from Microsoft Graph, for example graphGet<Me>("me", token). */
export function graphGet<T>(path: string, accessToken: string): Promise<T> {
  const url = new URL(`https://graph.microsoft.com/v1.0/${path.replace(/^\/+/, "")}`);
  return getJson<T>("Microsoft Graph", url, accessToken);
}
