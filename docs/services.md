# Services

None of these are needed for demo mode. The code for each has been checked for type errors but has
not been run against the live service yet.

Put the values in `.env.local`, then restart the app.

## Supabase (database and sign-in)

1. Create a project at [supabase.com](https://supabase.com).
2. In the project settings, find the API keys page. Copy the project URL into
   `NEXT_PUBLIC_SUPABASE_URL` and the **publishable** key into
   `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`. Do not copy the secret key.
3. Create the tables. Open the SQL editor, paste in the contents of
   `supabase/migrations/20261223000000_initial_schema.sql`, and run it once on a new, empty project.

If you use the Supabase command line instead, run `npx supabase init`, `npx supabase link` and
`npx supabase db push`. Pick one of the two methods, because the command line doesn't know about
SQL that was pasted in.

## Claude (summaries and drafts)

Create an API key at [platform.claude.com](https://platform.claude.com) and copy it into
`ANTHROPIC_API_KEY`. Requests are billed to that account. The default model is Claude Opus 5.6,
which requires 30-day data retention. `ANTHROPIC_MODEL` picks another one. No page calls Claude yet.

## Microsoft 365 (Outlook email and calendar)

Register an app in the [Microsoft Entra admin center](https://entra.microsoft.com), then copy its
client ID and a client secret into the `MICROSOFT_` settings. Planned permissions are read-only:
`User.Read`, `Mail.Read` and `Calendars.Read`.

## Google Workspace (Gmail and Google Calendar)

Create an OAuth client in the [Google Cloud console](https://console.cloud.google.com), then copy
its client ID and secret into the `GOOGLE_` settings. Planned permissions are read-only access to
Gmail and Google Calendar. Google may need to review the app before people outside your own
organization can use Gmail access.

The Microsoft and Google redirect addresses in `.env.example` point to pages that will be built
with those integrations.
