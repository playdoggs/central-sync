// Dashboard view.
//
// Three sections, all driven by data/dashboard.json:
//   • metrics  — big-number cards with optional trend line
//   • statuses — coloured-dot rows ("ok" / "warn" / "down")
//   • widgets  — free-form titled cards with body text and bullet lists
// Any section is optional; leave it out of the JSON to hide it.

import { esc, fetchJson } from '../../js/util.js';

export async function renderDashboard(view) {
  const data = await fetchJson('data/dashboard.json', { metrics: [], statuses: [], widgets: [] });

  view.innerHTML = `
    <div class="page-header">
      <div>
        <div class="page-title">Dashboard</div>
        <div class="page-sub">// ${esc(data.title || 'system overview')}</div>
      </div>
    </div>

    ${renderMetrics(data.metrics)}
    ${renderStatuses(data.statuses)}
    ${renderWidgets(data.widgets)}
  `;
}

function renderMetrics(metrics) {
  if (!metrics?.length) return '';
  return `
    <div class="section-label">// metrics</div>
    <div class="cards">
      ${metrics.map(m => `
        <div class="card metric">
          <div class="metric-label">${esc(m.label)}</div>
          <div class="metric-value">${esc(m.value)}</div>
          ${m.trend ? `<div class="metric-trend ${esc(m.trendDir || '')}">${esc(m.trend)}</div>` : ''}
        </div>
      `).join('')}
    </div>
  `;
}

function renderStatuses(statuses) {
  if (!statuses?.length) return '';
  return `
    <div class="section-label">// status</div>
    <div class="card">
      ${statuses.map(s => `
        <div class="status-row">
          <div class="status-name"><span class="status-dot ${esc(s.state || 'ok')}"></span>${esc(s.name)}</div>
          <div class="status-detail">${esc(s.detail || '')}</div>
        </div>
      `).join('')}
    </div>
  `;
}

function renderWidgets(widgets) {
  if (!widgets?.length) return '';
  return `
    <div class="section-label">// widgets</div>
    <div class="cards">
      ${widgets.map(w => `
        <div class="card">
          <h2>${esc(w.title)}</h2>
          ${w.body ? `<p class="muted" style="font-size: 14px; margin: 0 0 6px;">${esc(w.body)}</p>` : ''}
          ${w.items?.length
            ? `<ul class="widget-list">${w.items.map(i => `<li>${esc(i)}</li>`).join('')}</ul>`
            : ''}
        </div>
      `).join('')}
    </div>
  `;
}
