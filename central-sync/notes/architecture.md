# Architecture

Central Sync is built from three ideas:

1. **Static-only.** HTML, CSS, vanilla JS, JSON, Markdown.
2. **Git is the database.** All structured content lives in this repo.
3. **The browser is the client.** Phone and desktop share the same URL.

## Layout

```
central-sync/
├── index.html              # app shell
├── manifest.webmanifest    # PWA install manifest
├── service-worker.js       # offline shell + asset cache
├── css/style.css           # all styles
├── js/
│   ├── app.js              # router + boot
│   ├── home.js             # home view
│   └── util.js             # shared helpers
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
    ├── index.json          # required directory listing
    └── *.md
```

## Routing

The app uses **hash routing** so it works on any static host without server rewrites:

- `#/`            home
- `#/notes`       notes index
- `#/notes/<slug>` specific note
- `#/tasks`       tasks panel
- `#/dashboard`   dashboard
- `#/links`       link grid
- `#/capture`     local scratchpad

## Adding a new "app"

1. Create `apps/<name>/<name>.js` exporting `render<Name>(view, segments)`.
2. Import it in [js/app.js](js/app.js) and add to the `handlers` map.
3. Add a tile on the home page and a tab bar entry in `index.html`.

That's it.
