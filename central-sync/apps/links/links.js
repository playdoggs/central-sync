// Links view.
//
// A grid of bookmark cards grouped by category. Source of truth is
// data/links.json — { groups: [{ name, links: [{ name, url }] }] }.
// External links open in a new tab so Central Sync stays put.

import { esc, host, fetchJson } from '../../js/util.js';

export async function renderLinks(view) {
  const data = await fetchJson('data/links.json', { groups: [] });
  const groups = data.groups || [];
  const total = groups.reduce((n, g) => n + (g.links?.length || 0), 0);

  view.innerHTML = `
    <div class="page-header">
      <div>
        <div class="page-title">Links</div>
        <div class="page-sub">// ${total} link${total === 1 ? '' : 's'} in ${groups.length} group${groups.length === 1 ? '' : 's'}</div>
      </div>
    </div>

    ${groups.length === 0
      ? `<div class="empty">No links yet. Edit <code>data/links.json</code>.</div>`
      : groups.map(g => `
        <div class="link-group">
          <div class="link-group-title">${esc(g.name)}</div>
          <div class="link-grid">
            ${(g.links || []).map(l => `
              <a class="link" href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">
                <span class="link-name">${esc(l.name)}</span>
                <span class="link-host">${esc(host(l.url))}</span>
              </a>
            `).join('')}
          </div>
        </div>
      `).join('')}
  `;
}
