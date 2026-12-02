// Small cached GitHub client. The public API allows 60 requests/hour per
// visitor IP, so responses are kept in sessionStorage for 10 minutes.
export const GITHUB_USERNAME = 'kapildev1012';
const TTL = 10 * 60 * 1000;

export async function ghFetch(path, { signal } = {}) {
  const key = `gh:${path}`;
  try {
    const cached = JSON.parse(sessionStorage.getItem(key) || 'null');
    if (cached && Date.now() - cached.t < TTL) return cached.d;
  } catch { /* storage unavailable */ }

  const res = await fetch(`https://api.github.com${path}`, {
    signal,
    headers: { Accept: 'application/vnd.github+json' },
  });
  if (!res.ok) throw new Error(`GitHub ${res.status}`);
  const data = await res.json();
  try { sessionStorage.setItem(key, JSON.stringify({ t: Date.now(), d: data })); } catch { /* quota */ }
  return data;
}

export function timeAgo(iso) {
  const s = Math.max(1, Math.round((Date.now() - new Date(iso).getTime()) / 1000));
  const units = [[31536000, 'y'], [2592000, 'mo'], [604800, 'w'], [86400, 'd'], [3600, 'h'], [60, 'm']];
  for (const [sec, label] of units) if (s >= sec) return `${Math.floor(s / sec)}${label} ago`;
  return 'just now';
}

// GitHub linguist colours for the languages likely to show up
export const LANG_COLORS = {
  JavaScript: '#f1e05a', TypeScript: '#3178c6', HTML: '#e34c26', CSS: '#563d7c', Python: '#3572A5',
  PHP: '#4F5D95', Java: '#b07219', 'C++': '#f34b7d', C: '#555555', Blade: '#f7523f', SCSS: '#c6538c',
  Vue: '#41b883', Shell: '#89e051', Jupyter: '#DA5B0B', 'Jupyter Notebook': '#DA5B0B', Dart: '#00B4AB',
};
