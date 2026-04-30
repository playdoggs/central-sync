// Quick Capture view.
//
// A device-local scratchpad. Every capture lives in this browser's
// localStorage — nothing is synced anywhere. The Export button hands
// you a JSON file you can paste into a real note when you're ready.
//
// The Ctrl/Cmd+Enter shortcut saves without taking your hands off the keyboard.

import { esc, formatDate } from '../../js/util.js';

// One key, one JSON array of { text, t } objects, newest first.
const STORAGE_KEY = 'central-sync.captures';

function load() {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]'); }
  catch { return []; }
}

function save(items) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

export function renderCapture(view) {
  view.innerHTML = `
    <div class="page-header">
      <div>
        <div class="page-title">Quick Capture</div>
        <div class="page-sub">// local scratchpad · stored in this browser only</div>
      </div>
    </div>

    <div class="card">
      <textarea id="capture-input" placeholder="Capture a thought, link, or note…  (Ctrl/Cmd + Enter to save)"></textarea>
      <div class="row" style="margin-top: 10px;">
        <span class="muted mono" id="capture-count" style="font-size: 12px;"></span>
        <span class="spacer"></span>
        <button id="capture-export" type="button">Export</button>
        <button id="capture-clear" type="button">Clear all</button>
        <button class="primary" id="capture-save" type="button">Save</button>
      </div>
    </div>

    <div class="capture-list" id="capture-list"></div>
  `;

  const input = document.getElementById('capture-input');
  const list = document.getElementById('capture-list');
  const count = document.getElementById('capture-count');

  function paint() {
    const items = load();
    count.textContent = `${items.length} capture${items.length === 1 ? '' : 's'}`;

    if (items.length === 0) {
      list.innerHTML = `<div class="empty">No captures yet. Type above and hit save.</div>`;
      return;
    }

    list.innerHTML = items.map((it, i) => `
      <div class="capture-item">
        <div style="flex: 1; min-width: 0;">
          <div class="capture-text">${esc(it.text)}</div>
          <div class="capture-meta">${esc(formatDate(it.t))}</div>
        </div>
        <button class="capture-delete" data-i="${i}" type="button" aria-label="Delete capture">×</button>
      </div>
    `).join('');

    list.querySelectorAll('[data-i]').forEach(b => {
      b.addEventListener('click', () => {
        const items = load();
        items.splice(parseInt(b.dataset.i, 10), 1);
        save(items);
        paint();
      });
    });
  }

  function doSave() {
    const text = input.value.trim();
    if (!text) return;
    const items = load();
    items.unshift({ text, t: Date.now() });
    save(items);
    input.value = '';
    paint();
    input.focus();
  }

  function doExport() {
    const items = load();
    if (!items.length) return;
    const blob = new Blob([JSON.stringify(items, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `central-sync-captures-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  document.getElementById('capture-save').addEventListener('click', doSave);
  document.getElementById('capture-export').addEventListener('click', doExport);
  document.getElementById('capture-clear').addEventListener('click', () => {
    if (load().length === 0) return;
    if (confirm('Delete all captures? This cannot be undone.')) {
      save([]);
      paint();
    }
  });

  input.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      doSave();
    }
  });

  paint();
}
