# defender-adx-dashboard

Single-file HTML reference dashboard for Microsoft Defender + Azure Data Explorer (ADX) KQL queries. Browse a curated catalogue of detection queries, copy them to clipboard, see what each one is for.

## File map

```
defender-adx-dashboard/
└── index.html        ← everything (HTML + CSS + JS in one file, ~670 lines)
```

No external dependencies. Fully self-contained. Works offline as soon as it's loaded once.

## How it works

The KQL query catalogue is defined inline in the JavaScript at the bottom of `index.html`. Categories, query bodies, and descriptions are all hard-coded — to add or edit a query, edit the array directly.

There are no fetch calls, no localStorage usage, no API integrations. It is purely a static reference card.

## Validation checklist

- [ ] Open `defender-adx-dashboard/` from a static server. Page renders without console errors.
- [ ] Category filters work (clicking a category narrows the visible queries).
- [ ] "Copy" buttons copy query text to the clipboard.
- [ ] Search box filters by name/description in real time.
- [ ] Mobile viewport — query cards stack and remain readable.

## When to update

Edit `index.html` directly. The query catalogue is a JS array literal — find it near the bottom of the file, add an object with `name`, `category`, `description`, `query` fields, save.

## Adding to Central Sync

Already wired — see [../central-sync/data/apps.json](../central-sync/data/apps.json). The "My Apps" tile points at `../defender-adx-dashboard/`.
