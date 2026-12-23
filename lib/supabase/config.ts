/**
 * Supabase's address and publishable key. Both are designed to be visible in the
 * browser: the row level security rules in supabase/migrations protect the data.
 * Never put a secret or service role key here.
 */
export interface SupabaseConfig {
  url: string;
  publishableKey: string;
}

/** Returns null when Supabase is not set up, so the app can run without it. */
export function getSupabaseConfig(): SupabaseConfig | null {
  // Next.js only copies these into browser code when the full name is written out.
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim();
  return url && publishableKey ? { url, publishableKey } : null;
}

export function requireSupabaseConfig(): SupabaseConfig {
  const config = getSupabaseConfig();
  if (!config) {
    throw new Error(
      "Supabase is not set up. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY to .env.local.",
    );
  }
  return config;
}
