// Central Sync service worker.
//
// Two simple rules:
//   • Shell files (HTML, CSS, JS) are served from cache first — instant boot,
//     works offline.
//   • Content files (anything in /data/ or /notes/) is fetched over the network
//     first so a fresh git push shows up on next refresh, with cache as fallback.
//
// Bump CACHE below whenever you change the shell file list.

const CACHE = 'central-sync-v2';

const SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './css/style.css',
  './js/app.js',
  './js/home.js',
  './js/util.js',
  './apps/notes/notes.js',
  './apps/tasks/tasks.js',
  './apps/dashboard/dashboard.js',
  './apps/links/links.js',
  './apps/capture/capture.js',
  './apps/apps/apps.js',
  './assets/icon.svg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE)
      .then(c => c.addAll(SHELL))
      .then(() => self.skipWaiting())
      .catch(() => {})
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);

  // Only handle same-origin (CDN imports flow through normally).
  if (url.origin !== self.location.origin) return;

  const isContent = url.pathname.includes('/data/') || url.pathname.includes('/notes/');

  if (isContent) {
    // Network-first so commits to the repo show up promptly.
    event.respondWith(
      fetch(req)
        .then(res => {
          const clone = res.clone();
          caches.open(CACHE).then(c => c.put(req, clone)).catch(() => {});
          return res;
        })
        .catch(() => caches.match(req))
    );
    return;
  }

  // Cache-first for the shell.
  event.respondWith(
    caches.match(req).then(cached => {
      if (cached) return cached;
      return fetch(req).then(res => {
        if (res.ok) {
          const clone = res.clone();
          caches.open(CACHE).then(c => c.put(req, clone)).catch(() => {});
        }
        return res;
      });
    })
  );
});
