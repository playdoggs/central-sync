// Notes view.
//
// Reads the list of notes from notes/index.json (we maintain this by hand
// because GitHub Pages can't list a directory at runtime), then renders
// the selected markdown file with marked.
//
// Routes:
//   #/notes              → first note in the index
//   #/notes/<slug>       → that specific note (notes/<slug>.md)

import { marked } from 'https://cdn.jsdelivr.net/npm/marked@12.0.2/+esm';
import { esc, fetchJson } from '../../js/util.js';

// Cache the index across renders so flipping between notes is instant.
let indexCache = null;

async function loadIndex() {
  if (indexCache) return indexCache;
  indexCache = await fetchJson('notes/index.json', []);
  return indexCache;
}

async function loadNote(slug) {
  const res = await fetch(`notes/${slug}.md`, { cache: 'no-cache' });
  if (!res.ok) throw new Error(`Note "${slug}" not found`);
  return res.text();
}

export async function renderNotes(view, segments) {
  const index = await loadIndex();
  const slug = segments[0] || index[0]?.slug;

  view.innerHTML = `
    <div class="page-header">
      <div>
        <div class="page-title">Notes</div>
        <div class="page-sub">// markdown library · ${index.length} note${index.length === 1 ? '' : 's'}</div>
      </div>
    </div>
    <div class="notes-layout">
      <aside class="notes-list" id="notes-list">
        ${index.length === 0
          ? '<div class="empty" style="padding:16px;">No notes yet. Add markdown files to <code>/notes/</code> and list them in <code>notes/index.json</code>.</div>'
          : index.map(n => `
              <a href="#/notes/${esc(n.slug)}" class="${n.slug === slug ? 'active' : ''}">${esc(n.title)}</a>
            `).join('')}
      </aside>
      <article class="note-content" id="note-content">
        <div class="loading"><span class="spinner"></span><span>loading note…</span></div>
      </article>
    </div>
  `;

  const content = document.getElementById('note-content');
  if (!slug) {
    content.innerHTML = `<p class="muted">Select a note from the list.</p>`;
    return;
  }

  try {
    const md = await loadNote(slug);
    content.innerHTML = marked.parse(md, { gfm: true, breaks: false });
  } catch (e) {
    content.innerHTML = `<p class="muted">Note <code>${esc(slug)}</code> could not be loaded.</p>`;
  }
}
