# Git Workflow

Central Sync is sync-by-commit. Every change is a Git change.

## Daily edits

```bash
# add a note
$ vim notes/$(date +%Y-%m-%d).md
$ vim notes/index.json    # add { "slug": "...", "title": "..." }

# add or close a task
$ vim data/tasks.json

# commit & push
$ git add -A
$ git commit -m "notes: add <topic>"
$ git push
```

GitHub Pages typically rebuilds within ~30 seconds. Refresh your phone and you're synced.

## On the phone

The fastest path is the GitHub mobile app or a small editor like Working Copy. Edit, commit, push — same flow.

If you can't commit on the spot, use **Quick Capture**. It saves locally to the browser. Later, hit *Export* and paste into a markdown note.

## Cache & freshness

The service worker uses *network-first* for `/data/*` and `/notes/*`, so updates show on next refresh. The static shell (HTML, CSS, JS) is cache-first, so the app boots offline.

To force-reload everything, do a hard refresh (desktop: `Ctrl+Shift+R`; iOS: long-press reload → *Request Website*).

## Versioning the app

When you ship breaking changes to the shell, bump the cache version in [service-worker.js](service-worker.js):

```js
const CACHE = 'central-sync-v2';
```

The old cache is purged on activate.
