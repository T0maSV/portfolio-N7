/**
 * EFFECTS — scroll reveal for [data-reveal] elements (fade + small rise).
 */
const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let observer = null;

export function initEffects() {
  if (!('IntersectionObserver' in window)) return;
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.06 },
  );
}

/** Register the reveal elements of freshly rendered content. */
export function revealIn(root, { instant = false } = {}) {
  const items = root.querySelectorAll('[data-reveal]');
  if (instant || !observer || reduceMotion()) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }
  items.forEach((el) => observer.observe(el));
}
