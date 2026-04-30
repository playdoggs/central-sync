// Shared little helpers used by every view.
// Nothing fancy here — just the tiny bits that would otherwise be duplicated.

// Make a string safe to drop into HTML.
// Anything user-provided (or JSON-provided) goes through this before
// being inserted into a template literal, so a stray "<" can't become a tag.
export function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
}

// Pull just the hostname out of a full URL — used to label link cards.
// Returns an empty string if the URL is malformed (don't crash the view).
export function host(url) {
  try { return new URL(url).host; } catch { return ''; }
}

// Render a timestamp the way a human reads dates locally.
// Uses the browser's locale, no library needed.
export function formatDate(t) {
  const d = new Date(t);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleString(undefined, {
    year: 'numeric', month: 'short', day: '2-digit',
    hour: '2-digit', minute: '2-digit'
  });
}

// Fetch a JSON file with a graceful fallback.
// If the file is missing AND a fallback is provided, return the fallback
// instead of blowing up — keeps the home view robust against typos.
export async function fetchJson(path, fallback) {
  const res = await fetch(path, { cache: 'no-cache' });
  if (!res.ok) {
    if (fallback !== undefined) return fallback;
    throw new Error(`Failed to load ${path}: ${res.status}`);
  }
  return res.json();
}
