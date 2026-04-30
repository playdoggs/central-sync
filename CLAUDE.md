# GitPages — personal static-host repo

This folder is a single GitHub Pages site that hosts **Central Sync** at the root and **four standalone HTML apps** alongside it. Each app is a self-contained folder; Central Sync is the launcher / dashboard that points at all of them.

## Layout

```
GitPages/
├── central-sync/              ← the launcher (default landing page)
├── cve-intel/                 ← single-file HTML app
├── defender-adx-dashboard/    ← single-file HTML app
├── iec62443-mapper/           ← multi-file static PWA
└── ot-mapper/                 ← built React app (source under _src/)
```

When deployed, Central Sync lives at `/central-sync/` and each app at `/<app-name>/`. The "My Apps" tile in Central Sync points at relative paths (`../<app>/`), so the same URLs work locally and on Pages.

## Per-project notes

Each subfolder has its own `CLAUDE.md` describing what the app is, how it's structured, where data lives, and how to validate it works. Read those before editing.

| Folder | Type | Notes file |
|---|---|---|
| central-sync | vanilla JS + JSON + Markdown | [central-sync/CLAUDE.md](central-sync/CLAUDE.md) |
| cve-intel | single self-contained HTML | [cve-intel/CLAUDE.md](cve-intel/CLAUDE.md) |
| defender-adx-dashboard | single self-contained HTML | [defender-adx-dashboard/CLAUDE.md](defender-adx-dashboard/CLAUDE.md) |
| iec62443-mapper | static PWA (HTML + JS + manifest + SW) | [iec62443-mapper/CLAUDE.md](iec62443-mapper/CLAUDE.md) |
| ot-mapper | CRA build output (source in `_src/`) | [ot-mapper/CLAUDE.md](ot-mapper/CLAUDE.md) |

## Conventions

- **Folder names**: kebab-case, lowercase. No spaces (they become ugly `%20` URLs).
- **Entry file**: every app's entry is `index.html` so URLs land at `/<app>/` cleanly.
- **No build step at the root.** Anything you commit here ships verbatim. The one exception is `ot-mapper/`, where the deployable HTML is the *output* of a CRA build done from `ot-mapper/_src/`.
- **`.nojekyll`** sits at the repo root so Pages serves the files as-is (without Jekyll trying to interpret them).
- **No backend, no database.** Edit JSON / Markdown, commit, refresh.

## Running locally

From this folder:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000/central-sync/` to start at the launcher, or `http://localhost:8000/<app-name>/` to jump straight into one app.

## Deploying to GitHub Pages

1. Push this folder as the root of a GitHub repo.
2. Repo → Settings → Pages → Source: `Deploy from a branch`, branch `main`, folder `/ (root)`.
3. The first visit you should make is `https://<user>.github.io/<repo>/central-sync/`.

(If you prefer the launcher to be the bare repo URL, drop a redirect `index.html` at the repo root that does `<meta http-equiv="refresh" content="0; url=central-sync/" />`.)

## Adding a new HTML app

1. Drop a folder `gitpages/<new-app>/` containing at minimum an `index.html`.
2. Add an entry to [central-sync/data/apps.json](central-sync/data/apps.json):
   ```json
   { "slug": "new-app", "name": "New App", "icon": "◇",
     "description": "What it does.", "url": "../new-app/", "tags": [] }
   ```
3. Write a `CLAUDE.md` in the new folder so future-you (and I) know what it is.

That's the whole onboarding ritual.
