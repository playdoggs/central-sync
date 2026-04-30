# central-sync — launcher / dashboard

The home page for the whole `GitPages/` repo. Built from plain HTML, CSS, and vanilla JS modules — no framework, no build step.

## What it does

- Acts as a **launcher** for the sibling apps (cve-intel, defender-adx-dashboard, iec62443-mapper, ot-mapper). Tiles read from [data/apps.json](data/apps.json).
- Renders **Markdown notes** out of [notes/](notes/) — list maintained in [notes/index.json](notes/index.json) because GitHub Pages can't read a directory at runtime.
- Shows a **read-only task list** from [data/tasks.json](data/tasks.json), filterable by open/done/all.
- Shows a **dashboard** of metrics, statuses, and free-form widgets from [data/dashboard.json](data/dashboard.json).
- Shows a **link grid** of bookmarks grouped by category from [data/links.json](data/links.json).
- Provides a **Quick Capture** scratchpad backed by `localStorage` (this device only), with JSON export.
- Installable as a PWA via [manifest.webmanifest](manifest.webmanifest) and [service-worker.js](service-worker.js).

## File map

```
central-sync/
├── index.html              ← shell: topbar, view container, mobile tab bar
├── manifest.webmanifest    ← PWA install metadata
├── service-worker.js       ← offline shell + cache strategy
├── .nojekyll               ← tell Pages not to run Jekyll
├── assets/icon.svg         ← app icon
├── css/style.css           ← all styles, in topic-labelled sections
├── js/
│   ├── app.js              ← entry, hash router, SW register
│   ├── home.js             ← launcher / home view
│   └── util.js             ← esc / fetchJson / formatDate / host
├── apps/
│   ├── notes/notes.js
│   ├── tasks/tasks.js
│   ├── dashboard/dashboard.js
│   ├── links/links.js
│   ├── capture/capture.js
│   └── apps/apps.js        ← lists sibling apps from data/apps.json
├── data/
│   ├── apps.json           ← sibling apps (launcher targets)
│   ├── tasks.json
│   ├── dashboard.json
│   └── links.json
└── notes/
    ├── index.json          ← required note listing
    └── *.md
```

## Architecture in one paragraph

`index.html` loads `js/app.js` as an ES module. `app.js` owns a hash router: it watches `location.hash`, splits the path, and calls one of the `render*` functions in `js/home.js` or `apps/<name>/<name>.js`. Each render function is given the `<main>` element to write into, plus the remaining path segments (e.g. `['welcome']` for `#/notes/welcome`). All view state is rebuilt on each route change — there is no shared store.

## Validation checklist

Before declaring a change shipped, walk these:

- [ ] `python3 -m http.server` from `GitPages/`, open `/central-sync/`, every tile clicks through to a working view.
- [ ] `#/notes/welcome` renders Markdown headings, code blocks, and lists correctly.
- [ ] `#/tasks` filter buttons (Open / Done / All) work.
- [ ] `#/dashboard` shows metrics, statuses, and widgets without console errors.
- [ ] `#/links` opens external links in a new tab, internal app tiles in same tab.
- [ ] `#/capture` saves, persists across reload, deletes, and exports.
- [ ] `#/apps` lists all four sibling apps and they all open.
- [ ] DevTools → Application → Manifest shows the PWA as installable.
- [ ] DevTools → Application → Service Workers shows the SW activated, no errors in Console on second load.
- [ ] Mobile viewport (iPhone SE width) — bottom tab bar visible, tap targets readable.

## Adding a new internal screen

1. Make `apps/<name>/<name>.js` exporting `render<Name>(view, segments)`.
2. Import it in [js/app.js](js/app.js) and add to the `handlers` map.
3. (Optional) Add a tile in [js/home.js](js/home.js) and a tab in [index.html](index.html).
4. Add the new file to the `SHELL` array in [service-worker.js](service-worker.js) and bump `CACHE` to `central-sync-v<n+1>`.

## Adding a new sibling app

Just edit [data/apps.json](data/apps.json). The launcher picks it up automatically.

## Common gotchas

- **New note isn't showing.** You added the `.md` but forgot to add it to [notes/index.json](notes/index.json). Add a `{ slug, title }` entry.
- **Stale assets after a deploy.** The service worker caches the shell — bump `CACHE` in [service-worker.js](service-worker.js) when you change shell files, otherwise old clients keep the old version.
- **Markdown isn't rendering offline.** First visit needs a network so `marked` can be fetched from the CDN; after that the SW caches it.
- **JSON edit broke the home page.** `fetchJson` falls back to a default if the file 404s, but a syntactically broken JSON throws. Validate with `python3 -c "import json; json.load(open('data/<file>.json'))"`.

## Dependencies

- [marked](https://marked.js.org/) v12.0.2 from `cdn.jsdelivr.net` for Markdown rendering. Pinned. Cached by the SW after first load.
- Nothing else.
