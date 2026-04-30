// "My Apps" view — a directory of the sibling HTML apps in the same repo.
// Pulls metadata from data/apps.json so adding a new app is a one-line edit.

import { esc, fetchJson } from '../../js/util.js';

export async function renderApps(view) {
  const apps = await fetchJson('data/apps.json', []);

  view.innerHTML = `
    <div class="page-header">
      <div>
        <div class="page-title">My Apps</div>
        <div class="page-sub">// ${apps.length} app${apps.length === 1 ? '' : 's'} hosted alongside Central Sync</div>
      </div>
    </div>

    ${apps.length === 0
      ? `<div class="empty">No apps yet. Add entries to <code>data/apps.json</code>.</div>`
      : `<div class="cards">${apps.map(card).join('')}</div>`}
  `;
}

function card(app) {
  return `
    <a class="tile" href="${esc(app.url)}" target="_self">
      <span class="tile-icon">${esc(app.icon || '◇')}</span>
      <div class="tile-title">${esc(app.name)}</div>
      <div class="tile-desc">${esc(app.description || '')}</div>
      ${app.tags?.length
        ? `<div class="task-meta" style="margin-top: 6px;">${app.tags.map(t => `<span class="chip">#${esc(t)}</span>`).join('')}</div>`
        : ''}
    </a>
  `;
}
