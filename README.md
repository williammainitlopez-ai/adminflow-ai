# AdminFlow AI

**Live demo:** <https://williammainitlopez-ai.github.io/adminflow-ai/> (made-up data)

An assistant for administrative teams: email, calendar, tasks, departments, documents and
reports in one place, with help from Claude.

![The dashboard in light theme](docs/images/dashboard-light.png)

![The dashboard in dark theme](docs/images/dashboard-dark.png)

**Where it stands:** this is the foundation. The dashboard works with made-up sample data
(demo mode). The other pages say what is planned for them. Sign-in, live data and connections to
Outlook, Gmail and Claude are not built yet. See the [roadmap](docs/roadmap.md).

## Run it on your computer

You don't need any accounts or keys.

1. Install [Node.js](https://nodejs.org) (the LTS version, 20.9 or newer).
2. On this repository's GitHub page, choose **Code**, then **Download ZIP**, and unzip it.
   If you use Git, clone the repository instead.
3. Open a terminal in the project folder.
4. Install the packages. You only need to do this once:

   ```bash
   npm install
   ```

5. Start the app:

   ```bash
   npm run dev
   ```

6. Open <http://localhost:3000> in your browser.

To stop the app, press `Ctrl+C` in the terminal.

## Add keys (optional)

Keys will be needed as each service is built. When you have some:

1. Copy `.env.example` and name the copy `.env.local`.
2. Fill in the values in `.env.local`.
3. Restart the app. **Settings** shows which services have their keys.

`.env.local` stays on your computer because `.gitignore` keeps it out of GitHub. Never put a real
key in `.env.example`, in the code, or in a message. If a key ever reaches GitHub, replace it with
a new one straight away. [Services](docs/services.md) says where each key comes from.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Runs the app while you work on it |
| `npm run check` | Looks for code, TypeScript and build errors |
| `npm run build` | Builds the version you would publish |
| `npm start` | Runs the built version |

## Built with

Next.js, React, TypeScript, Tailwind CSS, shadcn/ui, Supabase (PostgreSQL) and the Anthropic
Claude API, with a structure ready for Microsoft Graph and Google Workspace.

## Learn more

- [Architecture](docs/architecture.md): how the project is organized
- [Services](docs/services.md): setting up Supabase, Claude, Microsoft and Google
- [Roadmap](docs/roadmap.md): what comes next
