/**
 * The six mandatory tabs (ENSEEIHT FISA e-portfolio framework), in menu order.
 * Each tab is a distinct page; `path` is its address (#projects).
 * `id` is used for translation keys (nav.<id>). To rename an anchor, change `path` only.
 */
export const SECTIONS = [
  { id: 'welcome', path: 'welcome', icon: 'home' },
  { id: 'projects', path: 'projects', icon: 'layers' },
  { id: 'career', path: 'career', icon: 'briefcase' },
  { id: 'mobility', path: 'mobility', icon: 'globe' },
  { id: 'passions', path: 'passions', icon: 'spark' },
  { id: 'civic', path: 'civic-engagement', icon: 'sprout' },
];

/** '01'…'06' — position of a tab */
export const sectorOf = (id) => String(SECTIONS.findIndex((s) => s.id === id) + 1).padStart(2, '0');

/** 'career' → '#career' ; ('projects', 'x') → '#projects/x' */
export const hrefOf = (id, param) => {
  const s = SECTIONS.find((x) => x.id === id);
  return `#${s ? s.path : ''}${param ? `/${encodeURIComponent(param)}` : ''}`;
};

/** Parse a hash: '#projects/x', '#/projects/x' (beta v1 links) → { section, param } */
export function parseHash(hash = location.hash) {
  const [path = '', param = null] = hash.replace(/^#\/?/, '').split('/').map(decodeURIComponent);
  const section = SECTIONS.find((s) => s.path === path) || null;
  return { section, param: param || null };
}
