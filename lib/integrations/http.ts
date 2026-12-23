import "server-only";

export class IntegrationError extends Error {
  constructor(
    readonly service: string,
    readonly status: number,
  ) {
    super(`${service} returned status ${status}`);
    this.name = "IntegrationError";
  }
}

/** Sends a signed GET request to a provider and returns its JSON. Never logs the token. */
export async function getJson<T>(service: string, url: URL, accessToken: string): Promise<T> {
  const response = await fetch(url, {
    headers: { Authorization: `Bearer ${accessToken}`, Accept: "application/json" },
    cache: "no-store",
    signal: AbortSignal.timeout(15_000),
  });
  if (!response.ok) throw new IntegrationError(service, response.status);
  return (await response.json()) as T;
}
