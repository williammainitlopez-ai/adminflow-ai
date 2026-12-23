# Architecture

## Folders

| Folder | What it holds |
| --- | --- |
| `app/` | Pages. Everything inside `app/(workspace)/` shares the sidebar and header |
| `components/ui/` | shadcn/ui building blocks such as buttons, cards and menus |
| `components/layout/` | Sidebar, header, theme switch, demo mode marker |
| `components/dashboard/`, `email/`, `calendar/`, `tasks/`, `departments/`, `documents/`, `reports/`, `ai/` | Pieces for each module. The dashboard already uses one from each |
| `lib/data/` | The only place pages get data from |
| `lib/demo/` | Sample data for demo mode |
| `lib/supabase/` | Supabase clients for the browser and the server, and session refresh |
| `lib/integrations/` | Microsoft Graph and Google Workspace settings and read helpers |
| `lib/ai/` | The Claude client and shared instructions |
| `lib/automation/`, `lib/notifications/` | Type definitions only, for later phases |
| `types/` | Shapes shared by sample data, live data and the interface |
| `hooks/` | Shared React hooks |
| `supabase/migrations/` | Database structure, applied in order |

## How data reaches a page

```
Page  ->  lib/data  ->  sample data (now)
                    ->  Supabase (next phase)
```

Pages never import sample data directly, so moving to live data changes `lib/data` and leaves the
pages alone. `DEMO_MODE` picks the source. While it is on, the header always shows the demo mode
marker. It is read when the app is built, so rebuild after changing it on a published copy.

## The public demo

`.github/workflows/demo-site.yml` publishes a files-only copy to GitHub Pages each time `main`
changes. It sets `STATIC_DEMO=true`, always uses sample data, and is given no keys. GitHub Pages
can't run a server, so sign-in, live data, `proxy.ts` and the response headers in `next.config.ts`
don't work there. The full app will need a host that runs Node.js.

Anyone can open the demo, so never add real data to `lib/demo/`.

## Keeping keys safe

- Files that use secret keys start with `import "server-only"`. The build fails if browser code
  tries to use one.
- Only names starting with `NEXT_PUBLIC_` reach the browser. The two Supabase ones are designed
  for that. Never give a secret that prefix.
- Settings reports whether a key is present, never the key.

## Database

The first migration creates profiles, organizations, members, departments, tasks and connected
accounts.

- **Row level security** is on for every table. People see only the organizations they belong to,
  and signed-out visitors see nothing.
- **Links stay inside one organization.** A task can't point at another organization's department
  or member.
- **Access tokens have no column.** They must go into encrypted, server-only storage.
- **Members can't be changed from the browser yet.** That arrives with invitations.

Never edit a migration that has been applied. Add a new file instead.

## Adding shadcn/ui components

The components follow shadcn/ui conventions and `components.json` is set up, so
`npx shadcn@latest add <name>` adds more.
