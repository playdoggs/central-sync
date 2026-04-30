# Welcome to Central Sync

This is your **personal operations portal** — a single, lightweight, mobile-first dashboard for the things you reach for daily.

## What's inside

- **Notes** — markdown files you commit to `/notes/`
- **Tasks** — a JSON-backed task list at `data/tasks.json`
- **Dashboard** — status, metrics & widgets at `data/dashboard.json`
- **Links** — quick-launch shortcuts at `data/links.json`
- **Quick Capture** — a local scratchpad stored in your browser

## How sync works

There is no backend. There is no database. Everything is a static file in this repository, and your phone or desktop pulls the same files over HTTPS.

> If you want to add a note, commit a markdown file. If you want to add a task, edit JSON. That's the whole loop.

## Tips

- Add this page to your phone's home screen for an instant launcher.
- Use **Quick Capture** when you don't have time to commit — export later.
- Treat `data/*.json` like a personal config you tune over time.

Welcome aboard.
