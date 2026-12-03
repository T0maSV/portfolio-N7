/**
 * THEME — light / dark.
 *  - Default: follows the operating-system preference (and its live changes).
 *  - Once the visitor toggles, the choice is saved and wins over the system.
 *  - The initial value is applied by the inline script in index.html (no flash).
 */
const STORAGE_KEY = 'pf-theme';
const media = window.matchMedia('(prefers-color-scheme: dark)');
const listeners = new Set();

function saved() {
  try {
    const v = localStorage.getItem(STORAGE_KEY);
    return v === 'light' || v === 'dark' ? v : null;
  } catch {
    return null;
  }
}

export const getTheme = () => document.documentElement.dataset.theme || (media.matches ? 'dark' : 'light');
export const onThemeChange = (fn) => (listeners.add(fn), () => listeners.delete(fn));

function apply(theme, { fade = false } = {}) {
  const root = document.documentElement;
  if (fade) {
    root.classList.add('theme-fade');
    clearTimeout(apply.timer);
    apply.timer = setTimeout(() => root.classList.remove('theme-fade'), 450);
  }
  root.dataset.theme = theme;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = theme === 'dark' ? '#000000' : '#fbfbfd';
  listeners.forEach((fn) => fn(theme));
}

export function initTheme() {
  apply(saved() || (media.matches ? 'dark' : 'light'));
  media.addEventListener('change', (e) => {
    if (!saved()) apply(e.matches ? 'dark' : 'light', { fade: true });
  });
}

/**
 * Toggle the theme. When the View Transitions API is available, the new theme
 * is revealed with a circular wipe starting from `origin` (the toggle button).
 */
export function toggleTheme(origin) {
  const next = getTheme() === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem(STORAGE_KEY, next); } catch { /* ignore */ }

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!document.startViewTransition || reduce || !origin) {
    apply(next, { fade: !reduce });
    return next;
  }

  const r = origin.getBoundingClientRect();
  const x = r.left + r.width / 2;
  const y = r.top + r.height / 2;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

  const transition = document.startViewTransition(() => apply(next));
  transition.ready
    .then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 560, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)', pseudoElement: '::view-transition-new(root)' },
      );
    })
    .catch(() => { /* transition skipped */ });
  return next;
}
