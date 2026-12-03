/**
 * BACKDROP — the cellular network behind the page, drawn like the textbook
 * schematic: hexagonal cells (pointy-top, like the portrait) and a tri-sector
 * site on one cell corner out of three. Each site carries three antennas
 * (↑, ↙, ↘) and each antenna serves exactly one hexagon, so every cell is
 * covered once — the same layout as the portrait cluster on the Welcome page.
 *
 * A terminal (small dot) wanders from cell to cell at random, always inside
 * the visible part of the screen. Each time it crosses a border it hands over:
 * the new cell and the antenna that serves it light up. Very faint, and frozen when the visitor prefers
 * reduced motion.
 */
const R = 40; // cell radius = side length (px)
const W = Math.sqrt(3) * R; // cell width (pointy-top)
const ARROW = 0.42 * R; // antenna boresight length
const STEP_MS = 4200; // time spent in each cell
const SQ3_2 = Math.sqrt(3) / 2;

const f = (n) => n.toFixed(1);
const mod3 = (n) => ((n % 3) + 3) % 3;

/** Centre of cell (q, r) in axial coordinates (pointy-top) */
const centre = (q, r) => [W * (q + r / 2), 1.5 * R * r];

/** Vertex k of a cell: 0 = top, then clockwise (1 upper-right … 3 bottom … 5 upper-left) */
const vertex = ([x, y], k) => {
  const a = (Math.PI / 3) * k - Math.PI / 2;
  return [x + R * Math.cos(a), y + R * Math.sin(a)];
};

const hexPoints = (c) => [0, 1, 2, 3, 4, 5].map((k) => vertex(c, k).map(f).join(',')).join(' ');

/* Boresights of a site on a bottom corner: into the cell above, lower-left, lower-right */
const DIRS = { n: [0, -1], sw: [-SQ3_2, 0.5], se: [SQ3_2, 0.5] };

/** Which site serves cell (q, r), and with which antenna */
function servedBy(q, r) {
  switch (mod3(q - r)) {
    case 0: return { site: vertex(centre(q, r), 3), dir: DIRS.n };
    case 1: return { site: vertex(centre(q + 1, r - 1), 3), dir: DIRS.sw };
    default: return { site: vertex(centre(q, r - 1), 3), dir: DIRS.se };
  }
}

/** An antenna: a short line from the site with a small arrowhead */
function arrow([sx, sy], [ux, uy]) {
  const tx = sx + ARROW * ux;
  const ty = sy + ARROW * uy;
  const head = (s) => {
    const a = Math.PI + s * 0.5; // ±~29° back from the tip
    const hx = ux * Math.cos(a) - uy * Math.sin(a);
    const hy = ux * Math.sin(a) + uy * Math.cos(a);
    return `M${f(tx)} ${f(ty)}L${f(tx + 5 * hx)} ${f(ty + 5 * hy)}`;
  };
  return `M${f(sx)} ${f(sy)}L${f(tx)} ${f(ty)}${head(1)}${head(-1)}`;
}

/* The six neighbours of a cell (axial coordinates) */
const RING = [[1, 0], [0, 1], [-1, 1], [-1, 0], [0, -1], [1, -1]];

let timer = null;

