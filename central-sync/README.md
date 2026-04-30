# Central Sync

A mobile-first, browser-based personal control plane. Static. Git-backed. One URL.

> Designed to drop into a GitHub Pages repo and grow over time.

## Features

- **Notes** — markdown viewer for files in [notes/](notes/)
- **Tasks** — JSON-backed task panel ([data/tasks.json](data/tasks.json))
- **Dashboard** — metrics, statuses, widgets ([data/dashboard.json](data/dashboard.json))
- **Links** — quick-launch shortcuts ([data/links.json](data/links.json))
- **Quick Capture** — local-only scratchpad (browser storage)
- **PWA installable** — add to home screen on iOS / Android
- **Offline shell** — service worker caches the app for fast boot
- **Zero build step** — vanilla JS, ES modules, one CDN dep (`marked`)

## Run locally

The app uses ES modules and `fetch`, so open it from a server (not `file://`):

```bash
# python
python3 -m http.server 8000

# or node
npx serve .
```

Then open `http://localhost:8000` and you're in.

## Deploy to GitHub Pages

1. Push this directory to a GitHub repo (e.g. `central-sync`).
2. Repo → Settings → Pages → Source: `Deploy from a branch`, branch: `main`, folder: `/ (root)`.
3. Visit `https://<user>.github.io/central-sync/`.
4. On your phone: open in Safari/Chrome → *Share → Add to Home Screen*.

The included `.nojekyll` file disables Jekyll processing so paths starting with `_` (none today, but future-proof) aren't ignored.

## Editing content

| What            | Where                                      |
| --------------- | ------------------------------------------ |
| Add a note      | drop `<slug>.md` into [notes/](notes/), then add it to [notes/index.json](notes/index.json) |
| Edit tasks      | [data/tasks.json](data/tasks.json)         |
| Edit dashboard  | [data/dashboard.json](data/dashboard.json) |
| Edit links      | [data/links.json](data/links.json)         |
| Captures        | live in `localStorage`; export to JSON from the UI |

> The `notes/index.json` step is required because GitHub Pages can't list directory contents at runtime.

## Adding a new app

1. Create [apps/](apps/)`<name>/<name>.js` exporting `render<Name>(view, segments)`.
2. Import it in [js/app.js](js/app.js) and add to the `handlers` map.
3. Add a tile on [home](js/home.js) and a tab bar entry in [index.html](index.html).

## File map

```
central-sync/
├── index.html
├── manifest.webmanifest
├── service-worker.js
├── .nojekyll
├── assets/
│   └── icon.svg
├── css/
│   └── style.css
├── js/
│   ├── app.js
│   ├── home.js
│   └── util.js
├── apps/
│   ├── notes/notes.js
│   ├── tasks/tasks.js
│   ├── dashboard/dashboard.js
│   ├── links/links.js
│   └── capture/capture.js
├── data/
│   ├── tasks.json
│   ├── dashboard.json
│   └── links.json
└── notes/
    ├── index.json
    ├── welcome.md
    ├── architecture.md
    └── git-workflow.md
```

## Notes on dependencies

- [marked](https://marked.js.org/) v12.0.2 is loaded from `cdn.jsdelivr.net` as an ES module. Notes won't render until first online load (the service worker will cache it after that).
- Markdown is rendered without sanitization. Since `/notes/` files come from your own repo, this is intentional. Don't paste untrusted markdown.

## Versioning the cache

When you ship breaking changes to the shell, bump `CACHE` in [service-worker.js](service-worker.js) so old clients pick up the new version on next visit.
