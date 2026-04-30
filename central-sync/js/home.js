// Home view — the launcher screen.
// It's a thin layer that pulls a few JSON files in parallel just to show
// counts, then paints the tile grid + a small system status block.

import { esc, fetchJson } from './util.js';

export async function renderHome(view) {
  // Pull everything we need in parallel — failures fall back to empty arrays
  // so a broken file never breaks the home page.
  const [tasks, notes, links, apps] = await Promise.all([
    fetchJson('data/tasks.json',     []),
    fetchJson('notes/index.json',    []),
    fetchJson('data/links.json',     { groups: [] }),
    fetchJson('data/apps.json',      []),
  ]);

  const openTasks  = tasks.filter(t => t.status !== 'done').length;
  const totalNotes = notes.length;
  const totalLinks = (links.groups || []).reduce((n, g) => n + (g.links?.length || 0), 0);
  const captures   = readCaptures().length;

  view.innerHTML = `
    <div class="page-header">
      <div>
        <div class="page-title">Central Sync</div>
        <div class="page-sub">// ${openTasks} open · ${totalNotes} notes · ${totalLinks} links · ${captures} captures</div>
      </div>
    </div>

    <div class="cards">
      ${tile('notes',     '▤', 'Notes',         `${totalNotes} markdown notes in /notes/`)}
      ${tile('tasks',     '✓', 'Tasks',         `${openTasks} open from tasks.json`)}
      ${tile('dashboard', '▣', 'Dashboard',     'Status, metrics & widgets')}
      ${tile('links',     '↗', 'Links',         `${totalLinks} quick-launch shortcuts`)}
      ${tile('capture',   '+', 'Quick Capture', `${captures} local notes (this device only)`)}
      ${tile('apps',      '◇', 'My Apps',       `${apps.length} apps in this repo`)}
    </div>

    ${apps.length ? `
      <div class="section-label">// my apps</div>
      <div class="cards">
        ${apps.map(appTile).join('')}
      </div>
    ` : ''}

    <div class="section-label">// system</div>
    <div class="card">
      <div class="status-row">
        <div class="status-name"><span class="status-dot ok"></span>Static host</div>
        <div class="status-detail">${esc(location.host || 'local')}</div>
      </div>
      <div class="status-row">
        <div class="status-name"><span class="status-dot ok"></span>Build</div>
        <div class="status-detail">vanilla js · ${'serviceWorker' in navigator ? 'pwa' : 'no-sw'}</div>
      </div>
      <div class="status-row">
        <div class="status-name"><span class="status-dot ok"></span>Sync</div>
        <div class="status-detail">git-backed</div>
      </div>
    </div>
  `;
}

// Internal navigation tile — links to a Central Sync route.
function tile(route, icon, title, desc) {
  return `
    <a class="tile" href="#/${route}">
      <span class="tile-icon">${icon}</span>
      <div class="tile-title">${esc(title)}</div>
      <div class="tile-desc">${esc(desc)}</div>
    </a>
  `;
}

// External app tile — opens a sibling app folder in the same repo.
// `target="_self"` keeps it in the same tab so the user can navigate back.
function appTile(app) {
  return `
    <a class="tile" href="${esc(app.url)}" target="_self">
      <span class="tile-icon">${esc(app.icon || '◇')}</span>
      <div class="tile-title">${esc(app.name)}</div>
      <div class="tile-desc">${esc(app.description || '')}</div>
    </a>
  `;
}

// Read the Quick Capture count without importing capture.js.
// Same key it uses; this only needs to read.
function readCaptures() {
  try { return JSON.parse(localStorage.getItem('central-sync.captures') || '[]'); }
  catch { return []; }
}