function draw(host) {
  clearTimeout(timer);
  const vw = window.innerWidth;
  const vh = window.innerHeight;

  // Grid: three edges per cell (upper-left, upper-right, right) draw every border once
  let grid = '';
  let sites = '';
  let dots = '';
  const rMax = Math.ceil(vh / (1.5 * R)) + 1;
  for (let r = -1; r <= rMax; r += 1) {
    const qMin = Math.floor(-r / 2) - 1;
    const qMax = Math.ceil(vw / W - r / 2) + 1;
    for (let q = qMin; q <= qMax; q += 1) {
      const c = centre(q, r);
      const [v5, v0, v1, v2] = [5, 0, 1, 2].map((k) => vertex(c, k).map(f));
      grid += `M${v5}L${v0}L${v1}L${v2}`;
      if (mod3(q - r) === 0) {
        const s = vertex(c, 3);
        sites += arrow(s, DIRS.n) + arrow(s, DIRS.sw) + arrow(s, DIRS.se);
        dots += `M${f(s[0] - 1.6)} ${f(s[1])}a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0`;
      }
    }
  }

  // The terminal walks only on cells that are fully on screen, below the header and
  // inside the visible part of the background (where the fade mask is still strong)
  const head = document.getElementById('site-header')?.offsetHeight || 64;
  const allowed = (q, r) => {
    const [x, y] = centre(q, r);
    if (x - W / 2 < 8 || x + W / 2 > vw - 8 || y - R < head + 8 || y + R > vh - 8) return false;
    const dx = (x - 0.7 * vw) / (0.9 * vw); // same ellipse as the CSS mask (90% × 75% at 70% 10%)
    const dy = (y - 0.1 * vh) / (0.75 * vh);
    return Math.hypot(dx, dy) < 0.5;
  };
  const cells = [];
  for (let r = 0; r <= rMax; r += 1) {
    for (let q = Math.floor(-r / 2) - 1; q <= Math.ceil(vw / W - r / 2) + 1; q += 1) if (allowed(q, r)) cells.push([q, r]);
  }

  // Two sector layers: the serving cell fades in on one while the previous one fades out
  host.innerHTML = `
  <svg xmlns="http://www.w3.org/2000/svg">
    <path class="hex-grid" d="${grid}"/>
    <path class="hex-site" d="${sites}"/>
    <path class="hex-site-dot" d="${dots}"/>
    <g class="sector"><polygon/><path/></g>
    <g class="sector"><polygon/><path/></g>
    <circle class="ue" r="3" cx="0" cy="0"/>
  </svg>`;
  if (!cells.length) return;

  const groups = [...host.querySelectorAll('.sector')];
  const ue = host.querySelector('.ue');
  let layer = 0;
  const serve = ([q, r]) => {
    layer = 1 - layer;
    const { site, dir } = servedBy(q, r);
    groups[layer].querySelector('polygon').setAttribute('points', hexPoints(centre(q, r)));
    groups[layer].querySelector('path').setAttribute('d', arrow(site, dir));
    groups.forEach((g, n) => g.classList.toggle('is-serving', n === layer));
  };
  const place = ([q, r]) => {
    const [x, y] = centre(q, r);
    ue.style.transform = `translate(${f(x)}px,${f(y)}px)`;
  };

  const pick = (list) => list[Math.floor(Math.random() * list.length)];
  // Prefer cells not hidden right now by an opaque block (photo, cards, video…): checked at each
  // step, since the page scrolls over the fixed background
  const OPAQUE = '.portrait, .card, img, video, .video-frame, .tabbar, .sheet, .to-top';
  const clear = ([q, r]) => {
    const [x, y] = centre(q, r);
    return !document.elementFromPoint(x, y)?.closest(OPAQUE);
  };
  const prefer = (list) => (list.some(clear) ? list.filter(clear) : list);
  let cur = pick(prefer(cells));
  let prev = null;
  ue.style.transition = 'none';
  place(cur);
  ue.getBoundingClientRect(); // apply the start position before transitions resume
  ue.style.transition = '';
  serve(cur);
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // Random walk: a neighbour that is still in the visible area, rarely straight back
  const tick = () => {
    const next = RING.map(([dq, dr]) => [cur[0] + dq, cur[1] + dr]).filter(([q, r]) => allowed(q, r));
    const forward = next.filter((c) => !prev || c[0] !== prev[0] || c[1] !== prev[1]);
    if (!next.length) return;
    prev = cur;
    cur = pick(prefer(forward.length && Math.random() > 0.1 ? forward : next));
    place(cur);
    // the handover happens when the dot crosses the border (half-way)
    timer = setTimeout(() => {
      serve(cur);
      timer = setTimeout(tick, STEP_MS * (0.75 + Math.random() * 0.6));
    }, 1300);
  };
  timer = setTimeout(tick, STEP_MS);
}

export function initBackdrop() {
  const host = document.getElementById('backdrop');
  if (!host) return;
  draw(host);
  let raf = 0;
  let lastW = window.innerWidth;
  window.addEventListener('resize', () => {
    if (Math.abs(window.innerWidth - lastW) < 40) return; // ignore mobile URL-bar resizes
    lastW = window.innerWidth;
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => draw(host));
  });
}
