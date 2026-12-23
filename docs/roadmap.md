# Roadmap

One module at a time, each finished before the next begins.

| Phase | What it adds | What it needs |
| --- | --- | --- |
| **1. Foundation** (this version) | App shell, themes, sample dashboard, database structure | Nothing |
| **2. Sign-in and live tasks** (next) | Accounts, protected pages, creating an organization, departments, tasks saved in the database | A Supabase project |
| **3. First email and calendar connection** | Read-only Outlook or Gmail, encrypted token storage | A Microsoft or Google app registration |
| **4. Assistant** | Summaries and draft replies that a person approves | A Claude API key |
| **5. Documents, reports and automation** | File tracking, weekly reports, rules, notifications | Decided closer to the time |

Phase 2 comes first because everything after it depends on knowing who is signed in and which
organization they belong to.
