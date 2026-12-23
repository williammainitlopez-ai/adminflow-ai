import "server-only";

/** Reads a server setting. Blank lines copied from .env.example count as not set. */
export function readEnv(name: string): string | undefined {
  return process.env[name]?.trim() || undefined;
}

/** Reads a server setting that a feature cannot work without. */
export function requireEnv(name: string): string {
  const value = readEnv(name);
  if (!value) {
    throw new Error(`${name} is not set. Add it to .env.local and restart the app.`);
  }
  return value;
}

/** Demo mode is on unless DEMO_MODE is exactly "false". */
export function isDemoMode(): boolean {
  return readEnv("DEMO_MODE")?.toLowerCase() !== "false";
}
