# iec62443-mapper

Field-ops guide for the IEC 62443 industrial cybersecurity standard. Walk through each Foundational Requirement (FR1–FR7), tick off checklist items, take notes, and have it all persist locally. Installable as a PWA and works fully offline.

## File map

```
iec62443-mapper/
├── index.html           ← UI shell + view logic (renamed from iec62443-app.html)
├── fr-data.js           ← FR1-FR7 content (titles, sections, checklists)
├── manifest.json        ← PWA manifest
├── service-worker.js    ← offline cache (cache name: iec62443-cache-v2)
├── app-icon.svg         ← app icon
└── CLAUDE.md            ← this file
```

## How it works

- **Content lives in `fr-data.js`** — a single `FRsDetailed` array exported on `window`. Each FR has `id`, `title`, `shortDesc`, `sections`, and a `checklist`. To add or edit FR content, edit this file.
- **State lives in `localStorage`** under three keys:
  - `fr62443` — checklist tick state (JSON object keyed by checklist item id)
  - `notes62443` — free-text notes
  - `theme62443` — `'dark'` or `'light'` preference
- **No backend.** Everything runs in the browser; no fetch calls outside the SW.

## Service worker

[service-worker.js](service-worker.js) caches the shell on install:

```
'./', './index.html', './manifest.json', './app-icon.svg', './fr-data.js'
```

Cache name is `iec62443-cache-v2`. **Bump that when you change cached files** — old clients keep the old version until the cache name changes.

> The shell was previously named `iec62443-app.html`; it's now `index.html` so the URL `/iec62443-mapper/` lands directly on the app. Cache was bumped from v1 to v2 alongside that rename.

## Validation checklist

- [ ] Open `iec62443-mapper/` — page loads without console errors.
- [ ] All FRs (FR1–FR7) appear in the navigation.
- [ ] Tick a checklist item, refresh — still ticked (localStorage works).
- [ ] Type a note, refresh — still there.
- [ ] Toggle theme — preference persists.
- [ ] DevTools → Application → Service Workers → activated, no errors.
- [ ] Go offline (DevTools → Network → Offline), refresh — still works.
- [ ] Mobile viewport — readable, tap targets ≥ 44px.
- [ ] DevTools → Application → Manifest — installable.

## Common gotchas

- **Edited `fr-data.js`, change isn't showing.** The service worker is serving the cached version. Bump `CACHE_NAME` in [service-worker.js](service-worker.js) and reload twice (first reload activates the new SW, second reload uses it).
- **Checklist state lost.** localStorage is per-origin. Switching domains (`localhost` ↔ Pages URL) means a different store. There's no cloud sync here by design.

## Adding to Central Sync

Already wired — see [../central-sync/data/apps.json](../central-sync/data/apps.json). The "My Apps" tile points at `../iec62443-mapper/`.
