import type { CalendarEvent, EmailSummary } from "@/types";

export type IntegrationProvider = "microsoft" | "google";

export interface OAuthConfig {
  clientId: string;
  clientSecret: string;
  redirectUri: string;
}

/**
 * What the app needs from any email and calendar service. Outlook and Gmail will
 * each get an adapter with this shape, so pages never depend on one provider.
 */
export interface WorkspaceAdapter {
  provider: IntegrationProvider;
  listEmails(accessToken: string, limit: number): Promise<EmailSummary[]>;
  listEvents(accessToken: string, day: Date): Promise<CalendarEvent[]>;
}
