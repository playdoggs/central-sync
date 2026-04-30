// Tasks view.
//
// Read-only task list backed by data/tasks.json. Filter buttons toggle
// what's visible; nothing is written back from the UI. To check a task
// off, edit the JSON and commit — that's the design.

import { esc, fetchJson } from '../../js/util.js';

// Module-level filter state so it survives re-renders inside this view.
let currentFilter = 'open';

// Three views over the same list.
const filters = {
  all:  () => true,
  open: t => t.status !== 'done',
  done: t => t.status === 'done',
};

export async function renderTasks(view) {
  const tasks = await fetchJson('data/tasks.json', []);

  function counts() {
    return {
      all:  tasks.length,
      open: tasks.filter(filters.open).length,
      done: tasks.filter(filters.done).length,
    };
  }

  function paint() {
    const c = counts();
    const filtered = tasks.filter(filters[currentFilter]);

    view.innerHTML = `
      <div class="page-header">
        <div>
          <div class="page-title">Tasks</div>
          <div class="page-sub">// ${c.open} open · ${c.done} done · ${c.all} total</div>
        </div>
      </div>

      <div class="task-toolbar">
        ${['open', 'done', 'all'].map(f => `
          <button class="filter-btn ${currentFilter === f ? 'active' : ''}" data-filter="${f}">
            ${f.charAt(0).toUpperCase() + f.slice(1)} (${c[f]})
          </button>
        `).join('')}
      </div>

      <div class="task-list">
        ${filtered.length === 0
          ? `<div class="empty">No tasks in this view.</div>`
          : filtered.map(renderTask).join('')}
      </div>
    `;

    view.querySelectorAll('[data-filter]').forEach(b => {
      b.addEventListener('click', () => {
        currentFilter = b.dataset.filter;
        paint();
      });
    });
  }

  paint();
}

function renderTask(t) {
  const done = t.status === 'done';
  return `
    <div class="card task ${done ? 'done' : ''}">
      <div class="task-check" aria-hidden="true"></div>
      <div class="task-body">
        <div class="task-title">${esc(t.title)}</div>
        ${t.notes ? `<div class="task-notes">${esc(t.notes)}</div>` : ''}
        <div class="task-meta">
          ${t.priority != null ? `<span class="chip ${priorityClass(t.priority)}">P${esc(t.priority)}</span>` : ''}
          ${t.due ? `<span class="chip">due ${esc(t.due)}</span>` : ''}
          ${(t.tags || []).map(tag => `<span class="chip">#${esc(tag)}</span>`).join('')}
          <span class="chip ${done ? 'success' : ''}">${esc(t.status || 'open')}</span>
        </div>
      </div>
    </div>
  `;
}

function priorityClass(p) {
  if (p === 1) return 'danger';
  if (p === 2) return 'warn';
  return 'accent';
}
