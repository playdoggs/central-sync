// Central Sync — entry point and router.
//
// This file boots the app, watches the URL hash, and delegates rendering
// to whichever "app" module owns the current route. Everything is plain
// ES modules, no framework. Adding a new screen = drop a render function
// into apps/<name>/<name>.js, import it, add it to the `handlers` map.

import { renderHome }      from './home.js';
import { renderNotes }     from '../apps/notes/notes.js';
import { renderTasks }     from '../apps/tasks/tasks.js';
import { renderDashboard } from '../apps/dashboard/dashboard.js';
import { renderLinks }     from '../apps/links/links.js';
import { renderCapture }   from '../apps/capture/capture.js';
import { renderApps }      from '../apps/apps/apps.js';

const view = document.getElementById('view');

// One entry per top-level URL segment. The handler gets the rest of the
// path, so #/notes/welcome lands here as renderNotes(view, ['welcome']).
const handlers = {
  '':          (segs) => renderHome(view, segs),
  'notes':     (segs) => renderNotes(view, segs),
  'tasks':     (segs) => renderTasks(view, segs),
  'dashboard': (segs) => renderDashboard(view, segs),
  'links':     (segs) => renderLinks(view, segs),
  'capture':   (segs) => renderCapture(view, segs),
  'apps':      (segs) => renderApps(view, segs),
};

// Highlight the matching nav link / tab so the user can see where they are.
function setActiveNav(top) {
  const key = top || 'home';
  document.querySelectorAll('[data-route]').forEach(el => {
    el.classList.toggle('active', el.dataset.route === key);
  });
}

// Tiny placeholder shown while a view is fetching its data.
function loadingShell() {
  view.innerHTML = `<div class="loading"><span class="spinner"></span><span>loading…</span></div>`;
}

// Main router. Reads location.hash, picks a handler, runs it.
async function route() {
  const hash = location.hash.replace(/^#/, '') || '/';
  const segments = hash.split('/').filter(Boolean);
  const top = segments[0] || '';

  setActiveNav(top);
  const handler = handlers[top] || handlers[''];
  loadingShell();

  try {
    await handler(segments.slice(1));
    // Always reset scroll on a route change — feels like a real page nav.
    window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
  } catch (err) {
    console.error('[central-sync] route error', err);
    view.innerHTML = `
      <div class="empty">
        <strong>Failed to load.</strong>
        <div class="muted" style="margin-top:6px;font-family:var(--mono);font-size:12px;">${escapeHtml(err.message || String(err))}</div>
      </div>
    `;
  }
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

// Fire on every hash change and once on first load.
window.addEventListener('hashchange', route);
window.addEventListener('DOMContentLoaded', () => {
  if (!location.hash) location.hash = '/';
  route();
});

// Service worker provides the offline shell + makes the app installable.
// It's a progressive enhancement — the site works fine if registration fails.
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('service-worker.js')
      .catch(err => console.warn('[central-sync] SW register failed', err));
  });
}
